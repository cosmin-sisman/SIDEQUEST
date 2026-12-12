/**
 * "Your night" (F14, spec §9): the facts of one fan's night, read only from their own events through
 * the other slices' selectors. It keeps no state. The titles here are a template; the API may
 * rewrite them with a model that only gets these facts.
 */
import type { NightRecap, StoredEvent } from '@sidequest/contracts';
import * as checkin from './checkin';
import * as fan from './fan';
import { DomainError, type Command, type Query, type ReduceCtx } from './kernel';
import * as org from './org';

export type RecapState = Record<string, never>;

export const initial: RecapState = {};

export function reduce(state: RecapState, _event: StoredEvent, _ctx: ReduceCtx): RecapState {
  return state;
}

type Facts = Omit<NightRecap, 'titles' | 'aiAssisted'>;

/** The template titles: short, and only from the facts. */
export function templateTitles(f: Facts): NightRecap['titles'] {
  return {
    opening: `Your ${f.day} at ${f.festivalName}`,
    quests: `${f.questsDone} ${f.questsDone === 1 ? 'quest' : 'quests'}, ${f.points} points`,
    closing: f.discovered ? `You found ${f.discovered.name}. The road goes on` : 'The road goes on',
  };
}

/** GET /api/me/recap: the signed-in fan's night. */
const mine: Query<void, NightRecap> = (state, ctx, actor) => {
  const fanId = actor.kind === 'fan' ? actor.id : undefined;
  const profile = fanId ? fan.profile(state, fanId) : null;
  if (!fanId || !profile) throw new DomainError('unauthorized', 'Join first.');

  const { content } = ctx;
  const completions = checkin.completionsOf(state, fanId);
  const concerts = org.concerts(state, ctx);
  const festMs = (atMs: number) => org.festivalNowMs(state, atMs);

  // A check-in on an artist's quest counts as seeing that artist's set: the set playing then, else their first.
  const artists: NightRecap['artists'] = [];
  for (const c of completions) {
    const artistId = content.quests.find((q) => q.id === c.questId)?.artistId;
    const artist = artistId ? content.artists.find((a) => a.id === artistId) : undefined;
    if (!artist || artists.some((a) => a.artistId === artist.id)) continue;
    const at = festMs(c.atMs);
    const sets = concerts.filter((s) => s.artistId === artist.id);
    const set = sets.find((s) => Date.parse(s.start) <= at && at < Date.parse(s.end)) ?? sets[0];
    if (!set) continue;
    const stageName = content.stages.find((s) => s.id === set.stageId)?.name ?? set.stageId;
    artists.push({ artistId: artist.id, name: artist.name, stageName, start: set.start });
  }

  const scheduled = new Set(concerts.filter((s) => profile.scheduleSetIds.includes(s.id)).map((s) => s.artistId));
  // A yes to the song without the name came before the schedule, so that artist is a find too.
  const heardBlind = new Set((state.journey.blind[fanId] ?? []).filter((r) => r.liked).map((r) => r.artistId));
  const found = artists.find((a) => !profile.favoriteIds.includes(a.artistId) && (heardBlind.has(a.artistId) || !scheduled.has(a.artistId)));
  const discovered = found
    ? { artistId: found.artistId, name: found.name, genres: content.artists.find((a) => a.id === found.artistId)?.genres ?? [] }
    : null;

  const brands: NightRecap['brands'] = [];
  for (const c of completions) {
    const station = c.stationId ? content.stations.find((s) => s.id === c.stationId) : undefined;
    const brand = station?.brandId ? content.brands.find((b) => b.id === station.brandId) : undefined;
    if (station && brand && !brands.some((b) => b.brandId === brand.id)) {
      brands.push({ brandId: brand.id, name: brand.name, stationName: station.name });
    }
  }

  const rewards = checkin.claimsOf(state, fanId).flatMap((claim) => {
    const reward = content.rewards.find((r) => r.id === claim.rewardId);
    return reward ? [{ rewardId: reward.id, name: reward.name }] : [];
  });

  const dayMs = completions[0] ? festMs(completions[0].atMs) : ctx.festivalNowMs;
  const facts: Facts = {
    nickname: profile.nickname,
    festivalName: content.name,
    // The demo clock jumps, so a check-in can read as a day with no festival: then it was the weekend.
    day: content.days.includes(new Intl.DateTimeFormat('en-CA', { timeZone: content.timezone }).format(dayMs))
      ? new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: content.timezone }).format(dayMs)
      : 'weekend',
    artists,
    discovered,
    questsDone: checkin.completed(state, fanId).size,
    points: checkin.points(state, fanId),
    rewards,
    brands,
  };
  return { ...facts, titles: templateTitles(facts), aiAssisted: false };
};

export const queries = { mine } satisfies Record<string, Query<any, any>>;

export const commands = {} satisfies Record<string, Command<any, any>>;
