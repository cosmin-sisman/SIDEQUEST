// The brand panel numbers. Owner: later.
import type { StoredEvent } from '@sidequest/contracts';
import type { Command, Query, ReduceCtx } from './kernel';

export type BrandState = Record<string, never>;

export const initial: BrandState = {};

export function reduce(state: BrandState, _event: StoredEvent, _ctx: ReduceCtx): BrandState {
  return state;
}

export const queries = {} satisfies Record<string, Query<any, any>>;
export const commands = {} satisfies Record<string, Command<any, any>>;
