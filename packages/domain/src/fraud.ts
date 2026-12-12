/**
 * Fraud flags (scenario B16, §8): a fan who checks in at a station sooner after the previous one
 * than walking between their zones allows is flagged ("impossible travel"). A flag never blocks:
 * the points stay until a person decides "Cancel points" (with a reason) or "Ignore", and that
 * decision is an event, so the log is the audit trail.
 */
import type { Actor, FraudDecision, FraudFlagView, FraudFlagsResponse, StoredEvent } from '@sidequest/contracts';
import * as fan from './fan';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type Query, type ReduceCtx } from './kernel';
import type { State } from './state';

const MIN = 60_000;

type Visit = { stationId: string; zoneId: string; festMs: number; realMs: number };
type Flag = {
  flagId: string;
  fanId: string;
  from: Visit;
  to: Visit & { points: number };
  minutesApart: number;
  walkMinutes: number;
  decision: { action: FraudDecision; reason: string | null; festMs: number } | null;
};

export type FraudState = {
  /** The clock as this slice saw it, to put every check-in on festival time (a reducer has no "now"). */
  clock: { festivalMs: number; realMs: number; speed: number } | null;
  /** Each fan's latest check-in at a festival zone. */
  last: Record<string, Visit>;
  flags: Flag[];
};

export const initial: FraudState = { clock: null, last: {}, flags: [] };

const festMsOf = (state: FraudState, event: StoredEvent): number => {
  const at = Date.parse(event.at);
  const c = state.clock;
  return c ? c.festivalMs + (at - c.realMs) * c.speed : at;
};

/** Walking minutes between two zones, or `null` when the content doesn't know the pair. */
const walkBetween = (ctx: ReduceCtx, a: string, b: string): number | null =>
  a === b ? 0 : (ctx.content.walkMinutes[a]?.[b] ?? ctx.content.walkMinutes[b]?.[a] ?? null);

export function reduce(state: FraudState, event: StoredEvent, ctx: ReduceCtx): FraudState {
  const clockSet = payloadOf(event, 'clock_set');
  if (clockSet) return { ...state, clock: { festivalMs: Date.parse(clockSet.festivalTime), realMs: Date.parse(event.at), speed: clockSet.speed } };

  const recorded = payloadOf(event, 'checkin_recorded');
  // A station in the city has no zone, so no walking time to check against.
  if (recorded?.zoneId) {
    const visit: Visit = { stationId: recorded.stationId, zoneId: recorded.zoneId, festMs: festMsOf(state, event), realMs: Date.parse(event.at) };
    const prev = state.last[recorded.fanId];
    const last = { ...state.last, [recorded.fanId]: visit };
    const walk = prev ? walkBetween(ctx, prev.zoneId, visit.zoneId) : null;
    // Festival time, but never less than real time: with the clock paused (speed 0) people still walk.
    const minutesApart = prev ? Math.max(visit.festMs - prev.festMs, visit.realMs - prev.realMs) / MIN : 0;
    if (!prev || walk === null || minutesApart >= walk) return { ...state, last };
    const flag: Flag = {
      flagId: `fraud-${event.seq}`,
      fanId: recorded.fanId,
      from: prev,
      to: { ...visit, points: recorded.pointsAwarded },
      minutesApart,
      walkMinutes: walk,
      decision: null,
    };
    return { ...state, last, flags: [...state.flags, flag] };
  }

  const decided = payloadOf(event, 'fraud_decided');
  if (decided) {
    const decision = { action: decided.action, reason: decided.reason, festMs: festMsOf(state, event) };
    return { ...state, flags: state.flags.map((f) => (f.flagId === decided.flagId ? { ...f, decision } : f)) };
  }
  return state;
}

// ─── Selectors ───────────────────────────────────────────────────────────────

/** Points a person took back from this fan ("Cancel points"); `checkin.points` subtracts them. */
export function cancelledPoints(state: State, fanId: string): number {
  return state.fraud.flags.reduce((sum, f) => (f.fanId === fanId && f.decision?.action === 'cancel' ? sum + f.to.points : sum), 0);
}

/** Flags still waiting for a person (the overview's "fraud flags"). */
export function openFlags(state: State): number {
  return state.fraud.flags.filter((f) => f.decision === null).length;
}

// ─── Queries and commands ────────────────────────────────────────────────────

function requireOrganizer(actor: Actor): void {
  if (actor.kind !== 'organizer') throw new DomainError('forbidden', 'Only the organizer reviews fraud flags.');
}

const iso = (ms: number) => new Date(ms).toISOString();

function view(state: State, ctx: Ctx, f: Flag): FraudFlagView {
  const stop = (v: Visit) => ({
    stationId: v.stationId,
    name: ctx.content.stations.find((s) => s.id === v.stationId)?.name ?? v.stationId,
    festivalTime: iso(v.festMs),
  });
  return {
    flagId: f.flagId,
    kind: 'impossible_travel',
    fanId: f.fanId,
    nickname: fan.profile(state, f.fanId)?.nickname ?? null,
    from: stop(f.from),
    to: stop(f.to),
    minutesApart: Math.round(f.minutesApart * 10) / 10,
    walkMinutes: f.walkMinutes,
    points: f.to.points,
    decision: f.decision && { action: f.decision.action, reason: f.decision.reason, decidedAt: iso(f.decision.festMs) },
  };
}

/** GET /api/admin/fraud: open flags first, then decided ones; newest first in each group. */
const flags: Query<void, FraudFlagsResponse> = (state, ctx, actor) => {
  requireOrganizer(actor);
  const newestFirst = [...state.fraud.flags].reverse();
  return [...newestFirst.filter((f) => !f.decision), ...newestFirst.filter((f) => f.decision)].map((f) => view(state, ctx, f));
};

export const queries = { flags } satisfies Record<string, Query<any, any>>;

/** POST /api/admin/fraud/{flagId}/decide. The route's schema already requires a reason to cancel. */
const decide: Command<{ flagId: string; action: FraudDecision; reason?: string }, FraudFlagView> = (state, ctx, actor, input) => {
  requireOrganizer(actor);
  const flag = state.fraud.flags.find((f) => f.flagId === input.flagId);
  if (!flag) throw new DomainError('not_found', `No fraud flag ${input.flagId}.`);
  if (flag.decision) throw new DomainError('bad_request', 'This flag is already decided.');
  const reason = input.reason?.trim() || null;
  const pointsCancelled = input.action === 'cancel' ? flag.to.points : 0;
  return {
    events: [newEvent('fraud_decided', actor, { flagId: flag.flagId, fanId: flag.fanId, action: input.action, reason, pointsCancelled })],
    result: view(state, ctx, { ...flag, decision: { action: input.action, reason, festMs: ctx.festivalNowMs } }),
  };
};

export const commands = { decide } satisfies Record<string, Command<any, any>>;
