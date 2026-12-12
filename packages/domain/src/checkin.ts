// The check-in slice: scan and code, points, chains, rewards, redeem, the station view. Owner: the check-in slice.
import type { Actor, StoredEvent } from '@sidequest/contracts';
import { DomainError, payloadOf, type Command, type Ctx, type NewEvent, type Query, type ReduceCtx } from './kernel';
import type { State } from './state';

export type CheckinState = {
  byFan: Record<string, { completed: string[]; points: number }>;
};

export const initial: CheckinState = { byFan: {} };

export function reduce(state: CheckinState, event: StoredEvent, _ctx: ReduceCtx): CheckinState {
  const recorded = payloadOf(event, 'checkin_recorded');
  if (recorded) {
    const fan = state.byFan[recorded.fanId] ?? { completed: [], points: 0 };
    const next = { completed: [...fan.completed, recorded.questId], points: fan.points + recorded.pointsAwarded };
    return { ...state, byFan: { ...state.byFan, [recorded.fanId]: next } };
  }
  return state;
}

export const queries = {} satisfies Record<string, Query<any, any>>;
export const commands = {} satisfies Record<string, Command<any, any>>;

// ─── Selectors ───────────────────────────────────────────────────────────────

/** Quest ids the fan completed. */
export function completed(state: State, fanId: string): ReadonlySet<string> {
  return new Set(state.checkin.byFan[fanId]?.completed ?? []);
}

/** The fan's points: the sum of the completion events. */
export function points(state: State, fanId: string): number {
  return state.checkin.byFan[fanId]?.points ?? 0;
}

/** How a quest was completed: a station scan, its 6-character code, or the fan's own confirmation. */
export type AwardVia = 'qr' | 'code' | 'self';

/**
 * The only place that grants points (the 2× under 40% density, chains and rewards land here).
 * Default: one completion event with the quest's base points.
 */
export function award(
  _state: State,
  ctx: Ctx,
  fanId: string,
  questId: string,
  via: AwardVia,
  at?: { stationId: string; zoneId: string },
): NewEvent[] {
  const quest = ctx.content.quests.find((q) => q.id === questId);
  if (!quest) throw new DomainError('not_found', `Unknown quest ${questId}`);
  const actor: Actor = { kind: 'fan', id: fanId };
  // `stationId`, `zoneId` and `method` do not fit a self-confirmed quest yet: the contract asks for a station.
  const payload = {
    fanId,
    questId,
    stationId: at?.stationId ?? null,
    zoneId: at?.zoneId ?? null,
    method: via,
    pointsAwarded: quest.points,
    multiplier: 1,
    fraudFlag: null,
  };
  return [{ type: 'checkin_recorded', actor, payload }];
}
