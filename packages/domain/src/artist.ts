// The artist panel (§10.1–10.2, F15): an artist's new fans and discovery funnel, from recorded
// events only. "Recommended" is a quest of the artist shown on Now (recorded here as
// `quests_shown`, once per fan and quest), a notification about one, or a yes to the artist's song
// heard without a name.
import type { Actor, ArtistStats, CopilotIntent, NowResponse, StoredEvent } from '@sidequest/contracts';
import * as fan from './fan';
import { DomainError, newEvent, payloadOf, type Command, type Query, type ReduceCtx } from './kernel';
import * as org from './org';

/** How a fan was first recommended an artist. */
type Recommendation = { questId: string; zoneId: string | null; pickedBefore: boolean };

/** Per artist id, fan ids (each list holds a fan once). */
type FansByArtist = Record<string, string[]>;

export type ArtistState = {
  /** Fan ids per quest id that Now already showed (the dedup for `quests_shown`). */
  shownOnNow: Record<string, string[]>;
  /** The fan's latest zone, for "where they came from". */
  zoneOf: Record<string, string | null>;
  /** Fans who picked the artist at onboarding or put one of its sets in their schedule. */
  picked: FansByArtist;
  /** Per artist, per fan: the first recommendation. */
  recommended: Record<string, Record<string, Recommendation>>;
  seen: FansByArtist;
  started: FansByArtist;
  /** Recommended fans who then checked in at one of the artist's sets. */
  checkedIn: FansByArtist;
};

export const initial: ArtistState = { shownOnNow: {}, zoneOf: {}, picked: {}, recommended: {}, seen: {}, started: {}, checkedIn: {} };

const add = (map: Record<string, string[]>, key: string, fanId: string) =>
  map[key]?.includes(fanId) ? map : { ...map, [key]: [...(map[key] ?? []), fanId] };

/** The artist a quest belongs to, or null. */
const artistOfQuest = (ctx: ReduceCtx, questId: string) => ctx.content.quests.find((q) => q.id === questId)?.artistId ?? null;

/** A quest bound to one of the artist's sets: it has a window, and a check-in outside it is refused. */
const isSetQuest = (ctx: ReduceCtx, questId: string) => {
  const quest = ctx.content.quests.find((q) => q.id === questId);
  return Boolean(quest?.artistId && quest.window && quest.stationId);
};

function recommend(state: ArtistState, artistId: string | null, fanId: string, questId: string, seen: boolean, zoneId = state.zoneOf[fanId] ?? null): ArtistState {
  if (!artistId) return state;
  const byFan = state.recommended[artistId] ?? {};
  const next = byFan[fanId]
    ? state
    : {
        ...state,
        recommended: {
          ...state.recommended,
          [artistId]: {
            ...byFan,
            [fanId]: { questId, zoneId, pickedBefore: state.picked[artistId]?.includes(fanId) ?? false },
          },
        },
      };
  return seen ? { ...next, seen: add(next.seen, artistId, fanId) } : next;
}

/** Applies `change` only when the fan was already recommended the quest's artist. */
function afterRecommendation(state: ArtistState, ctx: ReduceCtx, fanId: string, questId: string, key: 'seen' | 'started' | 'checkedIn'): ArtistState {
  const artistId = artistOfQuest(ctx, questId);
  if (!artistId || !state.recommended[artistId]?.[fanId]) return state;
  return { ...state, [key]: add(state[key], artistId, fanId) };
}

export function reduce(state: ArtistState, event: StoredEvent, ctx: ReduceCtx): ArtistState {
  const zone = payloadOf(event, 'fan_zone_set');
  if (zone) return { ...state, zoneOf: { ...state.zoneOf, [zone.fanId]: zone.zoneId } };

  const tastes = payloadOf(event, 'fan_tastes_set');
  if (tastes) return { ...state, picked: tastes.artistIds.reduce((m, artistId) => add(m, artistId, tastes.fanId), state.picked) };
  const schedule = payloadOf(event, 'schedule_set');
  if (schedule) {
    const artists = ctx.content.concerts.filter((c) => schedule.concertIds.includes(c.id)).map((c) => c.artistId);
    return { ...state, picked: artists.reduce((m, artistId) => add(m, artistId, schedule.fanId), state.picked) };
  }

  const shown = payloadOf(event, 'quests_shown');
  if (shown) {
    return shown.questIds.reduce(
      (s, questId) => recommend({ ...s, shownOnNow: add(s.shownOnNow, questId, shown.fanId) }, artistOfQuest(ctx, questId), shown.fanId, questId, true),
      state,
    );
  }
  const wave = payloadOf(event, 'notification_wave_sent');
  if (wave) return wave.fanIds.reduce((s, fanId) => recommend(s, artistOfQuest(ctx, wave.questId), fanId, wave.questId, false), state);
  const blind = payloadOf(event, 'blind_rated');
  // Heard at home, so no zone.
  if (blind) return blind.liked ? recommend(state, blind.artistId, blind.fanId, 'q-blind', true, null) : state;
  const opened = payloadOf(event, 'notification_opened');
  if (opened) return afterRecommendation(state, ctx, opened.fanId, opened.questId, 'seen');
  const started = payloadOf(event, 'quest_started');
  if (started) return afterRecommendation(state, ctx, started.fanId, started.questId, 'started');
  const checkin = payloadOf(event, 'checkin_recorded');
  if (checkin && isSetQuest(ctx, checkin.questId)) return afterRecommendation(state, ctx, checkin.fanId, checkin.questId, 'checkedIn');
  return state;
}

