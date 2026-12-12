/**
 * UGC missions (F18, §9.4): a fan's photo or short clip for a `ugc_review` quest.
 *
 * - **Anchor:** a quest with a station takes a moment only within 30 festival minutes of the fan's
 *   check-in there, so every moment is tied to a real place and set.
 * - **Consent:** asked at upload, off by default: may the moment join the artist's fan recap, the
 *   festival recap. Without it the moment stays the fan's own. The fan can withdraw it later.
 * - **Photo quests (`photo_ai`):** a recogniser on the fan's phone names the object it sees. When it is
 *   sure and the quest asks for that object, the moment is approved at once; otherwise it waits for a
 *   person like any other. It is never rejected by the recogniser. The answer comes from the phone, so
 *   it is as trustworthy as "I did it": the place is proven by the station's QR, not by the photo.
 * - **Moderation:** the organizer approves (points, through `checkin.award`) or rejects with a reason.
 *
 * The files live outside the event log (`mediaId`): the API's media store, or the browser in mock mode.
 */
import type {
  Actor,
  PhotoSeen,
  StoredEvent,
  UgcConsent,
  UgcKind,
  UgcModerateRequest,
  UgcMoment,
  UgcStatus,
  UgcSubmission,
  UgcSubmitRequest,
} from '@sidequest/contracts';
import * as checkin from './checkin';
import * as fan from './fan';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type NewEvent, type Query, type ReduceCtx } from './kernel';
import * as org from './org';
import type { State } from './state';

/** How long after a check-in at the quest's station a moment still counts (§9.4). */
export const ANCHOR_WINDOW_MIN = 30;

/** From this score the recogniser's answer counts on its own (the model's usual cut-off). */
export const PHOTO_SURE_FROM = 0.5;

// ─── State ─────────────────────────────────────────────────────────────────

export interface Submission {
  submissionId: string;
  fanId: string;
  questId: string;
  kind: UgcKind;
  mediaId: string;
  durationSec: number | null;
  consent: UgcConsent;
  anchor: { stationId: string | null; checkinSeq: number | null };
  /** The quest's artist, read when it was submitted; `null` for a quest without one. */
  artistId: string | null;
  /** The anchor station's zone; `null` without an anchor. */
  zoneId: string | null;
  /** Real time of the upload, epoch ms. */
  atMs: number;
  status: UgcStatus;
  reason: string | null;
  seen?: PhotoSeen | null | undefined;
  decidedBy: 'ai' | 'person' | null;
}

export interface UgcState {
  submissions: readonly Submission[];
}

export const initial: UgcState = { submissions: [] };

export function reduce(slice: UgcState, event: StoredEvent, ctx: ReduceCtx): UgcState {
  const submitted = payloadOf(event, 'ugc_submitted');
  if (submitted) {
    const quest = ctx.content.quests.find((q) => q.id === submitted.questId);
    const station = ctx.content.stations.find((s) => s.id === submitted.anchor.stationId);
    const submission: Submission = {
      ...submitted,
      artistId: quest?.artistId ?? null,
      zoneId: station?.zoneId ?? null,
      atMs: Date.parse(event.at),
      status: 'pending',
      reason: null,
      decidedBy: null,
    };
    return { submissions: [...slice.submissions, submission] };
  }
  const moderated = payloadOf(event, 'ugc_moderated');
  if (moderated) {
    return {
      submissions: slice.submissions.map((s) =>
        s.submissionId === moderated.submissionId && s.status === 'pending'
          ? { ...s, status: moderated.decision, reason: moderated.reason, decidedBy: event.actor.kind === 'system' ? 'ai' : 'person' }
          : s,
      ),
    };
  }
  const withdrawn = payloadOf(event, 'ugc_withdrawn');
  if (withdrawn) {
    return {
      submissions: slice.submissions.map((s) =>
        s.submissionId === withdrawn.submissionId && s.fanId === withdrawn.fanId ? { ...s, status: 'withdrawn' } : s,
      ),
    };
  }
  return slice;
}

// ─── Selectors ─────────────────────────────────────────────────────────────

/** Who a recap is cut for: one artist's fans, or the festival. */
export type Audience = { artistId: string; festival?: undefined } | { festival: true; artistId?: undefined };

/**
 * Approved moments the fan agreed to share with this audience, oldest first. A withdrawn or
 * rejected moment, or one without that consent, never appears.
 */
export function moments(state: Pick<State, 'ugc' | 'org'>, audience: Audience): UgcMoment[] {
  return state.ugc.submissions
    .filter((s) => s.status === 'approved')
    .filter((s) => (audience.festival ? s.consent.festival : s.consent.artist && s.artistId === audience.artistId))
    .map((s) => ({
      submissionId: s.submissionId,
      questId: s.questId,
      kind: s.kind,
      mediaId: s.mediaId,
      artistId: s.artistId,
      stageZoneId: s.zoneId,
      festivalTime: new Date(org.festivalNowMs(state, s.atMs)).toISOString(),
    }));
}

