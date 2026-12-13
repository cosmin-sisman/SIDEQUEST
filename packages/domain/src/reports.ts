/**
 * The detailed reports (admin): who the fans are, what they do and how the festival went, read from
 * the event log alone. Each permission is granted by the super admin; nobody else starts with one.
 *
 * The slice keeps one line per thing a fan did or got, at its festival time. Everything else is counted
 * from those lines when somebody asks, so the same filter (who, which part) scopes every number.
 */
import type { Actor, ErrorCode, ExportReportRequest, ExportReportResponse, FanFile, FanRow, JourneyPhase, Report, ReportBlock, ReportFilter, StoredEvent } from '@sidequest/contracts';
import { ReportName, reportRows } from '@sidequest/contracts';
import * as access from './access';
import * as artist from './artist';
import * as checkin from './checkin';
import * as fan from './fan';
import * as fraud from './fraud';
import * as journey from './journey';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type Query, type ReduceCtx } from './kernel';
import * as org from './org';
import * as signin from './signin';
import type { State } from './state';

/** A breakdown never shows a group smaller than this. */
export const SMALLEST_GROUP = 10;

// ─── What happened to each fan ───────────────────────────────────────────────

/** How each line reads in one fan's file (`$` is the name of what it is about), and whether the fan did it or only got it. */
const WHAT = {
  joined: { text: 'Joined', own: true },
  tastes: { text: 'Said what they like', own: true },
  account: { text: 'Saved an account', own: true },
  signed_in: { text: 'Signed in again', own: true },
  liked: { text: 'Liked $ without knowing the name', own: true },
  passed: { text: 'Heard $ and passed', own: true },
  planned: { text: 'Changed the schedule', own: true },
  zone: { text: 'Was at $', own: true },
  shown: { text: 'Saw “$”', own: false },
  started: { text: 'Started “$”', own: true },
  left: { text: 'Left “$”', own: true },
  expired: { text: 'Ran out of time on “$”', own: false },
  finished: { text: 'Finished “$”', own: true },
  refused: { text: 'Code refused: $', own: true },
  claimed: { text: 'Claimed $', own: true },
  redeemed: { text: 'Picked up $', own: true },
  photo: { text: 'Sent a moment for “$”', own: true },
  crew: { text: 'Joined a crew', own: true },
  looking: { text: 'Asked to meet someone new', own: true },
  met: { text: 'Met someone new', own: true },
  kept: { text: 'Wants to keep in touch', own: true },
  moment: { text: 'Lit up with everyone', own: true },
  mood: { text: 'Said how it felt', own: true },
  chapter: { text: 'Picked $ as the next festival', own: true },
  idea_yes: { text: 'Wants to do “$”', own: true },
  idea_no: { text: 'Said no to “$”', own: true },
  idea_done: { text: 'Did “$”', own: true },
  got_message: { text: 'Got the message “$”', own: false },
  read_message: { text: 'Opened the message “$”', own: true },
  got_invite: { text: 'Was invited to “$”', own: false },
  took_invite: { text: 'Opened the invitation to “$”', own: true },
  refused_invite: { text: 'Said not now to “$”', own: true },
} as const;
type What = keyof typeof WHAT;
/** `about`: the id of the quest, artist, zone, reward, chapter, message or refusal it is about. */
type Line = { seq: number; atMs: number; fanId: string; what: What; about: string | null; zoneId?: string | null; points?: number };

export interface ReportsState {
  clock: { festivalMs: number; realMs: number; speed: number } | null;
  /** The simulated part being recorded now: its events share one instant, and each fan's festival time runs on from `next`. */
  scripted: { at: string; next: Record<string, number> } | null;
  lines: readonly Line[];
  /** Later events name a code, a pair or a wave, not the fan. */
  claimOf: Record<string, string>;
  pairs: Record<string, string[]>;
}
export const initial: ReportsState = { clock: null, scripted: null, lines: [], claimOf: {}, pairs: {} };

/** Minutes between two things a simulated fan does. */
const STEP_MS = 4 * 60_000;

