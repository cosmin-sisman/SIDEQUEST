/**
 * The fan's whole road (before, live, after): blind listens, crews, meeting someone new, the shared
 * moment, the words after, and the next chapter of the season. One slice, because every step reads
 * the ones before it: what a fan heard before and did live decides what "after" proposes.
 */
import {
  MOOD_WORDS,
  type Actor,
  type BlindResult,
  type ChapterOption,
  type CrewView,
  type FeedItem,
  type FoundArtist,
  type JourneyPhase,
  type JourneyStep,
  type JourneyView,
  type MateView,
  type MomentView,
  type MoodWord,
  type OrgJourney,
  type PublicMoment,
  type StoredEvent,
  type WordCount,
} from '@sidequest/contracts';
import * as checkin from './checkin';
import { crowdEvents, PARTS } from './crowd';
import * as fan from './fan';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type NewEvent, type Query, type ReduceCtx } from './kernel';
import * as org from './org';
import type { State } from './state';

const DAY = 24 * 60 * 60_000;
export const JOURNEY_RULES = {
  /** Blind listens that complete "Three songs, no names". */
  blindTarget: 3,
  crewMax: 8,
  /** Real time a fan waits for a real mate before a simulated one steps in. */
  mateWaitMs: 12_000,
  momentLeadMs: 8_000,
  momentMs: 24_000,
} as const;

type Crew = { crewId: string; code: string; name: string; fanIds: string[] };
type Pair = {
  pairId: string;
  a: { fanId: string; code: string };
  b: { fanId: string | null; nickname: string; code: string };
  shared: string[];
  zoneId: string;
  icebreaker: string;
  met: boolean;
  kept: string[];
};
type Moment = { momentId: string; title: string; startsAt: string; endsAt: string; fanIds: string[] };

export type JourneyState = {
  blind: Record<string, { artistId: string; liked: boolean }[]>;
  crews: Crew[];
  /** Fans waiting for a mate, with the real time they asked. */
  looking: Record<string, number>;
  pairs: Pair[];
  moments: Moment[];
  moods: Record<string, MoodWord[]>;
  chapter: Record<string, string>;
  simulated: string[];
  /** The parts of the road the demo crowd already lived. */
  crowdParts: JourneyPhase[];
  feed: FeedItem[];
};

export const initial: JourneyState = { blind: {}, crews: [], looking: {}, pairs: [], moments: [], moods: {}, chapter: {}, simulated: [], crowdParts: [], feed: [] };

const FEED_SIZE = 40;

/** One line for the organizer's live feed. No names: the organizer sees what happens, not who. */
function feedLine(state: JourneyState, event: StoredEvent, ctx: ReduceCtx): Pick<FeedItem, 'kind' | 'text'> | null {
  const questTitle = (id: string) => ctx.content.quests.find((q) => q.id === id)?.title ?? id;
  const artistName = (id: string) => ctx.content.artists.find((a) => a.id === id)?.name ?? id;
  const blind = payloadOf(event, 'blind_rated');
  if (blind) return blind.liked ? { kind: 'blind', text: `${artistName(blind.artistId)}, liked without a name` } : null;
  const crew = payloadOf(event, 'crew_created');
  if (crew) return { kind: 'crew', text: `A new crew: ${crew.name}` };
  const joined = payloadOf(event, 'crew_joined');
  if (joined && !state.simulated.includes(joined.fanId)) return { kind: 'crew', text: `${state.crews.find((c) => c.crewId === joined.crewId)?.name ?? 'A crew'} grew by one` };
  if (event.type === 'mates_paired') return { kind: 'mate', text: 'Two fans who never met are looking for each other' };
  if (event.type === 'mates_met') return { kind: 'mate', text: 'Two strangers just met' };
  const done = payloadOf(event, 'checkin_recorded');
  if (done) return { kind: 'checkin', text: `Check-in: ${questTitle(done.questId)}` };
  const reward = payloadOf(event, 'reward_redeemed');
  if (reward) return { kind: 'reward', text: `Handed out: ${ctx.content.rewards.find((r) => r.id === reward.rewardId)?.name ?? reward.rewardId}` };
  const moment = payloadOf(event, 'moment_launched');
  if (moment) return { kind: 'moment', text: `Moment launched: ${moment.title}` };
  const mood = payloadOf(event, 'mood_shared');
  if (mood) return { kind: 'mood', text: `It felt ${mood.words.join(', ')}` };
  const chapter = payloadOf(event, 'chapter_picked');
  if (chapter) return { kind: 'chapter', text: `Next chapter: ${ctx.content.chapters?.find((c) => c.id === chapter.chapterId)?.name ?? chapter.chapterId}` };
  if (event.type === 'fan_joined') return { kind: 'join', text: 'A new fan is on the road' };
  return null;
}

