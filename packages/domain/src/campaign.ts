// The console slice: places, holds, waves, zone limits, funnel. Owner: the console slice.
import type {
  Actor,
  AdminFlowResponse,
  AdminOverviewResponse,
  CampaignResponse,
  CancelQuestResponse,
  ErrorCode,
  InviteActionResponse,
  PatchQuestResponse,
  PatchZoneResponse,
  Quest,
  QuestFunnel,
  QuestInvite,
  StartQuestResponse,
  StoredEvent,
} from '@sidequest/contracts';
import { crowdLevel } from '@sidequest/engine';
import * as access from './access';
import * as checkin from './checkin';
import * as fan from './fan';
import * as fraud from './fraud';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type NewEvent, type Query, type ReduceCtx } from './kernel';
import * as journey from './journey';
import * as org from './org';
import * as partners from './partners';
import type { State } from './state';

/** Specification §7.5 and §10.7, demo scenarios "How the waves go". Durations in festival minutes. */
export const CAMPAIGN_RULES = {
  holdMin: 20,
  /** A zone limit counts holds plus check-ins of the last 30 minutes. */
  zoneWindowMin: 30,
  firstWaveStartRate: 0.3,
  /** Floor for the measured start rate, so a wave never divides by zero. */
  minStartRate: 0.1,
  waveGapMin: 3,
  inviteTtlMin: 10,
  maxInvitesPerDay: 4,
  quietFromHour: 1,
  quietToHour: 9,
} as const;

const MIN = 60_000;

type Hold = { questId: string; holdUntilMs: number; startedMs: number; fromZoneId: string | null; waveId: string | null };
type Wave = { waveId: string; questId: string; wave: number; fanIds: string[]; sentMs: number; expiresMs: number };
type Arrival = { fanId: string; questId: string; zoneId: string | null; stationId: string; festMs: number };

export type CampaignState = {
  /** The clock as this slice saw it, to put every event on festival time (a reducer has no "now"). */
  clock: { festivalMs: number; realMs: number; speed: number } | null;
  questLimit: Record<string, number>;
  zoneLimit: Record<string, number>;
  active: Record<string, boolean>;
  /** The place each fan holds (one at a time); expiry is read against festival time. */
  holds: Record<string, Hold>;
  waves: Wave[];
  opened: Record<string, string[]>; // waveId → fanIds
  dismissed: Record<string, string[]>; // waveId → fanIds
  /** Every quest_started, for the funnel. */
  starts: (Hold & { fanId: string })[];
  arrivals: Arrival[];
  rejected: number;
  claimed: number;
  redeemed: number;
};

export const initial: CampaignState = {
  clock: null,
  questLimit: {},
  zoneLimit: {},
  active: {},
  holds: {},
  waves: [],
  opened: {},
  dismissed: {},
  starts: [],
  arrivals: [],
  rejected: 0,
  claimed: 0,
  redeemed: 0,
};

const festMsOf = (state: CampaignState, event: StoredEvent): number => {
  const at = Date.parse(event.at);
  const c = state.clock;
  return c ? c.festivalMs + (at - c.realMs) * c.speed : at;
};

const without = <T>(record: Record<string, T>, key: string): Record<string, T> => {
  const { [key]: _gone, ...rest } = record;
  return rest;
};