type Happened = Pick<Line, 'fanId' | 'what' | 'about' | 'zoneId' | 'points'>;
function happened(state: ReportsState, event: StoredEvent): Happened[] {
  const e = event as StoredEvent & { payload: any };
  const p = e.payload;
  const one = (what: What, about: string | null = null, more: Partial<Happened> = {}): Happened[] => [{ fanId: p.fanId, what, about, ...more }];
  const each = (fanIds: string[], what: What, about: string | null = null): Happened[] => fanIds.map((fanId) => ({ fanId, what, about }));
  switch (event.type) {
    case 'fan_joined':
      return one('joined');
    case 'fan_tastes_set':
      return one('tastes');
    case 'fan_account_saved':
      return one('account');
    case 'fan_signed_in':
      return one('signed_in');
    case 'blind_rated':
      return one(p.liked ? 'liked' : 'passed', p.artistId);
    case 'schedule_set':
      return one('planned');
    case 'fan_zone_set':
      return one('zone', p.zoneId, { zoneId: p.zoneId });
    case 'quests_shown':
      return (p.questIds as string[]).flatMap((id) => one('shown', id));
    case 'quest_started':
      return one('started', p.questId);
    case 'quest_cancelled':
      return p.reason === 'replaced' ? [] : one(p.reason === 'fan' ? 'left' : 'expired', p.questId);
    case 'checkin_recorded':
      return one('finished', p.questId, { zoneId: p.zoneId, points: p.pointsAwarded });
    case 'quest_completed':
      return one('finished', p.questId, { points: p.pointsAwarded });
    case 'checkin_rejected':
      return one('refused', p.reason);
    case 'reward_claimed':
      return one('claimed', p.rewardId);
    case 'reward_redeemed':
      return state.claimOf[p.code] ? each([state.claimOf[p.code]!], 'redeemed', p.rewardId) : [];
    case 'ugc_submitted':
      return one('photo', p.questId);
    case 'crew_created':
    case 'crew_joined':
      return one('crew');
    case 'mate_wanted':
      return one('looking');
    case 'mates_met':
      return each(state.pairs[p.pairId] ?? [], 'met');
    case 'mate_kept':
      return one('kept');
    case 'moment_joined':
      return each(p.fanIds, 'moment');
    case 'mood_shared':
      return one('mood');
    case 'chapter_picked':
      return one('chapter', p.chapterId);
    case 'idea_answered':
      return p.answer ? one(`idea_${p.answer}` as What, p.ideaId) : [];
    case 'broadcast_delivered':
      return each(p.fanIds, 'got_message', p.broadcastId);
    case 'broadcast_opened':
      return one('read_message', p.broadcastId);
    case 'notification_wave_sent':
      return each(p.fanIds, 'got_invite', p.questId);
    case 'notification_opened':
      return one('took_invite', p.questId);
    case 'notification_dismissed':
      return one('refused_invite', p.questId);
    default:
      return [];
  }
}

export function reduce(state: ReportsState, event: StoredEvent, _ctx: ReduceCtx): ReportsState {
  const clock = payloadOf(event, 'clock_set');
  if (clock) return { ...state, clock: { festivalMs: Date.parse(clock.festivalTime), realMs: Date.parse(event.at), speed: clock.speed } };
  const crowd = payloadOf(event, 'crowd_simulated');
  if (crowd) return { ...state, scripted: crowd.times ? { at: event.at, next: Object.fromEntries(Object.entries(crowd.times).map(([id, at]) => [id, Date.parse(at)])) } : null };
  const claimed = payloadOf(event, 'reward_claimed');
  const paired = payloadOf(event, 'mates_paired');
  const known: ReportsState = {
    ...state,
    ...(claimed ? { claimOf: { ...state.claimOf, [claimed.code]: claimed.fanId } } : {}),
    ...(paired ? { pairs: { ...state.pairs, [paired.pairId]: [paired.a.fanId, ...(paired.b.fanId ? [paired.b.fanId] : [])] } } : {}),
  };
  const list = happened(known, event);
  if (list.length === 0) return known;

  const { clock: c, scripted } = known;
  const now = c ? c.festivalMs + (Date.parse(event.at) - c.realMs) * c.speed : Date.parse(event.at);
  if (scripted?.at !== event.at) return { ...known, lines: [...known.lines, ...list.map((h) => ({ ...h, seq: event.seq, atMs: now }))] };
  const next = { ...scripted.next };
  const lines = list.map((h) => {
    const atMs = next[h.fanId] ?? now;
    next[h.fanId] = atMs + STEP_MS;
    return { ...h, seq: event.seq, atMs };
  });
  return { ...known, scripted: { ...scripted, next }, lines: [...known.lines, ...lines] };
}

// ─── Reading one fan ─────────────────────────────────────────────────────────

/** What the festival knows about a fan from what they did, whatever the part. */
export type FanFacts = {
  id: string;
  profile: fan.FanProfile;
  simulated: boolean;
  account: boolean;
  lines: readonly Line[];
  /** Finished quests, in order. */
  quests: readonly checkin.Completion[];
  points: number;
  foundGenres: string[];
  parts: JourneyPhase[];
  segments: Segment[];
};

/** Rules anyone can check, not a hidden score. A fan can be in several. */
const SEGMENTS = {
  open_ears: 'Open ears',
  with_people: 'With people',
  planner: 'Planners',
  quest_hunter: 'Quest hunters',
  came_back: 'Came back',
  quiet: 'Quiet',
} as const;
export type Segment = keyof typeof SEGMENTS;
const SEGMENT_RULES =
  'Open ears: liked or saw an artist outside their own genres. With people: in a crew, or met someone new. Planners: 3 concerts or more in the schedule. Quest hunters: 3 quests or more. Came back: active in two parts of the road. Quiet: finished no quest. One fan can be in several.';