export function reduce(state: JourneyState, event: StoredEvent, ctx: ReduceCtx): JourneyState {
  const line = feedLine(state, event, ctx);
  const next = fold(state, event);
  return line ? { ...next, feed: [{ seq: event.seq, at: event.at, ...line }, ...next.feed].slice(0, FEED_SIZE) } : next;
}

function fold(state: JourneyState, event: StoredEvent): JourneyState {
  const blind = payloadOf(event, 'blind_rated');
  if (blind) {
    const before = state.blind[blind.fanId] ?? [];
    return { ...state, blind: { ...state.blind, [blind.fanId]: [...before, { artistId: blind.artistId, liked: blind.liked }] } };
  }
  const created = payloadOf(event, 'crew_created');
  if (created) return { ...state, crews: [...state.crews, { crewId: created.crewId, code: created.code, name: created.name, fanIds: [created.fanId] }] };
  const joined = payloadOf(event, 'crew_joined');
  if (joined) return { ...state, crews: state.crews.map((c) => (c.crewId === joined.crewId ? { ...c, fanIds: [...c.fanIds, joined.fanId] } : c)) };
  const wanted = payloadOf(event, 'mate_wanted');
  if (wanted) return { ...state, looking: { ...state.looking, [wanted.fanId]: Date.parse(event.at) } };
  const paired = payloadOf(event, 'mates_paired');
  if (paired) {
    const { [paired.a.fanId]: _a, [paired.b.fanId ?? '']: _b, ...looking } = state.looking;
    return { ...state, looking, pairs: [...state.pairs, { ...paired, met: false, kept: [] }] };
  }
  const met = payloadOf(event, 'mates_met');
  if (met) return { ...state, pairs: state.pairs.map((p) => (p.pairId === met.pairId ? { ...p, met: true } : p)) };
  const kept = payloadOf(event, 'mate_kept');
  if (kept) return { ...state, pairs: state.pairs.map((p) => (p.pairId === kept.pairId ? { ...p, kept: [...new Set([...p.kept, kept.fanId])] } : p)) };
  const launched = payloadOf(event, 'moment_launched');
  if (launched) return { ...state, moments: [...state.moments, { ...launched, fanIds: [] }] };
  const lit = payloadOf(event, 'moment_joined');
  if (lit) return { ...state, moments: state.moments.map((m) => (m.momentId === lit.momentId ? { ...m, fanIds: [...new Set([...m.fanIds, ...lit.fanIds])] } : m)) };
  const mood = payloadOf(event, 'mood_shared');
  if (mood) return { ...state, moods: { ...state.moods, [mood.fanId]: mood.words } };
  const chapter = payloadOf(event, 'chapter_picked');
  if (chapter) return { ...state, chapter: { ...state.chapter, [chapter.fanId]: chapter.chapterId } };
  const crowd = payloadOf(event, 'crowd_simulated');
  if (crowd) return { ...state, simulated: crowd.fanIds, crowdParts: [...state.crowdParts, crowd.part] };
  return state;
}

// ─── Reading the state ───────────────────────────────────────────────────────

const iso = (ms: number) => new Date(ms).toISOString();

function fanOf(state: State, actor: Actor): { fanId: string; profile: fan.FanProfile } {
  const profile = actor.kind === 'fan' && actor.id ? fan.profile(state, actor.id) : null;
  if (!actor.id || !profile) throw new DomainError('unauthorized', 'Join the festival first');
  return { fanId: actor.id, profile };
}