export function reduce(state: CampaignState, event: StoredEvent, _ctx: ReduceCtx): CampaignState {
  const clockSet = payloadOf(event, 'clock_set');
  if (clockSet) return { ...state, clock: { festivalMs: Date.parse(clockSet.festivalTime), realMs: Date.parse(event.at), speed: clockSet.speed } };

  const questPlaces = payloadOf(event, 'quest_places_set');
  if (questPlaces) {
    const { questId, maxPeople } = questPlaces;
    return { ...state, questLimit: maxPeople === null ? without(state.questLimit, questId) : { ...state.questLimit, [questId]: maxPeople } };
  }
  const zonePlaces = payloadOf(event, 'zone_places_set');
  if (zonePlaces) {
    const { zoneId, maxPeople } = zonePlaces;
    return { ...state, zoneLimit: maxPeople === null ? without(state.zoneLimit, zoneId) : { ...state.zoneLimit, [zoneId]: maxPeople } };
  }
  const campaign = payloadOf(event, 'campaign_set');
  if (campaign) return { ...state, active: { ...state.active, [campaign.questId]: campaign.active } };

  const started = payloadOf(event, 'quest_started');
  if (started) {
    const hold: Hold = {
      questId: started.questId,
      holdUntilMs: Date.parse(started.holdUntil),
      startedMs: festMsOf(state, event),
      fromZoneId: started.fromZoneId,
      waveId: started.waveId,
    };
    return { ...state, holds: { ...state.holds, [started.fanId]: hold }, starts: [...state.starts, { ...hold, fanId: started.fanId }] };
  }
  const cancelled = payloadOf(event, 'quest_cancelled');
  if (cancelled) {
    const hold = state.holds[cancelled.fanId];
    return hold?.questId === cancelled.questId ? { ...state, holds: without(state.holds, cancelled.fanId) } : state;
  }
  const recorded = payloadOf(event, 'checkin_recorded');
  if (recorded) {
    const arrival: Arrival = {
      fanId: recorded.fanId,
      questId: recorded.questId,
      zoneId: recorded.zoneId,
      stationId: recorded.stationId,
      festMs: festMsOf(state, event),
    };
    // Arriving uses up the held place: it now counts as "arrived" instead.
    const hold = state.holds[recorded.fanId];
    const holds = hold?.questId === recorded.questId ? without(state.holds, recorded.fanId) : state.holds;
    return { ...state, holds, arrivals: [...state.arrivals, arrival] };
  }
  const wave = payloadOf(event, 'notification_wave_sent');
  if (wave) {
    const w: Wave = { waveId: wave.waveId, questId: wave.questId, wave: wave.wave, fanIds: wave.fanIds, sentMs: festMsOf(state, event), expiresMs: Date.parse(wave.expiresAt) };
    return { ...state, waves: [...state.waves, w] };
  }
  const opened = payloadOf(event, 'notification_opened');
  if (opened) return { ...state, opened: { ...state.opened, [opened.waveId]: [...(state.opened[opened.waveId] ?? []), opened.fanId] } };
  const dismissed = payloadOf(event, 'notification_dismissed');
  if (dismissed) return { ...state, dismissed: { ...state.dismissed, [dismissed.waveId]: [...(state.dismissed[dismissed.waveId] ?? []), dismissed.fanId] } };

  if (event.type === 'checkin_rejected') return { ...state, rejected: state.rejected + 1 };
  if (event.type === 'reward_claimed') return { ...state, claimed: state.claimed + 1 };
  if (event.type === 'reward_redeemed') return { ...state, redeemed: state.redeemed + 1 };
  return state;
}

// ─── Counting places ─────────────────────────────────────────────────────────

const iso = (ms: number) => new Date(ms).toISOString();

const zoneOfQuest = (quest: Quest | undefined): string | null => (quest?.location.kind === 'zone' ? quest.location.zoneId : null);
const questById = (ctx: Ctx, questId: string) => ctx.content.quests.find((q) => q.id === questId);

/** Holds still running at festival time `nowMs`. */
function liveHolds(state: State, nowMs: number): (Hold & { fanId: string })[] {
  return Object.entries(state.campaign.holds)
    .filter(([, h]) => h.holdUntilMs > nowMs)
    .map(([fanId, h]) => ({ ...h, fanId }));
}

/**
 * Quest limit: everyone holding a place now plus everyone who arrived (§7.5).
 * `exceptFanId` leaves out that fan's own hold, which a new start would replace.
 */