/** Every fan's facts, over one pass of the log. */
function factsOf(state: State, ctx: Ctx, only?: string): FanFacts[] {
  const linesOf = new Map<string, Line[]>();
  for (const line of state.reports.lines) {
    if (only && line.fanId !== only) continue;
    const list = linesOf.get(line.fanId);
    if (list) list.push(line);
    else linesOf.set(line.fanId, [line]);
  }
  const simulated = journey.simulatedIds(state);
  return fan.ids(state).flatMap((id): FanFacts[] => {
    const profile = fan.profile(state, id);
    if (!profile || (only && id !== only)) return [];
    const lines = linesOf.get(id) ?? [];
    const did = new Set(lines.map((l) => l.what));
    const quests = checkin.completionsOf(state, id);
    const ways = signin.waysOf(state, id);
    const { foundGenres } = journey.taste(state, ctx, id, profile);
    const parts = [...new Set(lines.filter((l) => WHAT[l.what].own).map((l) => journey.partAt(ctx, l.atMs)))];
    const segments = (Object.keys(SEGMENTS) as Segment[]).filter(
      (s) =>
        ({
          open_ears: foundGenres.length > 0,
          with_people: did.has('crew') || did.has('met'),
          planner: profile.scheduleSetIds.length >= 3,
          quest_hunter: quests.length >= 3,
          came_back: parts.length >= 2,
          quiet: quests.length === 0,
        })[s],
    );
    return [{ id, profile, simulated: simulated.has(id), account: ways.email !== null || ways.social.length > 0, lines, quests, points: checkin.points(state, id), foundGenres, parts, segments }];
  });
}
/** Something the fan did, not something that only reached them. */
export const isOwn = (line: Pick<Line, 'what'>): boolean => WHAT[line.what].own;
export const factsAbout = (state: State, ctx: Ctx, fanId: string): FanFacts | null => factsOf(state, ctx, fanId)[0] ?? null;

/** The kernel already checked an account's role; this also covers the festival's shared key, which holds no report. */
function must(state: State, actor: Actor, permission: Parameters<typeof access.can>[2]): void {
  if (!access.can(state.access, actor, permission)) throw new DomainError('forbidden', 'Your role does not allow this.');
}

// ─── Counting ────────────────────────────────────────────────────────────────

const iso = (ms: number) => new Date(ms).toISOString();
const percent = (part: number, whole: number) => (whole === 0 ? 0 : Math.round((part / whole) * 100));
const median = (list: number[]): number | null => {
  if (list.length === 0) return null;
  const sorted = [...list].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid]! : Math.round(((sorted[mid - 1]! + sorted[mid]!) / 2) * 10) / 10;
};
/** How many different fans each key has, most first. */
function fansPer(lines: readonly Line[], keyOf: (line: Line) => string | null): Map<string, Set<string>> {
  const by = new Map<string, Set<string>>();
  for (const line of lines) {
    const key = keyOf(line);
    if (key === null) continue;
    const set = by.get(key);
    if (set) set.add(line.fanId);
    else by.set(key, new Set([line.fanId]));
  }
  return by;
}

/** The fans and the lines one report counts. */
type Scope = { facts: FanFacts[]; lines: Line[]; filter: ReportFilter };
function scopeOf(state: State, ctx: Ctx, filter: ReportFilter): Scope {
  const facts = factsOf(state, ctx).filter((f) => filter.who === 'all' || f.simulated === (filter.who === 'simulated'));
  const ids = new Set(facts.map((f) => f.id));
  const lines = state.reports.lines.filter((l) => ids.has(l.fanId) && (filter.part === 'all' || journey.partAt(ctx, l.atMs) === filter.part));
  return { facts, lines, filter };
}

type Counted = { label: string; value: number };
/** Groups of people: the small ones are left out, and the block says how many. */
function groups(id: string, title: string, help: string, rows: Counted[], of: number): ReportBlock {
  const shown = rows.filter((r) => r.value >= SMALLEST_GROUP);
  return { kind: 'bars', id, title, help, rows: shown.map((r) => ({ ...r, share: percent(r.value, of) })), hidden: rows.filter((r) => r.value > 0 && r.value < SMALLEST_GROUP).length };
}
const mostFirst = (rows: Counted[]) => [...rows].sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const genreName = (g: string) => capital(journey.genreWords(g));

const REFUSED: Partial<Record<ErrorCode, string>> = {
  invalid_token: 'Wrong or old code',
  already_done: 'Already did this quest',
  outside_window: 'Quest not open now',
  too_young: 'Under the age for it',
  quest_paused: 'Quest on pause',
  out_of_stock: 'Out of stock',
  no_active_quest: 'No quest at this stand now',
  no_places: 'No places left',
  zone_full: 'The zone is full',
  rate_limited: 'Too many tries',
};

/** An idea's title as a kind of thing: the name it holds belongs to one fan. */
const ideaName = (ctx: Ctx, id: string): string => ctx.content.ideas?.find((i) => i.id === id)?.title.replace(/\{(\w+)\}/g, 'their $1') ?? id;

/** The name of what a line is about. */
function nameOf(state: State, ctx: Ctx, { what, about }: Pick<Line, 'what' | 'about'>): string {
  if (about === null) return '';
  const { quests, artists, zones, rewards, chapters } = ctx.content;
  switch (what) {
    case 'liked':
    case 'passed':
      return artists.find((a) => a.id === about)?.name ?? about;
    case 'zone':
      return zones.find((z) => z.id === about)?.name ?? about;
    case 'claimed':
    case 'redeemed':
      return rewards.find((r) => r.id === about)?.name ?? about;
    case 'chapter':
      return chapters?.find((c) => c.id === about)?.name ?? about;
    case 'idea_yes':
    case 'idea_no':
    case 'idea_done':
      return ideaName(ctx, about);
    case 'got_message':
    case 'read_message':
      return state.notify.sent.find((s) => s.id === about)?.draft.title ?? about;
    case 'refused':
      return (REFUSED[about as ErrorCode] ?? about).toLowerCase();
    default:
      return quests.find((q) => q.id === about)?.title ?? about;
  }
}