/** A fan's moments, newest first. */
export function submissionsOf(state: State, fanId: string): readonly Submission[] {
  return state.ugc.submissions.filter((s) => s.fanId === fanId).toReversed();
}

// ─── Helpers ───────────────────────────────────────────────────────────────

function fanOf(actor: Actor): string {
  if (actor.kind !== 'fan' || !actor.id) throw new DomainError('unauthorized', 'A fan session is required.');
  return actor.id;
}

function requireOrganizer(actor: Actor): void {
  if (actor.kind !== 'organizer') throw new DomainError('forbidden', 'Only the organizer moderates moments.');
}

const inWindow = (window: { start: string; end: string } | null, festivalNowMs: number) =>
  window === null || (Date.parse(window.start) <= festivalNowMs && festivalNowMs < Date.parse(window.end));

/** The fan's latest check-in at the station within the anchor window, or undefined. */
function anchorCheckin(state: State, ctx: Ctx, fanId: string, stationId: string): checkin.Completion | undefined {
  const since = ctx.festivalNowMs - ANCHOR_WINDOW_MIN * 60_000;
  return checkin
    .completionsOf(state, fanId)
    .filter((c) => c.stationId === stationId)
    .filter((c) => {
      const at = org.festivalNowMs(state, c.atMs);
      return at >= since && at <= ctx.festivalNowMs;
    })
    .at(-1);
}

function view(state: State, ctx: Ctx, s: Submission, withNickname: boolean): UgcSubmission {
  const station = ctx.content.stations.find((x) => x.id === s.anchor.stationId);
  const anchored = state.checkin.completions.find((c) => c.seq === s.anchor.checkinSeq);
  const award =
    s.status === 'approved' || s.status === 'withdrawn'
      ? state.checkin.completions.find((c) => c.fanId === s.fanId && c.questId === s.questId)
      : undefined;
  const iso = (realMs: number) => new Date(org.festivalNowMs(state, realMs)).toISOString();
  return {
    submissionId: s.submissionId,
    questId: s.questId,
    questTitle: ctx.content.quests.find((q) => q.id === s.questId)?.title ?? s.questId,
    kind: s.kind,
    mediaId: s.mediaId,
    durationSec: s.durationSec,
    consent: s.consent,
    anchor: {
      stationId: s.anchor.stationId,
      stationName: station?.name ?? null,
      checkinTime: anchored ? iso(anchored.atMs) : null,
    },
    status: s.status,
    reason: s.reason,
    pointsAwarded: award?.pointsAwarded ?? null,
    submittedTime: iso(s.atMs),
    nickname: withNickname ? (fan.profile(state, s.fanId)?.nickname ?? null) : null,
    ...(s.seen !== undefined ? { seen: s.seen } : {}),
    decidedBy: s.decidedBy,
  };
}

// ─── Commands ──────────────────────────────────────────────────────────────

/** The points of an approved moment, at the zone of the station it was made at. */
function approvalAward(state: State, ctx: Ctx, of: { fanId: string; questId: string; stationId: string | null }): NewEvent[] {
  const zoneId = ctx.content.stations.find((s) => s.id === of.stationId)?.zoneId ?? null;
  return checkin.award(state, ctx, of.fanId, of.questId, 'ugc', of.stationId ? { stationId: of.stationId, zoneId } : undefined);
}