function questCount(state: State, ctx: Ctx, questId: string, exceptFanId?: string) {
  const held = liveHolds(state, ctx.festivalNowMs).filter((h) => h.questId === questId && h.fanId !== exceptFanId).length;
  // The demo crowd never takes a real fan's place.
  const simulated = journey.simulatedIds(state);
  const arrived = state.campaign.arrivals.filter((a) => a.questId === questId && !simulated.has(a.fanId)).length;
  return { held, arrived };
}

/** Zone limit: holds on the zone's quests plus check-ins in the zone in the last 30 festival minutes (§7.5). */
function zoneCount(state: State, ctx: Ctx, zoneId: string, exceptFanId?: string) {
  const held = liveHolds(state, ctx.festivalNowMs).filter((h) => h.fanId !== exceptFanId && zoneOfQuest(questById(ctx, h.questId)) === zoneId).length;
  const simulated = journey.simulatedIds(state);
  const since = ctx.festivalNowMs - CAMPAIGN_RULES.zoneWindowMin * MIN;
  const arrived = state.campaign.arrivals.filter((a) => !simulated.has(a.fanId) && a.zoneId === zoneId && a.festMs > since && a.festMs <= ctx.festivalNowMs).length;
  return { held, arrived };
}

const freeOf = (max: number | undefined, used: number) => (max === undefined ? null : Math.max(0, max - used));

/** The open invite of a wave for this fan: sent to them, not expired, not dismissed, and they have not started it. */
function openInvites(state: State, ctx: Ctx, fanId: string): Wave[] {
  const c = state.campaign;
  return c.waves.filter(
    (w) =>
      w.fanIds.includes(fanId) &&
      w.expiresMs > ctx.festivalNowMs &&
      !(c.dismissed[w.waveId] ?? []).includes(fanId) &&
      !c.starts.some((s) => s.fanId === fanId && s.questId === w.questId && s.startedMs >= w.sentMs),
  );
}

function requireOrganizer(actor: Actor): void {
  if (actor.kind !== 'organizer') throw new DomainError('forbidden', 'Only the organizer can do this');
}
function requireFan(state: State, actor: Actor): string {
  if (actor.kind !== 'fan' || !actor.id || !fan.profile(state, actor.id)) throw new DomainError('unauthorized', 'Join first');
  return actor.id;
}

/** Festival-local hour, for the quiet hours. */
function localHour(ctx: Ctx, ms: number): number {
  const hour = new Intl.DateTimeFormat('en-GB', { timeZone: ctx.content.timezone, hour: '2-digit', hourCycle: 'h23' }).format(ms);
  return Number(hour);
}
function localDay(ctx: Ctx, ms: number): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: ctx.content.timezone }).format(ms);
}

// ─── Queries ─────────────────────────────────────────────────────────────────

/** GET /api/admin/flow: places per zone and quest, and the notification funnel. Totals only. */
const flow: Query<void, AdminFlowResponse> = (state, ctx, actor) => {
  requireOrganizer(actor);
  const c = state.campaign;
  const zones = ctx.content.zones.map((zone) => {
    const { held, arrived } = zoneCount(state, ctx, zone.id);
    const maxPeople = c.zoneLimit[zone.id];
    return { zoneId: zone.id, maxPeople: maxPeople ?? null, held, arrived, free: freeOf(maxPeople, held + arrived) };
  });
  const quests = ctx.content.quests
    .filter((q) => q.phase === 'festival' && q.location.kind === 'zone')
    .map((quest) => {
      const { held, arrived } = questCount(state, ctx, quest.id);
      const maxPeople = c.questLimit[quest.id];
      return {
        questId: quest.id,
        maxPeople: maxPeople ?? null,
        held,
        arrived,
        free: freeOf(maxPeople, held + arrived),
        campaignActive: c.active[quest.id] ?? false,
        wavesSent: c.waves.filter((w) => w.questId === quest.id).length,
        funnel: questFunnel(state, ctx, quest.id),
      };
    });
  // Mock mode: every joined fan has the app open; nobody has phone notifications yet.
  return { audience: { appOpen: fan.ids(state).length, pushEnabled: 0 }, zones, quests };
};