/** Hours in the order of a festival day, which ends long after midnight. */
const DAY_STARTS = 6;
function clockOf(ctx: Ctx) {
  const parts = (ms: number, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone: ctx.content.timezone, ...options }).format(ms);
  return {
    hour: (ms: number) => Number(parts(ms, { hour: '2-digit', hourCycle: 'h23' })),
    day: (ms: number) => parts(ms - DAY_STARTS * 3_600_000, { day: 'numeric', month: 'short' }),
  };
}
const hourName = (h: number) => `${String(h).padStart(2, '0')}:00`;
/** From the first hour with something in it to the last, without holes. */
function hoursIn(hours: number[]): number[] {
  const order = hours.map((h) => (h - DAY_STARTS + 24) % 24);
  if (order.length === 0) return [];
  const [from, to] = [Math.min(...order), Math.max(...order)];
  return Array.from({ length: to - from + 1 }, (_, i) => (from + i + DAY_STARTS) % 24);
}
const countBy = <T,>(list: readonly T[], keyOf: (item: T) => string | number): Map<string | number, number> => {
  const by = new Map<string | number, number>();
  for (const item of list) by.set(keyOf(item), (by.get(keyOf(item)) ?? 0) + 1);
  return by;
};

function report(ctx: Ctx, { facts }: Scope, blocks: ReportBlock[]): Report {
  return { at: iso(ctx.festivalNowMs), fans: { counted: facts.length, simulated: facts.filter((f) => f.simulated).length }, blocks };
}

const PART_NAMES: Record<JourneyPhase, string> = { before: 'Before', live: 'Live', after: 'After' };
const PARTS = Object.keys(PART_NAMES) as JourneyPhase[];

// ─── Fans ────────────────────────────────────────────────────────────────────

const fans: Query<ReportFilter, Report> = (state, ctx, actor, filter) => {
  must(state, actor, 'report_fans.view');
  const scope = scopeOf(state, ctx, filter);
  // With a part picked, the report is about the fans who did something in it.
  const active = new Set(scope.lines.filter((l) => WHAT[l.what].own).map((l) => l.fanId));
  const facts = filter.part === 'all' ? scope.facts : scope.facts.filter((f) => active.has(f.id));
  const n = facts.length;
  const having = (test: (f: FanFacts) => boolean) => facts.filter(test).length;
  const share = (count: number) => `${percent(count, n)}% of fans`;
  const stat = (label: string, count: number) => ({ label, value: count, unit: 'n' as const, note: share(count) });
  const bucket = (value: (f: FanFacts) => number, limits: [string, number, number][]) => limits.map(([label, from, to]) => ({ label, value: having((f) => value(f) >= from && value(f) <= to) }));
  const per = (keys: (f: FanFacts) => string[]) => {
    const by = countBy(facts.flatMap(keys), (k) => k);
    return mostFirst([...by].map(([label, value]) => ({ label: String(label), value })));
  };
  const concerts = new Map(org.concerts(state, ctx).map((c) => [c.id, c.artistId]));
  const artistName = (id: string) => ctx.content.artists.find((a) => a.id === id)?.name ?? id;
  const segmentRows = (Object.keys(SEGMENTS) as Segment[]).map((s) => ({ segment: s, members: facts.filter((f) => f.segments.includes(s)) }));
  const points = bucket((f) => f.points, [['0 to 50', -Infinity, 50], ['51 to 100', 51, 100], ['101 to 150', 101, 150], ['151 to 200', 151, 200], ['Over 200', 201, Infinity]]);

  return report(ctx, { ...scope, facts }, [
    {
      kind: 'stats', id: 'totals', title: 'The fans', help: 'Everyone who joined. An account means an email or a social account; a guest has only a nickname. The median is the fan in the middle: half have more, half have less.',
      items: [
        { label: 'Fans', value: n, unit: 'n', note: null },
        stat('With an account', having((f) => f.account)),
        stat('Finished a quest', having((f) => f.quests.length > 0)),
        stat('Found a new genre', having((f) => f.foundGenres.length > 0)),
        stat('In a crew or met someone', having((f) => f.segments.includes('with_people'))),
        stat('Came back in another part', having((f) => f.segments.includes('came_back'))),
        { label: 'Quests, the middle fan', value: median(facts.map((f) => f.quests.length)), unit: 'n', note: null },
        { label: 'Points, the middle fan', value: median(facts.map((f) => f.points)), unit: 'pts', note: null },
      ],
    },
    groups('segments', 'What kind of fans', SEGMENT_RULES, mostFirst(segmentRows.map(({ segment, members }) => ({ label: SEGMENTS[segment], value: members.length }))), n),
    groups('depth', 'How far they go', 'Fans by the number of quests they finished, in any part of the road.', bucket((f) => f.quests.length, [['None or 1', 0, 1], ['2 quests', 2, 2], ['3 quests', 3, 3], ['4 quests', 4, 4], ['5 or more', 5, Infinity]]), n),
    {
      kind: 'grid', id: 'segments-parts', title: 'When each kind is here', help: 'Of the fans in each group, how many percent did something themselves in each part of the road.', unit: '%',
      columns: PARTS.map((p) => PART_NAMES[p]),
      rows: segmentRows.filter(({ members }) => members.length >= SMALLEST_GROUP).map(({ segment, members }) => ({ label: SEGMENTS[segment], values: PARTS.map((p) => percent(members.filter((f) => f.parts.includes(p)).length, members.length)) })),
      hidden: segmentRows.filter(({ members }) => members.length > 0 && members.length < SMALLEST_GROUP).length,
    },
    groups('came-for', 'The music they came for', 'Genres picked when they joined. One fan can pick several.', per((f) => f.profile.genres.map(genreName)), n),
    groups('found', 'The music they found here', 'Genres they did not pick, of artists they liked without a name or went to see.', per((f) => f.foundGenres.map(genreName)), n),
    groups('plan', 'Who they plan to see', 'Artists in the fans’ schedules.', per((f) => [...new Set(f.profile.scheduleSetIds.flatMap((id) => (concerts.has(id) ? [artistName(concerts.get(id)!)] : [])))]).slice(0, 12), n),
    { kind: 'columns', id: 'points', title: 'How points are spread', help: 'Fans by the points they have now.', items: points.filter((r) => r.value >= SMALLEST_GROUP), hidden: points.filter((r) => r.value > 0 && r.value < SMALLEST_GROUP).length },
  ]);
};