function requireOrganizer(actor: Actor): void {
  if (actor.kind !== 'organizer') throw new DomainError('forbidden', 'Only the organizer can do this');
}

/** Midnight at the festival (its offset is in every concert's time) of the first day, and the last concert's end. */
function edges(ctx: ReduceCtx): { first: number; last: number } {
  const starts = ctx.content.concerts.map((c) => c.start).sort();
  const offset = starts[0]!.slice(19);
  return {
    first: Date.parse(`${ctx.content.days[0]}T00:00:00${offset}`),
    last: Math.max(...ctx.content.concerts.map((c) => Date.parse(c.end))),
  };
}

/** The part of the road a festival time falls in. */
export function partAt(ctx: ReduceCtx, atMs: number): JourneyPhase {
  const { first, last } = edges(ctx);
  return atMs < first ? 'before' : atMs < last ? 'live' : 'after';
}

export function phaseOf(ctx: Ctx): { phase: JourneyPhase; daysToGo: number } {
  const phase = partAt(ctx, ctx.festivalNowMs);
  return { phase, daysToGo: phase === 'before' ? Math.ceil((edges(ctx).first - ctx.festivalNowMs) / DAY) : 0 };
}

const artistOf = (ctx: Ctx, id: string) => ctx.content.artists.find((a) => a.id === id);

function blindResults(state: State, ctx: Ctx, fanId: string, cameFor: string[]): BlindResult[] {
  const concerts = org.concerts(state, ctx);
  return (state.journey.blind[fanId] ?? []).flatMap(({ artistId, liked }) => {
    const artist = artistOf(ctx, artistId);
    if (!artist) return [];
    const set = concerts.find((c) => c.artistId === artistId);
    return [
      {
        artistId,
        name: artist.name,
        genres: artist.genres,
        liked,
        concertId: set?.id ?? null,
        start: set?.start ?? null,
        stageName: set ? (ctx.content.stages.find((s) => s.id === set.stageId)?.name ?? null) : null,
      },
    ];
  });
}

/** Up to three songs: first one close to the fan's taste, then ones outside it. Never an artist they already follow. */
function nextBlind(state: State, ctx: Ctx, fanId: string, profile: fan.FanProfile): string | null {
  const rated = new Set((state.journey.blind[fanId] ?? []).map((r) => r.artistId));
  if (rated.size >= JOURNEY_RULES.blindTarget) return null;
  const open = ctx.content.artists.filter((a) => !rated.has(a.id) && !profile.favoriteIds.includes(a.id));
  const overlap = (genres: string[]) => genres.filter((g) => profile.genres.includes(g)).length;
  // The bridge first: one genre they know and one they do not. Then the furthest from their taste.
  const bridge = open.find((a) => overlap(a.genres) > 0 && overlap(a.genres) < a.genres.length);
  const outside = open.filter((a) => overlap(a.genres) === 0);
  const far = outside[(fanId.length + rated.size * 3) % Math.max(1, outside.length)];
  return (rated.size === 0 ? (bridge ?? far) : (far ?? bridge))?.id ?? open[0]?.id ?? null;
}

function foundArtists(state: State, ctx: Ctx, fanId: string, profile: fan.FanProfile): FoundArtist[] {
  const found = new Map<string, FoundArtist>();
  const add = (artistId: string, how: FoundArtist['how']) => {
    const artist = artistOf(ctx, artistId);
    if (artist && !profile.favoriteIds.includes(artistId)) found.set(artistId, { artistId, name: artist.name, genres: artist.genres, how });
  };
  for (const r of state.journey.blind[fanId] ?? []) if (r.liked) add(r.artistId, 'heard');
  // Only an artist's own station proves the fan was there; "Listen" is a listen.
  for (const c of checkin.completionsOf(state, fanId)) {
    const quest = ctx.content.quests.find((q) => q.id === c.questId);
    if (quest?.artistId) add(quest.artistId, c.stationId ? 'seen' : (found.get(quest.artistId)?.how ?? 'heard'));
  }
  return [...found.values()].sort((a, b) => Number(b.how === 'seen') - Number(a.how === 'seen'));
}

