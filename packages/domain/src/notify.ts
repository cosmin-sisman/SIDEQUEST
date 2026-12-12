// Messages from the festival to its fans (F21, spec §10.6) and each fan's notification list. Only the
// festival sends; a brand or an artist asks. A message leaves in steps, so it can still be stopped, and
// the same three rules hold for every message and for the quest waves (campaign.ts): what the fan
// turned off, how many a day, and the quiet hours. Safety messages pass all three.
import type {
  Actor,
  AskBroadcastRequest,
  Broadcast,
  BroadcastAudience,
  BroadcastBoard,
  BroadcastDraft,
  BroadcastKind,
  BroadcastReach,
  BroadcastSender,
  DecideBroadcastRequest,
  Inbox,
  InboxItem,
  NotificationPrefs,
  NotifyTopic,
  PartnerBroadcasts,
  SendBroadcastRequest,
  StoredEvent,
} from '@sidequest/contracts';
import { crowdLevel } from '@sidequest/engine';
import * as access from './access';
import * as fan from './fan';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type NewEvent, type Query, type ReduceCtx } from './kernel';
import * as org from './org';
import { LIVE_FESTIVAL } from './platform-seed';
import type { State } from './state';

const MIN = 60_000;
const HOUR = 60 * MIN;
export const NOTIFY_RULES = {
  /** A message leaves in about this many steps, 5 s apart, never fewer people than `minStep` at once. */
  steps: 6,
  minStep: 12,
  /** "Starts soon" arrives this long before a concert in the fan's schedule. */
  soonMin: 15,
  /** The fan's list goes back this far in festival time. */
  listHours: 72,
} as const;

type Sent = {
  id: string;
  draft: BroadcastDraft;
  from: BroadcastSender;
  by: Actor;
  atMs: number;
  state: 'waiting' | 'rejected' | 'live' | 'stopped';
  reason: string | null;
  /** Who gets it, in order. */
  fanIds: string[];
  /** Fan → festival time it arrived. */
  arrived: Record<string, number>;
  phones: number;
  opened: string[];
};
/** Something that happened to one fan, told by the festival's own events. */
type Personal = Pick<InboxItem, 'id' | 'topic' | 'label' | 'title' | 'body' | 'link'> & { atMs: number };

export interface NotifyState {
  clock: { festivalMs: number; realMs: number; speed: number } | null;
  sent: Sent[];
  personal: Record<string, Personal[]>;
  /** What the fan has seen, by id: the festival clock can stand still or go back. */
  read: Record<string, string[]>;
  prefs: Record<string, NotificationPrefs>;
  /** Who sent a moment for approval, and who is in a crew: the later events do not repeat it. */
  ugcOwner: Record<string, string>;
  crews: Record<string, string[]>;
}
export const initial: NotifyState = { clock: null, sent: [], personal: {}, read: {}, prefs: {}, ugcOwner: {}, crews: {} };

const toFans = (state: NotifyState, fanIds: string[], item: Personal): NotifyState => ({
  ...state,
  personal: { ...state.personal, ...Object.fromEntries(fanIds.map((id) => [id, [...(state.personal[id] ?? []), item]])) },
});

