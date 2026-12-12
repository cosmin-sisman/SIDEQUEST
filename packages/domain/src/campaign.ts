// The console slice: places, holds, waves, zone limits, funnel. Owner: the console slice.
import type { ErrorCode, QuestInvite, StoredEvent } from '@sidequest/contracts';
import type { Command, Ctx, Query, ReduceCtx } from './kernel';
import type { State } from './state';

export type CampaignState = Record<string, never>;

export const initial: CampaignState = {};

export function reduce(state: CampaignState, _event: StoredEvent, _ctx: ReduceCtx): CampaignState {
  return state;
}

export const queries = {} satisfies Record<string, Query<any, any>>;
export const commands = {} satisfies Record<string, Command<any, any>>;

// ─── Selectors ───────────────────────────────────────────────────────────────

/** Places left under the quest's or its zone's limit; `null` = no limit. Default: no limit. */
export function placesLeft(_state: State, _ctx: Ctx, _questId: string): number | null {
  return null;
}

/** The place the fan holds now (one at a time). Default: none. */
export function activeHold(_state: State, _ctx: Ctx, _fanId: string): { questId: string; holdUntilMs: number } | null {
  return null;
}

/** The open notification inviting the fan (`NowResponse.invite`). Default: none. */
export function invite(_state: State, _ctx: Ctx, _fanId: string): QuestInvite | null {
  return null;
}

/** Why the fan may not start the quest (no places, zone full); a fan holding a place passes. Default: allowed. */
export function refusal(_state: State, _ctx: Ctx, _fanId: string, _questId: string): ErrorCode | null {
  return null;
}