export function taste(state: State, ctx: Ctx, fanId: string, profile: fan.FanProfile) {
  const artists = foundArtists(state, ctx, fanId, profile);
  const foundGenres = [...new Set(artists.flatMap((a) => a.genres))].filter((g) => !profile.genres.includes(g));
  return { cameFor: profile.genres, foundGenres, foundArtists: artists };
}

function crewView(state: State, fanId: string): CrewView | null {
  const crew = state.journey.crews.find((c) => c.fanIds.includes(fanId));
  if (!crew) return null;
  const members = crew.fanIds.map((id) => {
    const p = fan.profile(state, id);
    return { nickname: p?.nickname ?? '?', me: id === fanId, zoneId: p?.zoneId ?? null, points: checkin.points(state, id), simulated: state.journey.simulated.includes(id) };
  });
  return { crewId: crew.crewId, name: crew.name, code: crew.code, members, points: members.reduce((sum, m) => sum + m.points, 0) };
}

const pairOf = (state: State, fanId: string) => state.journey.pairs.find((p) => p.a.fanId === fanId || p.b.fanId === fanId);

function mateView(state: State, fanId: string): MateView {
  const none: MateView = {
    status: fanId in state.journey.looking ? 'looking' : 'idle',
    pairId: null, nickname: null, shared: [], zoneId: null, icebreaker: null, myCode: null, demoCode: null, simulated: false, iKeep: false, bothKeep: false,
  };
  const pair = pairOf(state, fanId);
  if (!pair) return none;
  const iAmA = pair.a.fanId === fanId;
  const simulated = pair.b.fanId === null;
  return {
    status: pair.met ? 'met' : 'paired',
    pairId: pair.pairId,
    nickname: iAmA ? pair.b.nickname : (fan.profile(state, pair.a.fanId)?.nickname ?? '?'),
    shared: pair.shared,
    zoneId: pair.zoneId,
    icebreaker: pair.icebreaker,
    myCode: iAmA ? pair.a.code : pair.b.code,
    demoCode: simulated ? pair.b.code : null,
    simulated,
    iKeep: pair.kept.includes(fanId),
    bothKeep: pair.kept.includes(fanId) && (simulated || pair.kept.length === 2),
  };
}

/** The moment now on (or about to start), else null. */
function momentView(state: State, ctx: Ctx, fanId: string | null): MomentView | null {
  const moment = state.journey.moments.at(-1);
  // It stays a few seconds after the end, so the last screen can say how many lit up.
  if (!moment || ctx.nowMs > Date.parse(moment.endsAt) + 10_000 || phaseOf(ctx).phase !== 'live') return null;
  const { fanIds, ...facts } = moment;
  return {
    ...facts,
    joined: fanIds.length,
    fans: fan.ids(state).length,
    simulated: fanIds.filter((id) => state.journey.simulated.includes(id)).length,
    me: fanId !== null && fanIds.includes(fanId),
  };
}

function wordCounts(state: State): WordCount[] {
  const all = Object.values(state.journey.moods).flat();
  return MOOD_WORDS.map((word) => ({ word, fans: all.filter((w) => w === word).length }))
    .filter((w) => w.fans > 0)
    .sort((a, b) => b.fans - a.fans);
}

function chapterOptions(state: State, ctx: Ctx, fanId: string, cameFor: string[], foundGenres: string[]): ChapterOption[] {
  const options = (ctx.content.chapters ?? []).map((c) => ({
    ...c,
    cameFor: c.genres.filter((g) => cameFor.includes(g)),
    foundHere: c.genres.filter((g) => foundGenres.includes(g)),
    picked: state.journey.chapter[fanId] === c.id,
  }));
  // What they found here weighs more than what they already knew: the road goes forward.
  const score = (c: ChapterOption) => c.foundHere.length * 2 + c.cameFor.length;
  return options.sort((a, b) => score(b) - score(a));
}