// ─── Behaviour ───────────────────────────────────────────────────────────────

const behaviour: Query<ReportFilter, Report> = (state, ctx, actor, filter) => {
  must(state, actor, 'report_behaviour.view');
  const scope = scopeOf(state, ctx, filter);
  const { facts, lines } = scope;
  const own = lines.filter((l) => WHAT[l.what].own);
  const of = (...whats: What[]) => lines.filter((l) => whats.includes(l.what));
  const distinct = (...whats: What[]) => new Set(of(...whats).map((l) => l.fanId)).size;
  const n = facts.length;
  const clock = clockOf(ctx);
  const simulated = new Set(facts.filter((f) => f.simulated).map((f) => f.id));

  // Only real fans: the minutes of the simulated ones are part of their script.
  const startedAt = new Map<string, number>();
  const minutes: number[] = [];
  for (const l of lines) {
    if (simulated.has(l.fanId)) continue;
    if (l.what === 'started') startedAt.set(`${l.fanId}:${l.about}`, l.atMs);
    const from = l.what === 'finished' ? startedAt.get(`${l.fanId}:${l.about}`) : undefined;
    if (from !== undefined && l.atMs >= from) minutes.push(Math.round((l.atMs - from) / 60_000));
  }

  const road: [string, What[]][] = [
    ['Joined', ['joined']],
    ['Saw a quest', ['shown', 'got_invite']],
    ['Started one', ['started']],
    ['Finished one', ['finished']],
    ['Claimed a reward', ['claimed']],
    ['Picked it up', ['redeemed']],
  ];
  const perQuest = (what: What) => fansPer(of(what), (l) => l.about);
  const [shown, started, finished, left] = [perQuest('shown'), perQuest('started'), perQuest('finished'), fansPer(of('left', 'expired'), (l) => l.about)];
  const [wanted, did, refused] = [perQuest('idea_yes'), perQuest('idea_done'), perQuest('idea_no')];
  const pointsOf = countPoints(of('finished'));
  const questIds = [...new Set([...shown.keys(), ...started.keys(), ...finished.keys()])];
  const size = (map: Map<string, Set<string>>, id: string) => map.get(id)?.size ?? 0;

  const ACTIONS: [string, What[]][] = [
    ['Listened without a name', ['liked', 'passed']],
    ['Planned concerts', ['planned']],
    ['Started a quest', ['started']],
    ['Finished a quest', ['finished']],
    ['Sent a photo', ['photo']],
    ['Crews and new people', ['crew', 'looking', 'met', 'kept']],
    ['Opened a message', ['read_message', 'took_invite']],
    ['Lit up with everyone', ['moment']],
    ['Said how it felt, or what is next', ['mood', 'chapter']],
    ['Answered an idea for after', ['idea_yes', 'idea_no', 'idea_done']],
  ];
  const hours = hoursIn(own.map((l) => clock.hour(l.atMs)));
  const perHour = countBy(own, (l) => clock.hour(l.atMs));
  const days = countBy([...own].sort((a, b) => a.atMs - b.atMs), (l) => clock.day(l.atMs));
  const heard = fansPer(of('liked', 'passed'), (l) => l.about);
  const liked = fansPer(of('liked'), (l) => l.about);
  const got = fansPer(of('got_message'), (l) => l.about);
  const read = fansPer(of('read_message'), (l) => l.about);

  return report(ctx, scope, [
    {
      kind: 'stats', id: 'totals', title: 'What they do', help: 'An action is something the fan did: a listen, a start, a finish, a message opened. What only reached them (a quest shown, a message received) is not counted.',
      items: [
        { label: 'Actions', value: own.length, unit: 'n', note: null },
        { label: 'Actions, the middle fan', value: median(facts.map((f) => own.filter((l) => l.fanId === f.id).length)), unit: 'n', note: null },
        { label: 'Start to finish', value: median(minutes), unit: 'min', note: minutes.length ? `median of ${minutes.length} quests, real fans only` : 'real fans only, none yet' },
        { label: 'Started and did not finish', value: of('left', 'expired').length, unit: 'n', note: `${percent(of('left', 'expired').length, of('started').length)}% of starts` },
        { label: 'Codes refused', value: of('refused').length, unit: 'n', note: null },
      ],
    },
    { kind: 'bars', id: 'road', title: 'From joining to the reward', help: 'Fans who did each step at least once. A fan can finish without starting (a walk-up at a stand), so a step can be larger than the one before.', rows: road.map(([label, whats]) => ({ label, value: distinct(...whats), share: percent(distinct(...whats), n) })), hidden: 0 },
    { kind: 'columns', id: 'hours', title: 'At what time of day', help: 'The fans’ own actions by hour, at the festival’s time.', items: hours.map((h) => ({ label: hourName(h), value: perHour.get(h) ?? 0 })), hidden: 0 },
    { kind: 'columns', id: 'days', title: 'On which day', help: `The fans’ own actions by day. A day ends at ${hourName(DAY_STARTS)}, after the last concert.`, items: [...days].map(([label, value]) => ({ label: String(label), value })), hidden: 0 },
    {
      kind: 'grid', id: 'actions', title: 'What they do in each part', help: 'Percent of the fans counted who did it at least once in that part of the road.', unit: '%', columns: PARTS.map((p) => PART_NAMES[p]), hidden: 0,
      rows: ACTIONS.map(([label, whats]) => ({ label, values: PARTS.map((p) => percent(new Set(of(...whats).filter((l) => journey.partAt(ctx, l.atMs) === p).map((l) => l.fanId)).size, n)) })),
    },
    {
      kind: 'table', id: 'quests', title: 'Every quest', help: 'Fans, each counted once per quest. Finish rate: fans who finished, of those who started. A dash: it was never in the list, or nobody has to start it.',
      columns: ['Quest', 'Saw it', 'Started', 'Finished', 'Finish rate %', 'Left half way', 'Points given'],
      rows: questIds
        .map((id) => [nameOf(state, ctx, { what: 'started', about: id }), size(shown, id) || null, size(started, id), size(finished, id), size(started, id) ? Math.min(100, percent(size(finished, id), size(started, id))) : null, size(left, id), pointsOf.get(id) ?? 0])
        .sort((a, b) => (b[3] as number) - (a[3] as number) || ((b[1] as number | null) ?? 0) - ((a[1] as number | null) ?? 0)),
    },
    {
      kind: 'table', id: 'listens', title: 'Songs without a name', help: 'What fans say before they know who it is. Outside their genres: fans who liked it and had not picked any genre of the artist.',
      columns: ['Artist', 'Heard by', 'Liked by', 'Liked %', 'Outside their genres'],
      rows: [...heard]
        .map(([id, all]) => {
          const artistGenres = ctx.content.artists.find((a) => a.id === id)?.genres ?? [];
          const yes = liked.get(id) ?? new Set<string>();
          const outside = facts.filter((f) => yes.has(f.id) && !f.profile.genres.some((g) => artistGenres.includes(g as never))).length;
          return [nameOf(state, ctx, { what: 'liked', about: id }), all.size, yes.size, percent(yes.size, all.size), outside];
        })
        .sort((a, b) => (b[2] as number) - (a[2] as number)),
    },
    {
      kind: 'table', id: 'ideas', title: 'Ideas for after', help: 'What fans answer to the things to do that are picked for each of them. An answer can change, so each fan counts once per column.',
      columns: ['Idea', 'Said yes', 'Did it', 'Said no'],
      rows: (ctx.content.ideas ?? [])
        .map((i) => [ideaName(ctx, i.id), size(wanted, i.id), size(did, i.id), size(refused, i.id)])
        .filter((r) => r.slice(1).some((v) => (v as number) > 0))
        .sort((a, b) => (b[1] as number) + (b[2] as number) - (a[1] as number) - (a[2] as number)),
    },
    {
      kind: 'table', id: 'messages', title: 'Messages and notifications', help: 'How many fans got each message and opened it. Simulated fans get messages and never open them, so filter by real fans to read the open rate.',
      columns: ['Message', 'Got it', 'Opened it', 'Opened %'],
      rows: [...got].map(([id, all]) => [nameOf(state, ctx, { what: 'got_message', about: id }), all.size, size(read, id), percent(size(read, id), all.size)]),
    },
    { kind: 'bars', id: 'refused', title: 'Why a code is refused', help: 'Each refused check-in, by its reason.', rows: mostFirst([...countBy(of('refused'), (l) => l.about ?? '')].map(([id, value]) => ({ label: REFUSED[id as ErrorCode] ?? String(id), value }))).map((r) => ({ ...r, share: null })), hidden: 0 },
  ]);
};