/** GET /api/admin/overview: the console's headline numbers, from recorded events only (B17). */
const overview: Query<void, AdminOverviewResponse> = (state, ctx, actor) => {
  requireOrganizer(actor);
  const c = state.campaign;
  const hourAgo = ctx.festivalNowMs - 60 * MIN;
  const perHour = new Map<number, number>();
  for (const a of c.arrivals) {
    const hour = Math.floor(a.festMs / (60 * MIN)) * 60 * MIN;
    perHour.set(hour, (perHour.get(hour) ?? 0) + 1);
  }
  return {
    fansJoined: fan.ids(state).length,
    checkinsAccepted: c.arrivals.length,
    checkinsRejected: c.rejected,
    rewardsClaimed: c.claimed,
    rewardsRedeemed: c.redeemed,
    quests: ctx.content.quests.length,
    activeStations: new Set(c.arrivals.filter((a) => a.festMs > hourAgo).map((a) => a.stationId)).size,
    fraudFlags: fraud.openFlags(state),
    checkinsPerHour: [...perHour.entries()].sort(([a], [b]) => a - b).map(([hour, checkins]) => ({ hour: iso(hour), checkins })),
  };
};

export const queries = { flow, overview } satisfies Record<string, Query<any, any>>;

// ─── Waves ───────────────────────────────────────────────────────────────────

/** The next wave for one quest, or nothing (§10.7). */
function nextWave(state: State, ctx: Ctx, quest: Quest): NewEvent | null {
  const rules = CAMPAIGN_RULES;
  const c = state.campaign;
  const now = ctx.festivalNowMs;
  const zoneId = zoneOfQuest(quest);
  if (!zoneId) return null;
  const hour = localHour(ctx, now);
  if (hour >= rules.quietFromHour && hour < rules.quietToHour) return null;
  if (crowdLevel(org.densityByZone(state, ctx)[zoneId] ?? 0).paused) return null;
  if (quest.window && (now < Date.parse(quest.window.start) || now >= Date.parse(quest.window.end))) return null;

  const waves = c.waves.filter((w) => w.questId === quest.id);
  const last = waves.at(-1);
  if (last && now - last.sentMs < rules.waveGapMin * MIN) return null;

  const places = placesLeft(state, ctx, quest.id);
  if (places === 0) return null;

  // Start rate: assumed for the first wave, measured afterwards.
  const notified = new Set(waves.flatMap((w) => w.fanIds));
  const started = new Set(c.starts.filter((s) => s.questId === quest.id).map((s) => s.fanId));
  // Measured only among the notified: fans who started on their own would push the rate past 1.
  const startedNotified = [...started].filter((f) => notified.has(f)).length;
  const rate =
    notified.size === 0
      ? rules.firstWaveStartRate
      : Math.min(1, Math.max(startedNotified / notified.size, rules.minStartRate));
  // Invites still open are expected to fill part of the places.
  const pending = waves
    .filter((w) => w.expiresMs > now)
    .flatMap((w) => w.fanIds.filter((f) => !started.has(f) && !(c.dismissed[w.waveId] ?? []).includes(f))).length;
  const want = places === null ? Infinity : Math.ceil((places - pending * rate) / rate);
  if (want <= 0) return null;

  const today = localDay(ctx, now);
  const invitesToday = (fanId: string) => c.waves.filter((w) => w.fanIds.includes(fanId) && localDay(ctx, w.sentMs) === today).length;
  const density = org.densityByZone(state, ctx);
  const simulated = journey.simulatedIds(state);
  const eligible = fan
    .ids(state)
    .filter(
      (fanId) =>
        !notified.has(fanId) &&
        !checkin.completed(state, fanId).has(quest.id) &&
        activeHold(state, ctx, fanId) === null &&
        invitesToday(fanId) < rules.maxInvitesPerDay,
    )
    // Fans in crowded zones first: moving them helps most.
    .map((fanId, order) => ({ fanId, order, rho: density[fan.profile(state, fanId)?.zoneId ?? ''] ?? 0 }))
    .sort((a, b) => Number(simulated.has(a.fanId)) - Number(simulated.has(b.fanId)) || b.rho - a.rho || a.order - b.order)
    .map((f) => f.fanId);
  if (places === null && waves.length > 0) return null; // without a limit: one wave to everyone
  const fanIds = eligible.slice(0, want === Infinity ? eligible.length : want);
  if (fanIds.length === 0) return null;

  return newEvent('notification_wave_sent', { kind: 'system' }, {
    waveId: ctx.newId(),
    questId: quest.id,
    wave: waves.length + 1,
    fanIds,
    channels: ['in_app'],
    expiresAt: iso(now + rules.inviteTtlMin * MIN),
  });
}