/** The events that complete an in-app step of the journey, once; none when it is already done. */
function complete(state: State, ctx: Ctx, fanId: string, questId: string): NewEvent[] {
  return checkin.completed(state, fanId).has(questId) ? [] : checkin.award(state, ctx, fanId, questId, 'self');
}
const pointsIn = (events: NewEvent[]) => events.reduce((sum, e) => sum + ((e.payload as { pointsAwarded?: number }).pointsAwarded ?? 0), 0);
const step = (events: NewEvent[], awards: NewEvent[]): { events: NewEvent[]; result: JourneyStep } => ({ events: [...events, ...awards], result: { pointsAwarded: pointsIn(awards) } });

// ─── Queries ─────────────────────────────────────────────────────────────────

const mine: Query<void, JourneyView> = (state, ctx, actor) => {
  const { fanId, profile } = fanOf(state, actor);
  const t = taste(state, ctx, fanId, profile);
  const now = ctx.festivalNowMs;
  const daily = ctx.content.quests.find((q) => q.id.startsWith('q-day-') && q.window && Date.parse(q.window.start) <= now && now < Date.parse(q.window.end));
  return {
    ...phaseOf(ctx),
    festivalTime: iso(now),
    festivalName: ctx.content.name,
    taste: t,
    blind: {
      questId: 'q-blind',
      target: JOURNEY_RULES.blindTarget,
      points: ctx.content.quests.find((q) => q.id === 'q-blind')?.points ?? 0,
      nextArtistId: nextBlind(state, ctx, fanId, profile),
      results: blindResults(state, ctx, fanId, profile.genres),
    },
    dailyQuestId: daily?.id ?? null,
    crew: crewView(state, fanId),
    mate: mateView(state, fanId),
    moment: momentView(state, ctx, fanId),
    mood: { mine: state.journey.moods[fanId] ?? [], everyone: wordCounts(state) },
    chapters: chapterOptions(state, ctx, fanId, t.cameFor, t.foundGenres),
  };
};

const big: Query<void, PublicMoment> = (state, ctx) => ({ phase: phaseOf(ctx).phase, moment: momentView(state, ctx, null), words: wordCounts(state), simulatedFans: state.journey.simulated.length });

const countBy = (values: string[]): { key: string; fans: number }[] => {
  const counts = new Map<string, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts].map(([key, fans]) => ({ key, fans })).sort((a, b) => b.fans - a.fans || a.key.localeCompare(b.key));
};

const overview: Query<void, OrgJourney> = (state, ctx, actor) => {
  requireOrganizer(actor);
  const j = state.journey;
  const ids = fan.ids(state);
  const profiles = ids.map((id) => ({ id, p: fan.profile(state, id)! }));
  const ratings = Object.values(j.blind).flat();
  const tastes = profiles.map(({ id, p }) => taste(state, ctx, id, p));
  return {
    ...phaseOf(ctx),
    festivalTime: iso(ctx.festivalNowMs),
    fans: { total: ids.length, simulated: j.simulated.length },
    before: {
      tastes: countBy(profiles.flatMap(({ p }) => p.genres)).map(({ key, fans }) => ({ genre: key, fans })),
      artists: ctx.content.artists
        .map((a) => {
          const sets = new Set(ctx.content.concerts.filter((c) => c.artistId === a.id).map((c) => c.id));
          const heard = ratings.filter((r) => r.artistId === a.id);
          return { artistId: a.id, name: a.name, heard: heard.length, liked: heard.filter((r) => r.liked).length, scheduled: profiles.filter(({ p }) => p.scheduleSetIds.some((s) => sets.has(s))).length };
        })
        .sort((a, b) => b.liked - a.liked || b.scheduled - a.scheduled),
      crews: j.crews.length,
      crewMembers: j.crews.reduce((sum, c) => sum + c.fanIds.length, 0),
      storeVisits: ids.filter((id) => checkin.completed(state, id).has('q-volta-store')).length,
    },
    live: {
      checkins: ids.reduce((sum, id) => sum + checkin.completionsOf(state, id).filter((c) => c.stationId).length, 0),
      pairs: j.pairs.length,
      met: j.pairs.filter((p) => p.met).length,
      moments: j.moments.map((m) => ({ momentId: m.momentId, title: m.title, joined: m.fanIds.length })),
      current: momentView(state, ctx, null),
    },
    after: {
      discoverers: tastes.filter((t) => t.foundGenres.length > 0).length,
      foundGenres: countBy(tastes.flatMap((t) => t.foundGenres)).map(({ key, fans }) => ({ genre: key, fans })),
      words: wordCounts(state),
      kept: j.pairs.filter((p) => p.kept.length === 2 || (p.b.fanId === null && p.kept.length === 1)).length,
      chapters: (ctx.content.chapters ?? []).map((c) => ({ chapterId: c.id, name: c.name, fans: Object.values(j.chapter).filter((id) => id === c.id).length })),
    },
    feed: j.feed,
  };
};