/** POST /api/quests/{questId}/ugc. */
const submit: Command<UgcSubmitRequest & { questId: string }, UgcSubmission> = (state, ctx, actor, input) => {
  const fanId = fanOf(actor);
  const quest = ctx.content.quests.find((q) => q.id === input.questId);
  const looks = quest?.verification === 'photo_ai';
  if (!quest || (quest.verification !== 'ugc_review' && !looks) || !quest.ugc) {
    throw new DomainError('not_found', `No UGC quest ${input.questId}.`);
  }
  if (quest.paused) throw new DomainError('quest_paused', `${quest.title} is paused.`);
  if (!inWindow(quest.window, ctx.festivalNowMs)) throw new DomainError('outside_window', `${quest.title} is not open now.`);
  if (quest.minAge >= 18 && !fan.profile(state, fanId)?.isAdult) throw new DomainError('too_young', `${quest.title} is 18+.`);

  let anchor: Submission['anchor'] = { stationId: null, checkinSeq: null };
  if (quest.stationId) {
    const at = anchorCheckin(state, ctx, fanId, quest.stationId);
    if (!at) {
      throw new DomainError('no_anchor', `Check in at the station first: the moment counts within ${ANCHOR_WINDOW_MIN} minutes.`);
    }
    anchor = { stationId: quest.stationId, checkinSeq: at.seq };
  }

  const { ugc } = quest;
  if (input.kind !== ugc.kind) throw new DomainError('bad_media', `${quest.title} asks for a ${ugc.kind}.`);
  if (ugc.kind === 'clip') {
    const length = input.durationSec;
    if (length === null || (ugc.minSec !== null && length < ugc.minSec) || (ugc.maxSec !== null && length > ugc.maxSec)) {
      throw new DomainError('bad_media', `The clip must last ${ugc.minSec ?? 1} to ${ugc.maxSec ?? '…'} seconds.`);
    }
  }
  const open = state.ugc.submissions.find(
    (s) => s.fanId === fanId && s.questId === quest.id && (s.status === 'pending' || s.status === 'approved'),
  );
  // A quest's points come once: after an approval, a withdrawn moment cannot be replaced for more.
  if (open || checkin.completed(state, fanId).has(quest.id)) {
    throw new DomainError('already_done', `You already sent a moment for ${quest.title}.`);
  }

  const payload = {
    submissionId: ctx.newId(),
    fanId,
    questId: quest.id,
    kind: input.kind,
    mediaId: input.mediaId,
    durationSec: input.kind === 'clip' ? input.durationSec : null,
    // A photo quest is only a proof: no person looked at it, so it never joins a recap.
    consent: looks ? { artist: false, festival: false } : { artist: input.consent.artist, festival: input.consent.festival },
    anchor,
    ...(looks ? { seen: input.seen ?? null } : {}),
  };
  const events: NewEvent[] = [newEvent('ugc_submitted', actor, payload)];
  const sure = looks && input.seen && input.seen.score >= PHOTO_SURE_FROM && quest.photoOf?.includes(input.seen.label);
  if (sure) {
    events.push(newEvent('ugc_moderated', { kind: 'system' }, { submissionId: payload.submissionId, decision: 'approved', reason: null }));
    events.push(...approvalAward(state, ctx, { fanId, questId: quest.id, stationId: anchor.stationId }));
  }
  // The result reads the state as it will be, points included.
  const at = new Date(ctx.nowMs).toISOString();
  const stored = events.map((event, i) => ({ ...event, seq: Number.MAX_SAFE_INTEGER - events.length + i, at }) as StoredEvent);
  const ugcAfter = stored.reduce((slice, event) => reduce(slice, event, ctx), state.ugc);
  const checkinAfter = stored.reduce((slice, event) => checkin.reduce(slice, event, ctx), state.checkin);
  return { events, result: view({ ...state, ugc: ugcAfter, checkin: checkinAfter }, ctx, ugcAfter.submissions.at(-1)!, false) };
};

/** POST /api/org/ugc/{submissionId}/moderate: approve (points) or reject with a reason. */
const moderate: Command<UgcModerateRequest & { submissionId: string }, { submissionId: string; status: UgcStatus }> = (
  state,
  ctx,
  actor,
  input,
) => {
  requireOrganizer(actor);
  const submission = state.ugc.submissions.find((s) => s.submissionId === input.submissionId);
  if (!submission) throw new DomainError('not_found', `No moment ${input.submissionId}.`);
  if (submission.status !== 'pending') throw new DomainError('already_done', 'This moment was already moderated.');
  const reason = input.decision === 'rejected' ? input.reason : null;
  const events: NewEvent[] = [newEvent('ugc_moderated', actor, { submissionId: submission.submissionId, decision: input.decision, reason })];
  if (input.decision === 'approved' && !checkin.completed(state, submission.fanId).has(submission.questId)) {
    events.push(...approvalAward(state, ctx, { fanId: submission.fanId, questId: submission.questId, stationId: submission.anchor.stationId }));
  }
  return { events, result: { submissionId: submission.submissionId, status: input.decision } };
};

/** POST /api/me/ugc/{submissionId}/withdraw: the moment leaves every recap; points already earned stay. */
const withdraw: Command<{ submissionId: string }, { submissionId: string; status: UgcStatus }> = (state, _ctx, actor, input) => {
  const fanId = fanOf(actor);
  const submission = state.ugc.submissions.find((s) => s.submissionId === input.submissionId && s.fanId === fanId);
  if (!submission) throw new DomainError('not_found', `No moment ${input.submissionId}.`);
  if (submission.status === 'withdrawn') return { events: [], result: { submissionId: submission.submissionId, status: 'withdrawn' } };
  return {
    events: [newEvent('ugc_withdrawn', actor, { submissionId: submission.submissionId, fanId })],
    result: { submissionId: submission.submissionId, status: 'withdrawn' },
  };
};

export const commands = { submit, moderate, withdraw } satisfies Record<string, Command<any, any>>;

// ─── Queries ───────────────────────────────────────────────────────────────

/** GET /api/me/ugc: the fan's own moments, newest first. */
const mine: Query<void, UgcSubmission[]> = (state, ctx, actor) => {
  const fanId = fanOf(actor);
  return submissionsOf(state, fanId).map((s) => view(state, ctx, s, false));
};

/** GET /api/org/ugc: the moderation queue, pending first, newest first within each group. */
const queue: Query<void, UgcSubmission[]> = (state, ctx, actor) => {
  requireOrganizer(actor);
  const newest = state.ugc.submissions.toReversed();
  return [...newest.filter((s) => s.status === 'pending'), ...newest.filter((s) => s.status !== 'pending')].map((s) =>
    view(state, ctx, s, true),
  );
};

export const queries = { mine, queue } satisfies Record<string, Query<any, any>>;