/** Waves for every active campaign. The host calls it every 5 s through the kernel's tick. */
export const tick: Command<void, void> = (state, ctx) => {
  if (!access.modulesOf(state.access).push) return { events: [] };
  const events = ctx.content.quests
    .filter((q) => state.campaign.active[q.id])
    .flatMap((q) => nextWave(state, ctx, q) ?? []);
  return { events };
};

// ─── Commands ────────────────────────────────────────────────────────────────

/** PATCH /api/admin/quests/{id}: the quest's limit (`null` removes it). */
const setQuestLimit: Command<{ questId: string; maxPeople: number | null }, PatchQuestResponse> = (_state, ctx, actor, input) => {
  requireOrganizer(actor);
  if (!questById(ctx, input.questId)) return { events: [], error: new DomainError('not_found', `No quest ${input.questId}`) };
  return {
    events: [newEvent('quest_places_set', actor, { questId: input.questId, maxPeople: input.maxPeople })],
    result: { questId: input.questId, maxPeople: input.maxPeople },
  };
};

/** The limit half of PATCH /api/admin/zones/{id}: "max sent" to the zone (`null` removes it). */
const setZoneLimit: Command<{ zoneId: string; maxPeople: number | null }, Pick<PatchZoneResponse, 'zoneId' | 'maxPeople'>> = (_state, ctx, actor, input) => {
  requireOrganizer(actor);
  if (!ctx.content.zones.some((z) => z.id === input.zoneId)) return { events: [], error: new DomainError('not_found', `No zone ${input.zoneId}`) };
  return {
    events: [newEvent('zone_places_set', actor, { zoneId: input.zoneId, maxPeople: input.maxPeople })],
    result: { zoneId: input.zoneId, maxPeople: input.maxPeople },
  };
};

/** POST /api/admin/quests/{id}/campaign: "Send notifications" starts the waves (the first one at once), `active: false` stops them. */
const setCampaign: Command<{ questId: string; active: boolean }, CampaignResponse> = (state, ctx, actor, input) => {
  requireOrganizer(actor);
  const quest = questById(ctx, input.questId);
  if (!quest || zoneOfQuest(quest) === null) return { events: [], error: new DomainError('not_found', `No festival quest ${input.questId}`) };
  const set = newEvent('campaign_set', actor, { questId: quest.id, active: input.active });
  const first = input.active ? nextWave({ ...state, campaign: { ...state.campaign, active: { ...state.campaign.active, [quest.id]: true } } }, ctx, quest) : null;
  return { events: first ? [set, first] : [set], result: { questId: quest.id, active: input.active } };
};