export const queries = { mine, big, overview } satisfies Record<string, Query<any, any>>;

// ─── Commands ────────────────────────────────────────────────────────────────

/** A short code out of a random id: no look-alike characters. */
function codeFrom(id: string, length: number, alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ'): string {
  let hash = 2166136261;
  let code = '';
  for (let i = 0; i < length; i++) {
    for (const ch of `${id}#${i}`) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619) >>> 0;
    code += alphabet[hash % alphabet.length];
  }
  return code;
}

const rateBlind: Command<{ artistId: string; liked: boolean }, JourneyStep> = (state, ctx, actor, { artistId, liked }) => {
  const { fanId } = fanOf(state, actor);
  if (!artistOf(ctx, artistId)) throw new DomainError('not_found', `No artist ${artistId}`);
  const rated = state.journey.blind[fanId] ?? [];
  if (rated.some((r) => r.artistId === artistId)) throw new DomainError('already_done', 'You already heard this one');
  const done = rated.length + 1 >= JOURNEY_RULES.blindTarget;
  // Hearing an artist here is the same listen as their own "Listen to a new artist" quest.
  const listen = ctx.content.quests.find((q) => q.phase === 'pre' && q.type === 'music_discover' && q.artistId === artistId);
  const awards = [...(listen ? complete(state, ctx, fanId, listen.id) : []), ...(done ? complete(state, ctx, fanId, 'q-blind') : [])];
  return step([newEvent('blind_rated', actor, { fanId, artistId, liked })], awards);
};

const createCrew: Command<{ name: string }, JourneyStep> = (state, ctx, actor, { name }) => {
  const { fanId } = fanOf(state, actor);
  if (crewView(state, fanId)) throw new DomainError('already_done', 'You already have a crew');
  const crewId = ctx.newId();
  return step([newEvent('crew_created', actor, { crewId, code: codeFrom(crewId, 4), name: name.trim(), fanId })], []);
};

const joinCrew: Command<{ code: string }, JourneyStep> = (state, ctx, actor, { code }) => {
  const { fanId } = fanOf(state, actor);
  if (crewView(state, fanId)) throw new DomainError('already_done', 'You already have a crew');
  const crew = state.journey.crews.find((c) => c.code === code.trim().toUpperCase());
  if (!crew) throw new DomainError('not_found', 'No crew has this code');
  if (crew.fanIds.length >= JOURNEY_RULES.crewMax) throw new DomainError('no_places', 'This crew is full');
  // The second person completes the quest for everyone in the crew.
  const awards = [...crew.fanIds, fanId].flatMap((id) => complete(state, ctx, id, 'q-crew'));
  return { events: [newEvent('crew_joined', actor, { crewId: crew.crewId, fanId }), ...awards], result: { pointsAwarded: pointsIn(awards.filter((e) => e.actor.id === fanId)) } };
};

const SIMULATED_MATES = ['Vlad', 'Ilinca', 'Teo', 'Daria'];

/** Where two fans meet: the calmest place that is not a stage or the entrance. */
function meetingZone(state: State, ctx: Ctx): string {
  const density = org.densityByZone(state, ctx);
  const stages = new Set(ctx.content.stages.map((s) => s.zoneId));
  const open = ctx.content.zones.filter((z) => !stages.has(z.id) && z.name !== 'Entrance');
  return [...open].sort((a, b) => (density[a.id] ?? 0) - (density[b.id] ?? 0))[0]!.id;
}

