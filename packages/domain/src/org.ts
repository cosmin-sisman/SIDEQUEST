// The console slice: clock, density, moved concerts. Owner: the console slice.
import type { Concert, StoredEvent } from '@sidequest/contracts';
import { simulatedDensity } from '@sidequest/engine';
import { payloadOf, type Command, type Ctx, type Query, type ReduceCtx } from './kernel';
import type { State } from './state';

export type OrgState = {
  /** The last clock_set: festival time `festivalMs` at real time `realMs`, running at `speed`. */
  clock: { festivalMs: number; realMs: number; speed: number } | null;
};

export const initial: OrgState = { clock: null };

export function reduce(state: OrgState, event: StoredEvent, _ctx: ReduceCtx): OrgState {
  const clockSet = payloadOf(event, 'clock_set');
  if (clockSet) {
    return { ...state, clock: { festivalMs: Date.parse(clockSet.festivalTime), realMs: Date.parse(event.at), speed: clockSet.speed } };
  }
  return state;
}

export const queries = {} satisfies Record<string, Query<any, any>>;
export const commands = {} satisfies Record<string, Command<any, any>>;

// ─── Selectors ───────────────────────────────────────────────────────────────

/** Festival time in epoch ms at real time `realNowMs`, from the last clock_set. The kernel seeds one on an empty log. */
export function festivalNowMs(state: Pick<State, 'org'>, realNowMs: number): number {
  const clock = state.org.clock;
  if (!clock) throw new Error('No clock_set in the log: the kernel seeds one before the first read.');
  return clock.festivalMs + (realNowMs - clock.realMs) * clock.speed;
}

/** Content has no artist popularity yet: every set draws fully until it does. */
const DEFAULT_POPULARITY = 1;

/** Density ρ per zone id. Default: the engine's simulation from each zone's base and the sets playing at its stage. */
export function densityByZone(state: State, ctx: Ctx): Record<string, number> {
  const zoneOfStage = new Map(ctx.content.stages.map((stage) => [stage.id, stage.zoneId]));
  return simulatedDensity({
    nowMs: ctx.festivalNowMs,
    baseByZone: Object.fromEntries(ctx.content.zones.map((zone) => [zone.id, zone.baseRho])),
    sets: concerts(state, ctx).flatMap((concert) => {
      const stageZoneId = zoneOfStage.get(concert.stageId);
      if (!stageZoneId) return [];
      return [{ stageZoneId, startMs: Date.parse(concert.start), endMs: Date.parse(concert.end), popularity: DEFAULT_POPULARITY }];
    }),
  });
}

/** The concerts with their current times. Default: content, unmoved. */
export function concerts(_state: State, ctx: Ctx): Concert[] {
  return ctx.content.concerts;
}