/** POST /api/quests/{id}/start: hold a place for 20 festival minutes (§7.5). */
const startQuest: Command<{ questId: string }, StartQuestResponse> = (state, ctx, actor, input) => {
  const fanId = requireFan(state, actor);
  const quest = questById(ctx, input.questId);
  const zoneId = zoneOfQuest(quest);
  if (!quest || !zoneId) return { events: [], error: new DomainError('not_found', `No festival quest ${input.questId}`) };
  const now = ctx.festivalNowMs;
  if (checkin.completed(state, fanId).has(quest.id)) return { events: [], error: new DomainError('already_done', 'You already did this quest') };
  if (quest.window && (now < Date.parse(quest.window.start) || now >= Date.parse(quest.window.end))) {
    return { events: [], error: new DomainError('outside_window', 'This quest is not open now') };
  }
  const crowd = crowdLevel(org.densityByZone(state, ctx)[zoneId] ?? 0);
  if (crowd.paused) return { events: [], error: new DomainError('quest_paused', 'The zone is full right now') };
  const refused = refusal(state, ctx, fanId, quest.id);
  if (refused) return { events: [], error: new DomainError(refused, refused === 'no_places' ? 'The places are taken' : 'The zone is full right now') };

  const current = activeHold(state, ctx, fanId);
  const events: NewEvent[] = [];
  if (current && current.questId !== quest.id) events.push(newEvent('quest_cancelled', actor, { fanId, questId: current.questId, reason: 'replaced' }));
  const holdUntil = iso(now + CAMPAIGN_RULES.holdMin * MIN);
  const pointsShown = quest.points * Math.max(crowd.multiplier, partners.boostAt(state, quest.brandId, now));
  const invite = openInvites(state, ctx, fanId).find((w) => w.questId === quest.id);
  events.push(
    newEvent('quest_started', actor, {
      fanId,
      questId: quest.id,
      holdUntil,
      pointsShown,
      fromZoneId: fan.profile(state, fanId)?.zoneId ?? null,
      waveId: invite?.waveId ?? null,
    }),
  );
  return { events, result: { questId: quest.id, holdUntil, pointsShown, replacedQuestId: current && current.questId !== quest.id ? current.questId : null } };
};

/** POST /api/quests/{id}/cancel: give up the place. */
const cancelQuest: Command<{ questId: string }, CancelQuestResponse> = (state, ctx, actor, input) => {
  const fanId = requireFan(state, actor);
  const hold = activeHold(state, ctx, fanId);
  if (hold?.questId !== input.questId) return { events: [], result: { questId: input.questId, released: false } };
  return {
    events: [newEvent('quest_cancelled', actor, { fanId, questId: input.questId, reason: 'fan' })],
    result: { questId: input.questId, released: true },
  };
};

/** POST /api/invites/{waveId}: the fan opens the invite or answers "Not now". */
const answerInvite: Command<{ waveId: string; action: 'open' | 'dismiss' }, InviteActionResponse> = (state, ctx, actor, input) => {
  const fanId = requireFan(state, actor);
  // Only an open invite: an expired, dismissed or already started one would inflate the funnel.
  const wave = openInvites(state, ctx, fanId).find((w) => w.waveId === input.waveId);
  if (!wave) return { events: [], error: new DomainError('not_found', 'No such invite') };
  const payload = { waveId: wave.waveId, questId: wave.questId, fanId };
  const event = input.action === 'open' ? newEvent('notification_opened', actor, payload) : newEvent('notification_dismissed', actor, payload);
  return { events: [event], result: { waveId: wave.waveId, questId: wave.questId, action: input.action } };
};

export const commands = { setQuestLimit, setZoneLimit, setCampaign, startQuest, cancelQuest, answerInvite } satisfies Record<string, Command<any, any>>;

// ─── Selectors ───────────────────────────────────────────────────────────────

/**
 * A quest's notification funnel, in distinct fans: notified by a wave, opened it, started the
 * quest, arrived at its stand after starting, and of those, came from another zone.
 */