function icebreakerFor(ctx: Ctx, a: fan.FanProfile, b: fan.FanProfile | null, shared: string[]): string {
  const artistId = a.favoriteIds.find((id) => !b || b.favoriteIds.includes(id));
  if (artistId) return `Which ${artistOf(ctx, artistId)?.name} song would you play to someone who never heard them?`;
  if (shared[0]) return `What was the first ${shared[0]} song you could not stop playing?`;
  return 'Who would you drag to the front row right now?';
}

function pair(state: State, ctx: Ctx, aId: string, bId: string | null): NewEvent {
  const a = fan.profile(state, aId)!;
  const b = bId ? fan.profile(state, bId) : null;
  const shared = b ? a.genres.filter((g) => b.genres.includes(g)) : a.genres.slice(0, 2);
  const pairId = ctx.newId();
  const digits = '23456789';
  return newEvent('mates_paired', { kind: 'system' }, {
    pairId,
    a: { fanId: aId, code: codeFrom(`${pairId}a`, 3, digits) },
    b: { fanId: bId, nickname: b?.nickname ?? SIMULATED_MATES[state.journey.pairs.length % SIMULATED_MATES.length]!, code: codeFrom(`${pairId}b`, 3, digits) },
    shared,
    zoneId: meetingZone(state, ctx),
    icebreaker: icebreakerFor(ctx, a, b, shared),
  });
}

/** Opting in is the consent: until both asked, nobody sees anybody. */
const wantMate: Command<void, JourneyStep> = (state, ctx, actor) => {
  const { fanId, profile } = fanOf(state, actor);
  if (pairOf(state, fanId) || fanId in state.journey.looking) return step([], []);
  const crewIds = new Set(state.journey.crews.find((c) => c.fanIds.includes(fanId))?.fanIds ?? []);
  const overlap = (id: string) => fan.profile(state, id)!.genres.filter((g) => profile.genres.includes(g)).length;
  // Somebody new: never a person from the same crew.
  const other = Object.keys(state.journey.looking).filter((id) => !crewIds.has(id)).sort((x, y) => overlap(y) - overlap(x))[0];
  const wanted = newEvent('mate_wanted', actor, { fanId });
  return step(other ? [wanted, pair(state, ctx, fanId, other)] : [wanted], []);
};

const meetMate: Command<{ code: string }, JourneyStep> = (state, ctx, actor, { code }) => {
  const { fanId } = fanOf(state, actor);
  const found = pairOf(state, fanId);
  if (!found) throw new DomainError('not_found', 'Look for someone first');
  if (found.met) throw new DomainError('already_done', 'You already met');
  const theirs = found.a.fanId === fanId ? found.b.code : found.a.code;
  if (code.trim() !== theirs) throw new DomainError('invalid_token', 'That is not their code');
  const ids = [found.a.fanId, found.b.fanId].filter((id): id is string => id !== null);
  const awards = ids.flatMap((id) => complete(state, ctx, id, 'q-mate'));
  return { events: [newEvent('mates_met', actor, { pairId: found.pairId }), ...awards], result: { pointsAwarded: pointsIn(awards.filter((e) => e.actor.id === fanId)) } };
};

const keepMate: Command<void, JourneyStep> = (state, _ctx, actor) => {
  const { fanId } = fanOf(state, actor);
  const found = pairOf(state, fanId);
  if (!found?.met) throw new DomainError('not_found', 'You have not met anyone yet');
  return step([newEvent('mate_kept', actor, { pairId: found.pairId, fanId })], []);
};

const shareMood: Command<{ words: MoodWord[] }, JourneyStep> = (state, ctx, actor, { words }) => {
  const { fanId } = fanOf(state, actor);
  return step([newEvent('mood_shared', actor, { fanId, words: [...new Set(words)] })], complete(state, ctx, fanId, 'q-after-mood'));
};

const pickChapter: Command<{ chapterId: string }, JourneyStep> = (state, ctx, actor, { chapterId }) => {
  const { fanId } = fanOf(state, actor);
  if (!ctx.content.chapters?.some((c) => c.id === chapterId)) throw new DomainError('not_found', `No chapter ${chapterId}`);
  return step([newEvent('chapter_picked', actor, { fanId, chapterId })], complete(state, ctx, fanId, 'q-after-next'));
};

