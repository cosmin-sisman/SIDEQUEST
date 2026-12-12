/**
 * Recaps made from fans' moments (#75): an artist's ("Your fans' night") and the festival's
 * ("<festival>, by its fans"). Built only from moments a moderator approved and the fan consented,
 * at upload, to share with that audience. It keeps no state. The order and captions here are a
 * template (time order); the API may let a model choose and order them, never add to them.
 */
import type { Actor, FanMoment, FanRecap, StoredEvent } from '@sidequest/contracts';
import { requireArtistReader } from './artist';
import { DomainError, type Command, type Ctx, type Query, type ReduceCtx } from './kernel';
import type { State } from './state';
import * as ugc from './ugc-local';

export type FanRecapState = Record<string, never>;

export const initial: FanRecapState = {};

export function reduce(state: FanRecapState, _event: StoredEvent, _ctx: ReduceCtx): FanRecapState {
  return state;
}

/** A story stays short: at most this many moments. */
export const MAX_MOMENTS = 8;
export const TAGLINE = "Let's share the hype together.";

/** Up to `max` moments spread evenly over the night, in time order. */
export function pick<T>(sorted: T[], max = MAX_MOMENTS): T[] {
  if (sorted.length <= max) return sorted;
  const step = (sorted.length - 1) / (max - 1);
  return Array.from({ length: max }, (_, i) => sorted[Math.round(i * step)]!);
}

/** The template caption: what, where, when. "Clip from Forest Stage, 21:42". */
export function templateCaption(ctx: Ctx, m: FanMoment): string {
  const { content } = ctx;
  const place = m.stageZoneId
    ? (content.stages.find((s) => s.zoneId === m.stageZoneId)?.name ?? content.zones.find((z) => z.id === m.stageZoneId)?.name)
    : undefined;
  const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: content.timezone }).format(
    Date.parse(m.festivalTime),
  );
  return `${m.kind === 'clip' ? 'Clip' : 'Photo'}${place ? ` from ${place}` : ''}, ${time}`;
}

function recap(ctx: Ctx, base: Pick<FanRecap, 'audience' | 'artistId' | 'title'>, all: FanMoment[]): FanRecap {
  const sorted = [...all].sort((a, b) => Date.parse(a.festivalTime) - Date.parse(b.festivalTime));
  return {
    ...base,
    tagline: TAGLINE,
    moments: pick(sorted).map((m) => ({ ...m, caption: templateCaption(ctx, m) })),
    shared: all.length,
    aiEdited: false,
    titleCard: null,
  };
}

/** GET /api/artists/{id}/fan-recap: the artist's fans' night, from moments shared with the artist. */
const artistFanRecap: Query<{ artistId: string }, FanRecap> = (state, ctx, actor, { artistId }) => {
  const artist = ctx.content.artists.find((a) => a.id === artistId);
  if (!artist) throw new DomainError('not_found', `No artist ${artistId}`);
  requireArtistReader(actor, artistId);
  return recap(ctx, { audience: 'artist', artistId, title: `${artist.name}: your fans' night` }, ugc.moments(state, ctx, { artistId }));
};

function requireOrganizer(actor: Actor): void {
  if (actor.kind !== 'organizer') throw new DomainError('forbidden', 'Only the organizer sees the festival recap');
}

/** GET /api/org/fan-recap: the festival's night, from moments shared with the festival. */
const festivalFanRecap: Query<void, FanRecap> = (state: State, ctx, actor) => {
  requireOrganizer(actor);
  return recap(ctx, { audience: 'festival', artistId: null, title: `${ctx.content.name}, by its fans` }, ugc.moments(state, ctx, { festival: true }));
};

export const queries = { artistFanRecap, festivalFanRecap } satisfies Record<string, Query<any, any>>;

export const commands = {} satisfies Record<string, Command<any, any>>;