function countPoints(lines: readonly Line[]): Map<string, number> {
  const by = new Map<string, number>();
  for (const l of lines) if (l.about) by.set(l.about, (by.get(l.about) ?? 0) + (l.points ?? 0));
  return by;
}

// ─── Festival ────────────────────────────────────────────────────────────────

const festival: Query<ReportFilter, Report> = (state, ctx, actor, filter) => {
  must(state, actor, 'report_festival.view');
  const scope = scopeOf(state, ctx, filter);
  const { facts, lines } = scope;
  const of = (...whats: What[]) => lines.filter((l) => whats.includes(l.what));
  const n = facts.length;
  const { content } = ctx;
  const clock = clockOf(ctx);
  const atZone = of('finished').filter((l) => l.zoneId);
  const hours = hoursIn(atZone.map((l) => clock.hour(l.atMs)));
  const density = org.densityByZone(state, ctx);
  const submissions = facts.flatMap((f) => state.ugc.submissions.filter((s) => s.fanId === f.id));
  const ids = new Set(facts.map((f) => f.id));
  const flags = state.fraud.flags.filter((f) => ids.has(f.fanId));
  const taken = facts.reduce((sum, f) => sum + fraud.cancelledPoints(state, f.id), 0);
  const inPlan = countBy(facts.flatMap((f) => [...new Set(org.concerts(state, ctx).filter((c) => f.profile.scheduleSetIds.includes(c.id)).map((c) => c.artistId))]), (id) => id);
  const heard = fansPer(of('liked', 'passed'), (l) => l.about);
  const liked = fansPer(of('liked'), (l) => l.about);
  const moods = countBy(facts.flatMap((f) => state.journey.moods[f.id] ?? []), (w) => w);
  const next = countBy(facts.flatMap((f) => state.journey.chapter[f.id] ?? []), (c) => c);
  const size = (by: Map<string, Set<string>>, id: string) => by.get(id)?.size ?? 0;
  const visitors = (questIds: string[], ...whats: What[]) => new Set(of(...whats).filter((l) => l.about && questIds.includes(l.about)).map((l) => l.fanId)).size;

  return report(ctx, scope, [
    {
      kind: 'stats', id: 'totals', title: 'The festival', help: 'A check-in is a code scanned or typed at a stand or a stage. Points given are before any were taken back.',
      items: [
        { label: 'Check-ins at the festival', value: atZone.length, unit: 'n', note: `${new Set(atZone.map((l) => l.fanId)).size} fans` },
        { label: 'Points given', value: of('finished').reduce((sum, l) => sum + (l.points ?? 0), 0), unit: 'pts', note: null },
        { label: 'Rewards claimed', value: of('claimed').length, unit: 'n', note: `${of('redeemed').length} picked up` },
        { label: 'Photos and clips', value: submissions.length, unit: 'n', note: `${submissions.filter((s) => s.status === 'approved').length} approved` },
        { label: 'New people met', value: of('met').length, unit: 'n', note: 'each pair counts two fans' },
        { label: 'Check-ins flagged', value: flags.length, unit: 'n', note: `${taken} points taken back` },
      ],
    },
    { kind: 'grid', id: 'zones-hours', title: 'Where and when', help: 'Check-ins in each zone, by hour of the day.', unit: 'n', columns: hours.map(hourName), hidden: 0, rows: content.zones.map((z) => ({ label: z.name, values: hours.map((h) => atZone.filter((l) => l.zoneId === z.id && clock.hour(l.atMs) === h).length) })) },
    {
      kind: 'table', id: 'zones', title: 'Every zone', help: 'How full it is now comes from the simulated crowd of the concerts, the same number as on the map.',
      columns: ['Zone', 'Check-ins', 'Fans', 'Points given', 'Full now %'],
      rows: content.zones.map((z) => {
        const here = atZone.filter((l) => l.zoneId === z.id);
        return [z.name, here.length, new Set(here.map((l) => l.fanId)).size, here.reduce((sum, l) => sum + (l.points ?? 0), 0), Math.round((density[z.id] ?? z.baseRho) * 100)];
      }).sort((a, b) => (b[1] as number) - (a[1] as number)),
    },
    {
      kind: 'table', id: 'artists', title: 'Every artist', help: 'Planned: in the fans’ schedules. New fans: checked in at the set after SIDEQUEST recommended an artist they had not picked; this last column counts everyone, whatever the filter.',
      columns: ['Artist', 'Planned by', 'Heard without a name', 'Liked', 'New fans'],
      rows: content.artists
        .map((a) => [a.name, inPlan.get(a.id) ?? 0, size(heard, a.id), size(liked, a.id), (artist.queries.stats(state, ctx, { kind: 'organizer' }, { artistId: a.id }) as { funnel: { newFans: number } }).funnel.newFans])
        .sort((a, b) => (b[1] as number) + (b[3] as number) - (a[1] as number) - (a[3] as number)),
    },
    {
      kind: 'table', id: 'brands', title: 'Every brand', help: 'Fans, each counted once per brand, over all its quests.',
      columns: ['Brand', 'Quests', 'Saw one', 'Started', 'Finished', 'Claimed a reward', 'Picked it up'],
      rows: content.brands
        .map((b) => {
          const questIds = content.quests.filter((q) => q.brandId === b.id).map((q) => q.id);
          const rewardIds = content.rewards.filter((r) => r.brandId === b.id).map((r) => r.id);
          return [b.name, questIds.length, visitors(questIds, 'shown'), visitors(questIds, 'started'), visitors(questIds, 'finished'), visitors(rewardIds, 'claimed'), visitors(rewardIds, 'redeemed')];
        })
        .sort((a, b) => (b[4] as number) - (a[4] as number)),
    },
    {
      kind: 'table', id: 'rewards', title: 'Every reward', help: 'Left: what remains of the stock for everyone, whatever the filter.',
      columns: ['Reward', 'Claimed', 'Picked up', 'Left'],
      rows: content.rewards.map((r) => [r.name, of('claimed').filter((l) => l.about === r.id).length, of('redeemed').filter((l) => l.about === r.id).length, checkin.stockLeft(state, r)]),
    },
    groups('moods', 'How it felt', 'Words the fans picked after the festival, up to three each.', mostFirst([...moods].map(([w, value]) => ({ label: capital(String(w)), value }))), n),
    groups('next', 'Where they go next', 'The next festival each fan picked.', mostFirst([...next].map(([id, value]) => ({ label: content.chapters?.find((c) => c.id === id)?.name ?? String(id), value }))), n),
  ]);
};