export function reduce(state: NotifyState, event: StoredEvent, _ctx: ReduceCtx): NotifyState {
  const clock = payloadOf(event, 'clock_set');
  if (clock) return { ...state, clock: { festivalMs: Date.parse(clock.festivalTime), realMs: Date.parse(event.at), speed: clock.speed } };
  const patch = (id: string, change: (s: Sent) => Partial<Sent>): NotifyState => ({ ...state, sent: state.sent.map((s) => (s.id === id ? { ...s, ...change(s) } : s)) });

  const created = payloadOf(event, 'broadcast_created');
  if (created) {
    const { broadcastId: id, draft, from, waiting, fanIds, at } = created;
    return { ...state, sent: [...state.sent, { id, draft, from, by: event.actor, atMs: Date.parse(at), state: waiting ? 'waiting' : 'live', reason: null, fanIds, arrived: {}, phones: 0, opened: [] }] };
  }
  const decided = payloadOf(event, 'broadcast_decided');
  if (decided) return patch(decided.broadcastId, () => ({ state: decided.approved ? 'live' : 'rejected', reason: decided.reason, fanIds: decided.fanIds, atMs: Date.parse(decided.at) }));
  const delivered = payloadOf(event, 'broadcast_delivered');
  if (delivered) {
    const at = Date.parse(delivered.at);
    return patch(delivered.broadcastId, (s) => ({ phones: s.phones + delivered.phones, arrived: { ...s.arrived, ...Object.fromEntries(delivered.fanIds.map((id) => [id, at])) } }));
  }
  const stopped = payloadOf(event, 'broadcast_stopped');
  if (stopped) return patch(stopped.broadcastId, () => ({ state: 'stopped' }));
  const opened = payloadOf(event, 'broadcast_opened');
  if (opened) return patch(opened.broadcastId, (s) => ({ opened: [...s.opened, opened.fanId] }));
  const read = payloadOf(event, 'notifications_read');
  if (read) return { ...state, read: { ...state.read, [read.fanId]: read.itemIds } };
  const prefs = payloadOf(event, 'notification_prefs_set');
  if (prefs) return { ...state, prefs: { ...state.prefs, [prefs.fanId]: { off: prefs.off, push: prefs.push } } };

  // What happened to one fan.
  const c = state.clock;
  const atMs = c ? c.festivalMs + (Date.parse(event.at) - c.realMs) * c.speed : Date.parse(event.at);
  const id = `e${event.seq}`;
  const paired = payloadOf(event, 'mates_paired');
  if (paired) {
    const fans = [paired.a.fanId, ...(paired.b.fanId ? [paired.b.fanId] : [])];
    return toFans(state, fans, { id, atMs, topic: 'people', label: 'People', title: 'Somebody new is looking for you', body: 'You like the same music. Here is where to meet.', link: { to: 'people' } });
  }
  const submitted = payloadOf(event, 'ugc_submitted');
  if (submitted) return { ...state, ugcOwner: { ...state.ugcOwner, [submitted.submissionId]: submitted.fanId } };
  const moderated = payloadOf(event, 'ugc_moderated');
  if (moderated) {
    const fanId = state.ugcOwner[moderated.submissionId];
    const yes = moderated.decision === 'approved';
    return fanId
      ? toFans(state, [fanId], { id, atMs, topic: 'quests', label: 'Your moment', title: yes ? 'Your moment was approved' : 'Your moment was not approved', body: yes ? 'The points are yours.' : (moderated.reason ?? 'You can send another one.'), link: { to: 'now' } })
      : state;
  }
  const crew = payloadOf(event, 'crew_created');
  if (crew) return { ...state, crews: { ...state.crews, [crew.crewId]: [crew.fanId] } };
  const joined = payloadOf(event, 'crew_joined');
  if (joined) {
    const before = state.crews[joined.crewId] ?? [];
    const next = { ...state, crews: { ...state.crews, [joined.crewId]: [...before, joined.fanId] } };
    return toFans(next, before, { id, atMs, topic: 'people', label: 'Your crew', title: 'Your crew just grew', body: 'Somebody used your code.', link: { to: 'people' } });
  }
  return state;
}

// ─── Who may get a message ───────────────────────────────────────────────────

const iso = (ms: number) => new Date(ms).toISOString();
const DEFAULT_PREFS: NotificationPrefs = { off: [], push: false };
const prefsOf = (state: State, fanId: string) => state.notify.prefs[fanId] ?? DEFAULT_PREFS;
const TOPIC: Record<BroadcastKind, NotifyTopic | null> = { schedule_change: 'concerts', announcement: 'news', safety: null, brand: 'brands', artist: 'concerts' };

