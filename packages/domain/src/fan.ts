// The fan slice: join, tastes, zone, schedule, the Now and Quests views. Owner: the fan slice.
import type { StoredEvent } from '@sidequest/contracts';
import { payloadOf, type Command, type Query, type ReduceCtx } from './kernel';
import type { State } from './state';

export type FanProfile = {
  nickname: string;
  zoneId: string | null;
  genres: string[];
  favoriteIds: string[];
  scheduleSetIds: string[];
};

export type FanState = {
  /** Fan ids in join order. */
  ids: string[];
  byId: Record<string, FanProfile>;
};

export const initial: FanState = { ids: [], byId: {} };

const update = (state: FanState, fanId: string, change: Partial<FanProfile>): FanState => {
  const current = state.byId[fanId];
  return current ? { ...state, byId: { ...state.byId, [fanId]: { ...current, ...change } } } : state;
};

export function reduce(state: FanState, event: StoredEvent, _ctx: ReduceCtx): FanState {
  const joined = payloadOf(event, 'fan_joined');
  if (joined) {
    const profile: FanProfile = { nickname: joined.nickname, zoneId: null, genres: [], favoriteIds: [], scheduleSetIds: [] };
    return { ids: [...state.ids, joined.fanId], byId: { ...state.byId, [joined.fanId]: profile } };
  }
  const tastes = payloadOf(event, 'fan_tastes_set');
  if (tastes) return update(state, tastes.fanId, { genres: tastes.genres, favoriteIds: tastes.artistIds });
  const zone = payloadOf(event, 'fan_zone_set');
  if (zone) return update(state, zone.fanId, { zoneId: zone.zoneId });
  const schedule = payloadOf(event, 'schedule_set');
  if (schedule) return update(state, schedule.fanId, { scheduleSetIds: schedule.concertIds });
  return state;
}

export const queries = {} satisfies Record<string, Query<any, any>>;
export const commands = {} satisfies Record<string, Command<any, any>>;

// ─── Selectors ───────────────────────────────────────────────────────────────

export function profile(state: State, fanId: string): FanProfile | null {
  return state.fan.byId[fanId] ?? null;
}

/** Every joined fan, in join order. */
export function ids(state: State): string[] {
  return state.fan.ids;
}