// ─── One fan at a time ───────────────────────────────────────────────────────

const rowOf = (f: FanFacts): FanRow => {
  const own = f.lines.filter((l) => WHAT[l.what].own);
  return {
    id: f.id,
    nickname: f.profile.nickname,
    simulated: f.simulated,
    account: f.account,
    points: f.points,
    quests: f.quests.length,
    actions: own.length,
    lastAt: own.length ? iso(Math.max(...own.map((l) => l.atMs))) : null,
    parts: PARTS.filter((p) => f.parts.includes(p)),
    segments: f.segments.map((s) => SEGMENTS[s]),
  };
};

const peopleIn = (state: State, ctx: Ctx, filter: ReportFilter): FanRow[] =>
  scopeOf(state, ctx, filter)
    .facts.map(rowOf)
    .filter((r) => filter.part === 'all' || r.parts.includes(filter.part))
    .sort((a, b) => b.points - a.points || a.nickname.localeCompare(b.nickname));
const people: Query<ReportFilter, FanRow[]> = (state, ctx, actor, filter) => {
  must(state, actor, 'report_people.view');
  return peopleIn(state, ctx, filter);
};

/** One person's file. It is a command because looking at it leaves a line in the audit log. */
const openFan: Command<{ fanId: string }, FanFile> = (state, ctx, actor, { fanId }) => {
  must(state, actor, 'report_people.view');
  const f = factsAbout(state, ctx, fanId);
  if (!f) throw new DomainError('not_found', `No fan ${fanId}`);
  const road = journey.pairedWith(state, fanId);
  const chapter = state.journey.chapter[fanId];
  const concerts = org.concerts(state, ctx);
  return {
    events: [newEvent('fan_file_opened', actor, { fanId })],
    result: {
      fan: rowOf(f),
      adult: f.profile.isAdult,
      genres: f.profile.genres as FanFile['genres'],
      foundGenres: f.foundGenres as FanFile['genres'],
      planned: [...new Set(f.profile.scheduleSetIds.flatMap((id) => concerts.find((c) => c.id === id)?.artistId ?? []))].map((id) => ctx.content.artists.find((a) => a.id === id)?.name ?? id),
      zones: [...new Set(f.lines.flatMap((l) => l.zoneId ?? []))].map((id) => ctx.content.zones.find((z) => z.id === id)?.name ?? id),
      crew: state.journey.crews.find((c) => c.fanIds.includes(fanId))?.name ?? null,
      met: road,
      mood: state.journey.moods[fanId] ?? [],
      next: chapter ? (ctx.content.chapters?.find((c) => c.id === chapter)?.name ?? chapter) : null,
      timeline: [...f.lines]
        .sort((a, b) => b.atMs - a.atMs || b.seq - a.seq)
        .map((l) => ({ at: iso(l.atMs), part: journey.partAt(ctx, l.atMs), text: WHAT[l.what].text.replace('$', () => nameOf(state, ctx, l)), points: l.points ?? null })),
    },
  };
};