/** §10.1, as the panel shows it. */
export const NEW_FAN_DEFINITION = [
  'A new fan of artist X is a user who:',
  'did not pick X at onboarding and did not mark X in the schedule before the recommendation;',
  'received a recommendation with X (a Discover quest, a "your kind of music" reason, or a yes to X\'s song without the name);',
  "checked in at X's set, within the set window.",
];

/** The organizer sees every artist; an artist only itself. */
export function requireArtistReader(actor: Actor, artistId: string): void {
  if (actor.kind === 'organizer') return;
  if (actor.kind === 'artist' && actor.id === artistId) return;
  throw new DomainError('forbidden', 'This panel belongs to another artist');
}

/** GET /api/artists/{id}/stats. */
const stats: Query<{ artistId: string }, ArtistStats> = (state, ctx, actor, { artistId }) => {
  const artist = ctx.content.artists.find((a) => a.id === artistId);
  if (!artist) throw new DomainError('not_found', `No artist ${artistId}`);
  requireArtistReader(actor, artistId);

  const a = state.artist;
  const recommended = a.recommended[artistId] ?? {};
  const checkedIn = a.checkedIn[artistId] ?? [];
  const newFans = checkedIn.filter((fanId) => !recommended[fanId]!.pickedBefore);

  const bySource = new Map<string, { zoneId: string | null; questId: string; newFans: number }>();
  for (const fanId of newFans) {
    const { zoneId, questId } = recommended[fanId]!;
    const key = `${zoneId ?? ''}|${questId}`;
    const row = bySource.get(key) ?? { zoneId, questId, newFans: 0 };
    bySource.set(key, { ...row, newFans: row.newFans + 1 });
  }
  const titleOf = (questId: string) => ctx.content.quests.find((q) => q.id === questId)?.title ?? questId;
  const stageName = (stageId: string) => ctx.content.stages.find((s) => s.id === stageId)?.name ?? stageId;

  return {
    artistId,
    artistName: artist.name,
    sets: org
      .concerts(state, ctx)
      .filter((c) => c.artistId === artistId)
      .map((c) => ({ concertId: c.id, stageName: stageName(c.stageId), start: c.start, end: c.end })),
    funnel: {
      recommended: Object.keys(recommended).length,
      seen: a.seen[artistId]?.length ?? 0,
      started: a.started[artistId]?.length ?? 0,
      checkedIn: checkedIn.length,
      newFans: newFans.length,
    },
    sources: [...bySource.values()]
      .sort((x, y) => y.newFans - x.newFans)
      .map((row) => ({ ...row, title: titleOf(row.questId) })),
    definition: NEW_FAN_DEFINITION,
    source: 'events',
  };
};

/**
 * GET /api/now, recording what it recommends: the fan's Now, plus one `quests_shown` for the
 * artist quests on it that this fan was not shown before. Other quests are not recorded, so the
 * brand funnel keeps counting what it counted.
 */
const now: Command<{ intent?: CopilotIntent } | void, NowResponse> = async (state, ctx, actor, input) => {
  const response = (await fan.queries.now(state, ctx, actor, input)) as NowResponse;
  const fanId = actor.id!;
  const questIds = response.items
    .map((item) => item.questId)
    .filter((questId) => artistOfQuest(ctx, questId) && !state.artist.shownOnNow[questId]?.includes(fanId));
  const events = questIds.length > 0 ? [newEvent('quests_shown', actor, { fanId, questIds, surface: 'now' })] : [];
  return { events, result: response };
};

export const queries = { stats } satisfies Record<string, Query<any, any>>;
export const commands = { now } satisfies Record<string, Command<any, any>>;