export function questFunnel(state: State, ctx: Ctx, questId: string): QuestFunnel {
  const c = state.campaign;
  const quest = ctx.content.quests.find((q) => q.id === questId);
  const waves = c.waves.filter((w) => w.questId === questId);
  const notified = new Set(waves.flatMap((w) => w.fanIds));
  const opened = new Set(waves.flatMap((w) => c.opened[w.waveId] ?? []));
  const starts = c.starts.filter((s) => s.questId === questId);
  const startedFans = new Set(starts.map((s) => s.fanId));
  const arrivals = c.arrivals.filter((a) => a.questId === questId && startedFans.has(a.fanId));
  const zoneId = quest ? zoneOfQuest(quest) : null;
  const fromOtherZone = arrivals.filter((a) => {
    const start = starts.find((s) => s.fanId === a.fanId);
    return start?.fromZoneId != null && start.fromZoneId !== zoneId;
  }).length;
  const minutes = arrivals
    .map((a) => (a.festMs - (starts.find((s) => s.fanId === a.fanId)?.startedMs ?? a.festMs)) / MIN)
    .sort((x, y) => x - y);
  const median = minutes.length === 0 ? null : minutes[Math.floor((minutes.length - 1) / 2)]!;
  return { notified: notified.size, opened: opened.size, started: startedFans.size, arrived: arrivals.length, fromOtherZone, medianMinToStand: median };
}

/** Festival times of the accepted check-ins at these stations. */
export function arrivalTimesAt(state: State, stationIds: ReadonlySet<string>): number[] {
  return state.campaign.arrivals.filter((a) => stationIds.has(a.stationId)).map((a) => a.festMs);
}

/** The quest's place limit; `null` without one. */
export function placesLimit(state: State, questId: string): number | null {
  return state.campaign.questLimit[questId] ?? null;
}

/** Places left under the quest's or its zone's limit, whichever is tighter; `null` = no limit. */
export function placesLeft(state: State, ctx: Ctx, questId: string): number | null {
  const c = state.campaign;
  const q = questCount(state, ctx, questId);
  const questFree = freeOf(c.questLimit[questId], q.held + q.arrived);
  const zoneId = zoneOfQuest(questById(ctx, questId));
  const z = zoneId ? zoneCount(state, ctx, zoneId) : null;
  const zoneFree = zoneId && z ? freeOf(c.zoneLimit[zoneId], z.held + z.arrived) : null;
  if (questFree === null) return zoneFree;
  if (zoneFree === null) return questFree;
  return Math.min(questFree, zoneFree);
}

/** The place the fan holds now (one at a time). */
export function activeHold(state: State, ctx: Ctx, fanId: string): { questId: string; holdUntilMs: number } | null {
  const hold = state.campaign.holds[fanId];
  return hold && hold.holdUntilMs > ctx.festivalNowMs ? { questId: hold.questId, holdUntilMs: hold.holdUntilMs } : null;
}

/** The open notification inviting the fan (`NowResponse.invite`): the newest one. */
export function invite(state: State, ctx: Ctx, fanId: string): QuestInvite | null {
  const wave = openInvites(state, ctx, fanId).at(-1);
  return wave ? { waveId: wave.waveId, questId: wave.questId, expiresAt: iso(wave.expiresMs) } : null;
}

/**
 * Why the fan may not start the quest (no places, zone full); a fan holding a place on it passes.
 * The fan's own hold elsewhere is not counted: starting this quest replaces it.
 */
export function refusal(state: State, ctx: Ctx, fanId: string, questId: string): ErrorCode | null {
  if (activeHold(state, ctx, fanId)?.questId === questId) return null;
  if (questById(ctx, questId)?.paused) return 'quest_paused';
  const c = state.campaign;
  const q = questCount(state, ctx, questId, fanId);
  const max = c.questLimit[questId];
  if (max !== undefined && q.held + q.arrived >= max) return 'no_places';
  const zoneId = zoneOfQuest(questById(ctx, questId));
  const zoneMax = zoneId ? c.zoneLimit[zoneId] : undefined;
  if (zoneId && zoneMax !== undefined) {
    const z = zoneCount(state, ctx, zoneId, fanId);
    if (z.held + z.arrived >= zoneMax) return 'zone_full';
  }
  return null;
}