const launchMoment: Command<{ title: string }, MomentView> = (state, ctx, actor, { title }) => {
  requireOrganizer(actor);
  const current = state.journey.moments.at(-1);
  if (current && ctx.nowMs < Date.parse(current.endsAt)) throw new DomainError('already_done', 'A moment is already running');
  const momentId = ctx.newId();
  const startsAt = iso(ctx.nowMs + JOURNEY_RULES.momentLeadMs);
  const endsAt = iso(ctx.nowMs + JOURNEY_RULES.momentLeadMs + JOURNEY_RULES.momentMs);
  // Two thirds of the simulated crowd joins; real fans join with their own tap.
  const crowd = state.journey.simulated.filter((_, i) => i % 3 !== 2);
  const events = [newEvent('moment_launched', actor, { momentId, title: title.trim(), startsAt, endsAt })];
  if (crowd.length > 0) events.push(newEvent('moment_joined', { kind: 'system' }, { momentId, fanIds: crowd }));
  return { events, result: { momentId, title: title.trim(), startsAt, endsAt, joined: crowd.length, fans: fan.ids(state).length, simulated: crowd.length, me: false } };
};

const joinMoment: Command<void, JourneyStep> = (state, ctx, actor) => {
  const { fanId } = fanOf(state, actor);
  const moment = state.journey.moments.at(-1);
  if (!moment || ctx.nowMs > Date.parse(moment.endsAt)) throw new DomainError('not_found', 'The moment has passed');
  if (moment.fanIds.includes(fanId)) return step([], []);
  return step([newEvent('moment_joined', actor, { momentId: moment.momentId, fanIds: [fanId] })], complete(state, ctx, fanId, 'q-moment'));
};

/**
 * Demo only: simulated fans live every part of the road up to now, each part once. They are marked,
 * and every total says how many there are.
 */
const simulateCrowd: Command<void, { added: number; simulated: number }> = (state, ctx, actor) => {
  requireOrganizer(actor);
  const now = PARTS.indexOf(phaseOf(ctx).phase);
  const parts = PARTS.filter((part, i) => i <= now && !state.journey.crowdParts.includes(part));
  const before = state.journey.simulated.length;
  const crowd = crowdEvents(ctx.content, { ...edges(ctx), nowMs: ctx.festivalNowMs });
  const simulated = parts.length > 0 ? crowd.fanIds.length : before;
  return { events: parts.flatMap((part) => crowd.parts[part]), result: { added: simulated - before, simulated } };
};

export const commands = { rateBlind, createCrew, joinCrew, wantMate, meetMate, keepMate, shareMood, pickChapter, launchMoment, joinMoment, simulateCrowd } satisfies Record<string, Command<any, any>>;

/**
 * In a festival with a demo crowd, a fan who waits too long meets a simulated mate, so one person can
 * show the whole quest. At a real festival nobody is ever sent to meet someone who does not exist.
 */
export const tick: Command<void, void> = (state, ctx) => {
  if (state.journey.simulated.length === 0) return { events: [] };
  const waiting = Object.entries(state.journey.looking).find(([, since]) => ctx.nowMs - since > JOURNEY_RULES.mateWaitMs);
  return { events: waiting ? [pair(state, ctx, waiting[0], null)] : [] };
};

// ─── Selectors ───────────────────────────────────────────────────────────────

/** The demo crowd's fan ids: they never take a real fan's place or invitation. */
export const simulatedIds = (state: State): ReadonlySet<string> => new Set(state.journey.simulated);

/** A genre as a person would write it. */
export const genreWords = (genre: string): string => ({ hiphop: 'hip-hop', 'drum-and-bass': 'drum & bass' })[genre] ?? genre.replaceAll('-', ' ');

/** The nickname of the person this fan met, or null. */
export function pairedWith(state: State, fanId: string): string | null {
  const view = mateView(state, fanId);
  return view.status === 'met' ? view.nickname : null;
}