// ─── Taking data out ─────────────────────────────────────────────────────────

/** A spreadsheet runs a cell that starts like a formula, and a nickname is a fan's own text. */
const cellText = (value: string | number | null) => {
  if (value === null) return '';
  if (typeof value === 'number') return String(value);
  return `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replaceAll('"', '""')}"`;
};

const exportReport: Command<ExportReportRequest & { report: ReportName }, ExportReportResponse> = async (state, ctx, actor, { report: name, block: id, who, part }) => {
  if (!ReportName.options.includes(name)) throw new DomainError('not_found', `No report ${name}`);
  must(state, actor, `report_${name}.view`);
  must(state, actor, `report_${name}.export`);
  const filter = { who, part };
  let title = 'Fans, one by one';
  let rows: (string | number | null)[][];
  if (name === 'people') {
    rows = [
      ['Fan', 'Nickname', 'Simulated', 'Account', 'Points', 'Quests', 'Actions', 'Last active', 'Parts', 'Groups'],
      ...peopleIn(state, ctx, filter).map((r) => [r.id, r.nickname, r.simulated ? 'yes' : 'no', r.account ? 'yes' : 'no', r.points, r.quests, r.actions, r.lastAt, r.parts.join(' '), r.segments.join(', ')]),
    ];
  } else {
    const block = (await queries[name](state, ctx, actor, filter)).blocks.find((b) => b.id === id);
    if (!block) throw new DomainError('not_found', `No block ${id}`);
    title = block.title;
    rows = reportRows(block);
  }
  return {
    events: [newEvent('report_exported', actor, { report: name, block: title, rows: rows.length - 1 })],
    result: { fileName: `sidequest-${name}-${id}.csv`, csv: rows.map((r) => r.map(cellText).join(',')).join('\r\n') },
  };
};

export const queries = { fans, behaviour, festival, people } satisfies Record<string, Query<any, any>>;
export const commands = { openFan, exportReport } satisfies Record<string, Command<any, any>>;