const localDay = (ctx: Ctx, ms: number) => new Intl.DateTimeFormat('en-CA', { timeZone: ctx.content.timezone }).format(ms);
const localHour = (ctx: Ctx, ms: number) => Number(new Intl.DateTimeFormat('en-GB', { timeZone: ctx.content.timezone, hour: '2-digit', hourCycle: 'h23' }).format(ms));
const localTime = (ctx: Ctx, ms: number) => new Intl.DateTimeFormat('en-GB', { timeZone: ctx.content.timezone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(ms);

/** The fan turned this topic off. */
export const turnedOff = (state: State, fanId: string, topic: NotifyTopic): boolean => prefsOf(state, fanId).off.includes(topic);

/** When the quiet hours end, or null outside them. They may pass midnight. */
export function quietUntil(state: State, ctx: Ctx, nowMs = ctx.festivalNowMs): string | null {
  const { quietFromHour: from, quietToHour: to } = state.access.settings;
  const hour = localHour(ctx, nowMs);
  const quiet = from <= to ? hour >= from && hour < to : hour >= from || hour < to;
  if (!quiet) return null;
  const startOfHour = Math.floor(nowMs / HOUR) * HOUR;
  return iso(startOfHour + ((to - hour + 24) % 24) * HOUR);
}

/** The fan already got today's notifications: quest waves and messages count together, safety does not. */
export function dayIsFull(state: State, ctx: Ctx, fanId: string): boolean {
  const today = localDay(ctx, ctx.festivalNowMs);
  const waves = state.campaign.waves.filter((w) => w.fanIds.includes(fanId) && localDay(ctx, w.sentMs) === today).length;
  const messages = state.notify.sent.filter((s) => s.draft.kind !== 'safety' && (fanId in s.arrived || (s.state === 'live' && s.fanIds.includes(fanId))) && localDay(ctx, s.arrived[fanId] ?? s.atMs) === today).length;
  return waves + messages >= state.access.settings.pushPerDay;
}

/** An artist's fans: they picked the artist, put a concert in the schedule, or loved a song without its name. */
function follows(state: State, ctx: Ctx, fanId: string, artistId: string): boolean {
  const profile = fan.profile(state, fanId);
  if (!profile) return false;
  return (
    profile.favoriteIds.includes(artistId) ||
    ctx.content.concerts.some((c) => c.artistId === artistId && profile.scheduleSetIds.includes(c.id)) ||
    (state.journey.blind[fanId] ?? []).some((b) => b.artistId === artistId && b.liked)
  );
}

function inAudience(state: State, ctx: Ctx, audience: BroadcastAudience): string[] {
  const ids = fan.ids(state);
  if (audience.kind === 'all') return ids;
  if (audience.kind === 'zone') return ids.filter((id) => fan.profile(state, id)?.zoneId === audience.id);
  return ids.filter((id) => follows(state, ctx, id, audience.id));
}

/** Real fans first, then the demo crowd, with why the others are left out. */
function recipients(state: State, ctx: Ctx, { kind, audience }: Pick<BroadcastDraft, 'kind' | 'audience'>) {
  const all = inAudience(state, ctx, audience);
  const topic = TOPIC[kind];
  const off = topic ? all.filter((id) => turnedOff(state, id, topic)) : [];
  const full = topic ? all.filter((id) => !off.includes(id) && dayIsFull(state, ctx, id)) : [];
  const simulated = new Set(state.journey.simulated);
  const fanIds = all.filter((id) => !off.includes(id) && !full.includes(id)).sort((a, b) => Number(simulated.has(a)) - Number(simulated.has(b)));
  return { all, off, full, fanIds, simulated: fanIds.filter((id) => simulated.has(id)).length };
}
const phonesIn = (state: State, fanIds: string[]) => fanIds.filter((id) => prefsOf(state, id).push).length;

// ─── Sending ─────────────────────────────────────────────────────────────────

/** The next step of a message that still has people to reach, or nothing: quiet hours and a module turned off hold it. */
function nextStep(state: State, ctx: Ctx, s: Pick<Sent, 'id' | 'draft' | 'fanIds' | 'arrived'>): NewEvent[] {
  if (s.draft.kind !== 'safety' && (quietUntil(state, ctx) !== null || !access.modulesOf(state.access).push)) return [];
  const left = s.fanIds.filter((id) => !(id in s.arrived));
  if (left.length === 0) return [];
  const step = left.slice(0, Math.max(NOTIFY_RULES.minStep, Math.ceil(s.fanIds.length / NOTIFY_RULES.steps)));
  return [newEvent('broadcast_delivered', { kind: 'system' }, { broadcastId: s.id, fanIds: step, phones: s.draft.push ? phonesIn(state, step) : 0, at: iso(ctx.festivalNowMs) })];
}

/** The host calls it every 5 s. */
export const tick: Command<void, void> = (state, ctx) => ({ events: state.notify.sent.filter((s) => s.state === 'live').flatMap((s) => nextStep(state, ctx, s)) });

function requireFestival(actor: Actor): void {
  if (actor.kind !== 'organizer') throw new DomainError('forbidden', 'Only the festival writes to fans.');
}

function checkAudience(ctx: Ctx, audience: BroadcastAudience): void {
  if (audience.kind === 'zone' && !ctx.content.zones.some((z) => z.id === audience.id)) throw new DomainError('not_found', `No zone ${audience.id}`);
  if (audience.kind === 'artist_followers' && !ctx.content.artists.some((a) => a.id === audience.id)) throw new DomainError('not_found', `No artist ${audience.id}`);
}

/** The people a message may leave for now; throws when it may not leave at all. */
function cleared(state: State, ctx: Ctx, draft: BroadcastDraft, confirmAll: boolean | undefined): string[] {
  checkAudience(ctx, draft.audience);
  if (draft.kind !== 'safety' && !access.modulesOf(state.access).push) throw new DomainError('forbidden', 'The festival turned notifications off. Only safety messages leave.');
  if (draft.audience.kind === 'all' && !confirmAll) throw new DomainError('bad_request', 'A message to everyone needs a second yes.');
  const { fanIds } = recipients(state, ctx, draft);
  if (fanIds.length === 0) throw new DomainError('bad_request', 'Nobody would get this message now.');
  return fanIds;
}

/** POST /api/org/broadcasts */
const send: Command<SendBroadcastRequest, { broadcastId: string }> = (state, ctx, actor, { confirmAll, ...draft }) => {
  requireFestival(actor);
  if (draft.kind === 'brand' || draft.kind === 'artist') throw new DomainError('bad_request', 'A brand or an artist asks for its own message.');
  if (draft.questId !== null && !ctx.content.quests.some((q) => q.id === draft.questId)) throw new DomainError('not_found', `No quest ${draft.questId}`);
  const fanIds = cleared(state, ctx, draft, confirmAll);
  const broadcastId = `bc-${ctx.newId()}`;
  const created = newEvent('broadcast_created', actor, { broadcastId, draft, from: { kind: 'festival', id: null }, waiting: false, fanIds, at: iso(ctx.festivalNowMs) });
  return { events: [created, ...nextStep(state, ctx, { id: broadcastId, draft, fanIds, arrived: {} })], result: { broadcastId } };
};

const find = (state: State, id: string): Sent => {
  const s = state.notify.sent.find((x) => x.id === id);
  if (!s) throw new DomainError('not_found', `No message ${id}`);
  return s;
};

/** POST /api/org/broadcasts/{id}/decide: the festival's answer to a brand or an artist. */
const decide: Command<DecideBroadcastRequest & { broadcastId: string }, null> = (state, ctx, actor, { broadcastId, approved, reason, confirmAll }) => {
  requireFestival(actor);
  const s = find(state, broadcastId);
  if (s.state !== 'waiting') throw new DomainError('already_done', 'This message was already answered.');
  const fanIds = approved ? cleared(state, ctx, s.draft, confirmAll) : [];
  const decided = newEvent('broadcast_decided', actor, { broadcastId, approved, reason: approved ? null : reason || null, fanIds, at: iso(ctx.festivalNowMs) });
  return { events: [decided, ...nextStep(state, ctx, { ...s, fanIds })], result: null };
};

/** POST /api/org/broadcasts/{id}/stop: the rest do not get it; what arrived stays on the phones. */
const stop: Command<{ broadcastId: string }, null> = (state, _ctx, actor, { broadcastId }) => {
  requireFestival(actor);
  const s = find(state, broadcastId);
  if (s.state !== 'live' || s.fanIds.every((id) => id in s.arrived)) throw new DomainError('already_done', 'This message is no longer being sent.');
  return { events: [newEvent('broadcast_stopped', actor, { broadcastId })], result: null };
};

// ─── A brand or an artist asks ───────────────────────────────────────────────

type Partner = { brandId?: string; artistId?: string };
const MAX_WAITING = 3;

/** The partner the call is about, if the caller may read it; `own` when the caller is that partner. */
function partnerOf(state: State, ctx: Ctx, actor: Actor, { brandId, artistId }: Partner): { from: BroadcastSender & { id: string }; own: boolean } {
  const kind = brandId ? 'brand' : 'artist';
  const id = (brandId ?? artistId)!;
  if (!(kind === 'brand' ? ctx.content.brands : ctx.content.artists).some((x) => x.id === id)) throw new DomainError('not_found', `No ${kind} ${id}`);
  const festivalId = access.membershipOf(state.access, actor)?.festivalId;
  const own = actor.kind === kind && actor.id === id;
  const here = festivalId === undefined || festivalId === null || festivalId === LIVE_FESTIVAL;
  if (!here || !(own || actor.kind === 'organizer') || !access.can(state.access, actor, `${kind}_notifications.view`)) throw new DomainError('forbidden', 'This belongs to somebody else.');
  return { from: { kind, id }, own };
}

/** Who a partner may write to: an artist its fans, a brand the people around its stands, or everyone. */
function audiencesOf(ctx: Ctx, { kind, id }: BroadcastSender & { id: string }): BroadcastAudience[] {
  if (kind === 'artist') return [{ kind: 'artist_followers', id }];
  const zones = new Set(ctx.content.stations.flatMap((s) => (s.brandId === id && s.zoneId ? [s.zoneId] : [])));
  return [...[...zones].map((zoneId) => ({ kind: 'zone' as const, id: zoneId })), { kind: 'all' }];
}

/** GET /api/brands/{brandId}/broadcasts, GET /api/artists/{artistId}/broadcasts */
const asked: Query<Partner, PartnerBroadcasts> = (state, ctx, actor, input) => {
  const { from } = partnerOf(state, ctx, actor, input);
  return { broadcasts: state.notify.sent.filter((s) => s.from.kind === from.kind && s.from.id === from.id).toReversed().map((s) => view(state, ctx, s)), audiences: audiencesOf(ctx, from) };
};

/** POST on the same paths: nothing leaves until the festival says yes. */
const ask: Command<AskBroadcastRequest & Partner, null> = (state, ctx, actor, { brandId, artistId, title, body, audience, questId }) => {
  const { from, own } = partnerOf(state, ctx, actor, { ...(brandId ? { brandId } : {}), ...(artistId ? { artistId } : {}) });
  const kind = from.kind as 'brand' | 'artist';
  if (!own || !access.can(state.access, actor, `${kind}_notifications.create`)) throw new DomainError('forbidden', 'Only the partner asks in its own name.');
  const same = (a: BroadcastAudience) => a.kind === audience.kind && ('id' in a ? a.id : null) === ('id' in audience ? audience.id : null);
  if (!audiencesOf(ctx, from).some(same)) throw new DomainError('forbidden', 'You can write to your own fans or around your own stand.');
  const quest = questId === null ? null : ctx.content.quests.find((q) => q.id === questId);
  if (quest !== null && quest?.[`${kind}Id`] !== from.id) throw new DomainError('forbidden', 'Link one of your own quests.');
  const mine = state.notify.sent.filter((s) => s.state === 'waiting' && s.from.kind === kind && s.from.id === from.id).length;
  if (mine >= MAX_WAITING) throw new DomainError('limit_reached', `${MAX_WAITING} messages already wait for the festival.`);
  const draft: BroadcastDraft = { kind, title, body, audience, questId, push: true, about: null };
  return { events: [newEvent('broadcast_created', actor, { broadcastId: `bc-${ctx.newId()}`, draft, from, waiting: true, fanIds: [], at: iso(ctx.festivalNowMs) })], result: null };
};

/** What waits for the festival's answer. */
export const waiting = (state: State): number => state.notify.sent.filter((s) => s.state === 'waiting').length;

// ─── The festival's screen ───────────────────────────────────────────────────

function view(state: State, ctx: Ctx, s: Sent): Broadcast {
  const simulated = new Set(state.journey.simulated);
  const delivered = Object.keys(s.arrived).length;
  return {
    ...s.draft,
    id: s.id,
    from: s.from,
    who: access.nameOf(state.access, ctx.content, s.by),
    at: iso(s.atMs),
    status: s.state === 'live' ? (delivered === s.fanIds.length ? 'sent' : 'sending') : s.state,
    reason: s.reason,
    people: s.fanIds.length,
    delivered,
    simulated: s.fanIds.filter((id) => simulated.has(id)).length,
    phones: s.phones,
    opened: s.opened.length,
  };
}

/** A concert that moved and a zone that filled up: fans would want to know, nobody told them yet. */
function suggestions(state: State, ctx: Ctx): BroadcastDraft[] {
  const { content, festivalNowMs: now } = ctx;
  const told = new Set(state.notify.sent.map((s) => s.draft.about));
  const moved = org.concerts(state, ctx).flatMap((c): BroadcastDraft[] => {
    const first = content.concerts.find((x) => x.id === c.id)!;
    if (Date.parse(c.start) === Date.parse(first.start) || Date.parse(c.end) <= now) return [];
    const name = content.artists.find((a) => a.id === c.artistId)?.name ?? c.artistId;
    const stage = content.stages.find((s) => s.id === c.stageId)?.name ?? c.stageId;
    return [
      {
        kind: 'schedule_change',
        title: `${name} now plays at ${localTime(ctx, Date.parse(c.start))}, not ${localTime(ctx, Date.parse(first.start))}`.slice(0, 60),
        body: `${stage}. Your schedule already shows the new time.`,
        audience: { kind: 'artist_followers', id: c.artistId },
        questId: null,
        push: true,
        about: `moved:${c.id}:${Date.parse(c.start)}`,
      },
    ];
  });
  const density = org.densityByZone(state, ctx);
  const zone = (id: string) => content.zones.find((z) => z.id === id)!.name;
  const full = content.zones.flatMap((z): BroadcastDraft[] => {
    if (!crowdLevel(density[z.id] ?? 0).paused) return [];
    const roomy = content.zones.filter((o) => (density[o.id] ?? 1) < 0.6).sort((a, b) => (content.walkMinutes[z.id]?.[a.id] ?? 99) - (content.walkMinutes[z.id]?.[b.id] ?? 99))[0];
    const walk = roomy && content.walkMinutes[z.id]?.[roomy.id];
    return [
      {
        kind: 'safety',
        title: `${zone(z.id)} is full right now`.slice(0, 60),
        body: roomy ? `Take your time. There is room at ${roomy.name}${walk ? `, ${walk} min on foot` : ''}.` : 'Take your time and follow the stewards.',
        audience: { kind: 'zone', id: z.id },
        questId: null,
        push: true,
        about: `full:${z.id}:${localDay(ctx, now)}T${localHour(ctx, now)}`,
      },
    ];
  });
  return [...moved, ...full].filter((d) => !told.has(d.about)).slice(0, 4);
}

/** GET /api/org/broadcasts */
const board: Query<void, BroadcastBoard> = (state, ctx, actor) => {
  requireFestival(actor);
  const { pushPerDay, quietFromHour, quietToHour } = state.access.settings;
  const ids = fan.ids(state);
  return {
    broadcasts: state.notify.sent.toReversed().map((s) => view(state, ctx, s)),
    suggestions: suggestions(state, ctx),
    fans: { total: ids.length, simulated: state.journey.simulated.length, phones: phonesIn(state, ids) },
    limits: { pushPerDay, quietFromHour, quietToHour },
    on: access.modulesOf(state.access).push,
  };
};

/** POST /api/org/broadcasts/reach: writes nothing. */
const reach: Query<Pick<BroadcastDraft, 'kind' | 'audience' | 'push'>, BroadcastReach> = (state, ctx, actor, draft) => {
  requireFestival(actor);
  checkAudience(ctx, draft.audience);
  const { all, off, full, fanIds, simulated } = recipients(state, ctx, draft);
  return {
    audience: all.length,
    people: fanIds.length,
    simulated,
    phones: draft.push ? phonesIn(state, fanIds) : 0,
    turnedOff: off.length,
    overLimit: full.length,
    waitsUntil: draft.kind === 'safety' ? null : quietUntil(state, ctx),
  };
};

// ─── The fan's list ──────────────────────────────────────────────────────────

function requireFan(state: State, actor: Actor): string {
  if (actor.kind !== 'fan' || !actor.id || !fan.profile(state, actor.id)) throw new DomainError('unauthorized', 'Join first');
  return actor.id;
}

type Item = Omit<InboxItem, 'unread' | 'at' | 'push'> & { atMs: number; push?: boolean };

/** Messages, quest invitations, what happened to the fan, and "starts soon" for the concerts in their schedule. */
function itemsOf(state: State, ctx: Ctx, fanId: string): Item[] {
  const { content, festivalNowMs: now } = ctx;
  const nameOf = (list: { id: string; name: string }[], id: string | null) => list.find((x) => x.id === id)?.name ?? id ?? '';
  const label = (s: Sent) =>
    s.from.kind === 'brand'
      ? `From ${nameOf(content.brands, s.from.id)}`
      : s.from.kind === 'artist'
        ? `From ${nameOf(content.artists, s.from.id)}`
        : { schedule_change: 'Schedule change', safety: 'Safety', announcement: 'From the festival', brand: '', artist: '' }[s.draft.kind];
  const messages = state.notify.sent.flatMap((s): Item[] => {
    const atMs = s.arrived[fanId];
    if (atMs === undefined) return [];
    const { title, body, kind, questId, push } = s.draft;
    const link = questId ? { to: 'quest' as const, id: questId } : { to: kind === 'schedule_change' || kind === 'artist' ? ('schedule' as const) : kind === 'safety' ? ('map' as const) : ('now' as const) };
    return [{ id: s.id, topic: TOPIC[kind] ?? 'safety', label: label(s), title, body, atMs, link, push }];
  });
  const waves = state.campaign.waves.flatMap((w): Item[] => {
    const quest = w.fanIds.includes(fanId) ? content.quests.find((q) => q.id === w.questId) : undefined;
    if (!quest) return [];
    const zone = quest.location.kind === 'zone' ? `${nameOf(content.zones, quest.location.zoneId)}. ` : '';
    return [{ id: w.waveId, topic: 'quests', label: 'The festival invites you', title: quest.title, body: `${zone}Start it and your place is held for 20 minutes.`, atMs: w.sentMs, link: { to: 'quest', id: quest.id } }];
  });
  const mine = fan.profile(state, fanId)?.scheduleSetIds ?? [];
  const soon = org.concerts(state, ctx).flatMap((c): Item[] => {
    const atMs = Date.parse(c.start) - NOTIFY_RULES.soonMin * MIN;
    if (!mine.includes(c.id) || atMs > now || Date.parse(c.end) <= now) return [];
    return [{ id: `soon-${c.id}-${Date.parse(c.start)}`, topic: 'concerts', label: 'In your schedule', title: `${nameOf(content.artists, c.artistId)} starts in ${NOTIFY_RULES.soonMin} min`, body: `${nameOf(content.stages, c.stageId)}, ${localTime(ctx, Date.parse(c.start))}.`, atMs, link: { to: 'schedule' } }];
  });
  // The fan's own switches hold here too, for what no sending step checked.
  const own = [...(state.notify.personal[fanId] ?? []), ...soon].filter((i) => i.topic === 'safety' || !turnedOff(state, fanId, i.topic));
  // Reversed first: with the clock paused, the last to arrive still comes first.
  return [...own, ...waves, ...messages].toReversed().filter((i) => i.atMs <= now && i.atMs > now - NOTIFY_RULES.listHours * HOUR).sort((a, b) => b.atMs - a.atMs);
}

/** GET /api/me/notifications: newest first. */
const inbox: Query<void, Inbox> = (state, ctx, actor) => {
  const fanId = requireFan(state, actor);
  const read = new Set(state.notify.read[fanId]);
  const quiet = quietUntil(state, ctx) !== null;
  const items = itemsOf(state, ctx, fanId).map(({ atMs, push = true, ...i }): InboxItem => ({ ...i, at: iso(atMs), unread: !read.has(i.id), push: push && (!quiet || i.topic === 'safety') }));
  return { items, unread: items.filter((i) => i.unread).length, prefs: prefsOf(state, fanId), festivalTime: iso(ctx.festivalNowMs) };
};

/** POST /api/me/notifications/read: the fan saw the list. */
const read: Command<void, null> = (state, ctx, actor) => {
  const fanId = requireFan(state, actor);
  return { events: [newEvent('notifications_read', actor, { fanId, itemIds: itemsOf(state, ctx, fanId).map((i) => i.id) })], result: null };
};

/** POST /api/me/notifications/{id}/open: counts once, for a message or an invitation. */
const open: Command<{ itemId: string }, null> = (state, _ctx, actor, { itemId }) => {
  const fanId = requireFan(state, actor);
  const message = state.notify.sent.find((s) => s.id === itemId && fanId in s.arrived && !s.opened.includes(fanId));
  if (message) return { events: [newEvent('broadcast_opened', actor, { broadcastId: itemId, fanId })], result: null };
  const wave = state.campaign.waves.find((w) => w.waveId === itemId && w.fanIds.includes(fanId));
  if (wave && !(state.campaign.opened[itemId] ?? []).includes(fanId)) return { events: [newEvent('notification_opened', actor, { waveId: itemId, questId: wave.questId, fanId })], result: null };
  return { events: [], result: null };
};

/** PUT /api/me/notifications */
const setPrefs: Command<NotificationPrefs, NotificationPrefs> = (state, _ctx, actor, { off, push }) => {
  const fanId = requireFan(state, actor);
  const prefs = { off: [...new Set(off)], push };
  return { events: [newEvent('notification_prefs_set', actor, { fanId, ...prefs })], result: prefs };
};

/** Fans with notifications on their phone. */
export const phoneCount = (state: State): number => phonesIn(state, fan.ids(state));

export const queries = { board, reach, asked, inbox } satisfies Record<string, Query<any, any>>;
export const commands = { send, decide, stop, ask, read, open, setPrefs } satisfies Record<string, Command<any, any>>;
