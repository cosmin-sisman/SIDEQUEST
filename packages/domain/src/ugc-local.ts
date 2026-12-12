/**
 * TEMPORARY stand-in for the `ugc` slice of #74 (fans' photos and clips), so the recaps of #75 can be
 * built before it merges. It parses `ugc_submitted` / `ugc_moderated` with a local copy of their
 * shapes and offers the same selector, `moments(state, ctx, { artistId?, festival? })`. When #74
 * merges, delete this file and call its `ugc.moments` instead (one import in ugc-recap.ts).
 */
import type { FanMoment, StoredEvent } from '@sidequest/contracts';
import type { Ctx, ReduceCtx } from './kernel';
import * as org from './org';
import type { State } from './state';

/** The part of `ugc_submitted` the recaps read (#74's shape). */
type Submission = {
  submissionId: string;
  questId: string;
  kind: 'photo' | 'clip';
  mediaId: string;
  consent: { artist: boolean; festival: boolean };
  stationId: string | null;
  atMs: number;
  approved: boolean;
};

export type UgcLocalState = { submissions: Record<string, Submission> };

export const initial: UgcLocalState = { submissions: {} };

const text = (v: unknown) => (typeof v === 'string' && v.length > 0 ? v : null);

function submitted(event: StoredEvent): Submission | null {
  const p = event.payload as Record<string, any>;
  const submissionId = text(p.submissionId);
  const questId = text(p.questId);
  const mediaId = text(p.mediaId);
  const kind = p.kind === 'photo' || p.kind === 'clip' ? p.kind : null;
  if (!submissionId || !questId || !mediaId || !kind) return null;
  return {
    submissionId,
    questId,
    kind,
    mediaId,
    // Consent is opt-in: anything but an explicit true is no.
    consent: { artist: p.consent?.artist === true, festival: p.consent?.festival === true },
    stationId: text(p.anchor?.stationId),
    atMs: Date.parse(event.at),
    approved: false,
  };
}

export function reduce(state: UgcLocalState, event: StoredEvent, _ctx: ReduceCtx): UgcLocalState {
  if (event.type === 'ugc_submitted') {
    const s = submitted(event);
    return s ? { submissions: { ...state.submissions, [s.submissionId]: s } } : state;
  }
  if (event.type === 'ugc_moderated') {
    const id = text(event.payload.submissionId);
    const before = id ? state.submissions[id] : undefined;
    if (!before) return state;
    return { submissions: { ...state.submissions, [before.submissionId]: { ...before, approved: event.payload.decision === 'approved' } } };
  }
  return state;
}

/**
 * Approved moments with consent for the audience: an artist's (consent for the artist, a quest of
 * that artist) or the festival's (consent for the festival). In upload order.
 */
export function moments(state: State, ctx: Ctx, audience: { artistId?: string; festival?: true }): FanMoment[] {
  const { content } = ctx;
  return Object.values(state.ugcLocal.submissions)
    .filter((s) => s.approved)
    .sort((a, b) => a.atMs - b.atMs)
    .flatMap((s) => {
      const artistId = content.quests.find((q) => q.id === s.questId)?.artistId ?? null;
      const forArtist = audience.artistId !== undefined && s.consent.artist && artistId === audience.artistId;
      const forFestival = audience.festival === true && s.consent.festival;
      if (!forArtist && !forFestival) return [];
      const stationZone = s.stationId ? content.stations.find((st) => st.id === s.stationId)?.zoneId : null;
      return [
        {
          submissionId: s.submissionId,
          questId: s.questId,
          kind: s.kind,
          mediaId: s.mediaId,
          artistId,
          stageZoneId: stationZone ?? null,
          festivalTime: new Date(org.festivalNowMs(state, s.atMs)).toISOString(),
        },
      ];
    });
}

export const queries = {};
export const commands = {};
