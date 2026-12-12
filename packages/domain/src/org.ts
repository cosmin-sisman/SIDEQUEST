// The console slice: clock, density, moved concerts. Owner: the console slice.
import type {
  Actor,
  Clock,
  Concert,
  Festival,
  PatchConcertRequest,
  SetClockRequest,
  StoredEvent,
  ZoneDensity,
} from '@sidequest/contracts';
import { simulatedDensity } from '@sidequest/engine';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type Query, type ReduceCtx } from './kernel';
import type { State } from './state';

export type OrgState = {
  /** The last clock_set: festival time `festivalMs` at real time `realMs`, running at `speed`. */
  clock: { festivalMs: number; realMs: number; speed: number } | null;
  /** Concerts the organizer moved, by id. */
  moved: Record<string, { start: string; end: string }>;
  /** Density set by the console per zone id ("Fill", "Empty"); a zone not here follows the simulation ("Auto"). */
  densityOverride: Record<string, number>;
};

export const initial: OrgState = { clock: null, moved: {}, densityOverride: {} };

export function reduce(state: OrgState, event: StoredEvent, _ctx: ReduceCtx): OrgState {
  const clockSet = payloadOf(event, 'clock_set');
  if (clockSet) {
    return { ...state, clock: { festivalMs: Date.parse(clockSet.festivalTime), realMs: Date.parse(event.at), speed: clockSet.speed } };
  }
  const moved = payloadOf(event, 'concert_moved');
  if (moved) {
    return { ...state, moved: { ...state.moved, [moved.concertId]: { start: moved.start, end: moved.end } } };
  }
  const override = payloadOf(event, 'zone_density_overridden');
  if (override) {
    const { [override.zoneId]: _previous, ...rest } = state.densityOverride;
    return { ...state, densityOverride: override.rho === null ? rest : { ...rest, [override.zoneId]: override.rho } };
  }
  return state;
}

/** The console's preset densities (scenario B10): "Fill" and "Empty"; "Auto" clears the override. */
export const DENSITY_PRESETS = { fill: 0.95, empty: 0.1 } as const;

const iso = (ms: number) => new Date(ms).toISOString();

function requireOrganizer(actor: Actor): void {
  if (actor.kind !== 'organizer') throw new DomainError('forbidden', 'Only the organizer can do this');
}

// ─── Queries ─────────────────────────────────────────────────────────────────

/** GET /api/festival: the content, with concerts at their current (possibly moved) times. */
const festival: Query<void, Festival> = (state, ctx) => ({ ...ctx.content, concerts: concerts(state, ctx) });

/** The app clock now (festival time and speed). */
const clock: Query<void, Clock> = (state, ctx) => ({ festivalTime: iso(ctx.festivalNowMs), speed: state.org.clock?.speed ?? 1 });

/** GET /api/org/density: every zone with its people, capacity and ρ. */
const density: Query<void, ZoneDensity[]> = (state, ctx) => {
  const rho = densityByZone(state, ctx);
  return ctx.content.zones.map((zone) => {
    const value = rho[zone.id] ?? zone.baseRho;
    return {
      zoneId: zone.id,
      count: Math.round(value * zone.capacity),
      capacity: zone.capacity,
      rho: value,
      source: 'sim',
      overridden: zone.id in state.org.densityOverride,
    };
  });
};

export const queries = { festival, clock, density } satisfies Record<string, Query<any, any>>;

// ─── Commands ────────────────────────────────────────────────────────────────

/** POST /api/org/clock: jump festival time, change the speed, or both. */
const setClock: Command<SetClockRequest, Clock> = (state, ctx, actor, input) => {
  requireOrganizer(actor);
  if (input.festivalTime === undefined && input.speed === undefined) {
    return { events: [], error: new DomainError('bad_request', 'Set festivalTime or speed') };
  }
  const speed = input.speed ?? state.org.clock?.speed ?? 1;
  if (!(speed === 0 || (speed >= 1 && speed <= 60))) {
    return { events: [], error: new DomainError('bad_request', 'Speed is 0 (paused) or 1 to 60') };
  }
  const festivalTime = input.festivalTime ?? iso(ctx.festivalNowMs);
  return {
    events: [newEvent('clock_set', actor, { festivalTime, speed })],
    result: { festivalTime, speed },
  };
};

/** PATCH /api/org/sets/{id}: move a concert; the fan views replan from the concert_moved event. */
const moveConcert: Command<PatchConcertRequest & { concertId: string }, Concert> = (state, ctx, actor, input) => {
  requireOrganizer(actor);
  const concert = concerts(state, ctx).find((c) => c.id === input.concertId);
  if (!concert) return { events: [], error: new DomainError('not_found', `No concert ${input.concertId}`) };
  const start = Date.parse(input.start);
  const end = Date.parse(input.end);
  if (!Number.isFinite(start) || !Number.isFinite(end)) return { events: [], error: new DomainError('bad_request', 'Start and end are ISO times') };
  if (end <= start) {
    return { events: [], error: new DomainError('bad_request', 'A concert ends after it starts') };
  }
  return {
    events: [newEvent('concert_moved', actor, { concertId: concert.id, start: input.start, end: input.end })],
    result: { ...concert, start: input.start, end: input.end },
  };
};

/** The density half of PATCH /api/admin/zones/{id}: `rho` overrides the simulation, `null` returns to it. */
const setZoneDensity: Command<{ zoneId: string; rho: number | null }, ZoneDensity> = (state, ctx, actor, input) => {
  requireOrganizer(actor);
  const zone = ctx.content.zones.find((z) => z.id === input.zoneId);
  if (!zone) return { events: [], error: new DomainError('not_found', `No zone ${input.zoneId}`) };
  if (input.rho !== null && !(input.rho >= 0)) return { events: [], error: new DomainError('bad_request', 'Density is 0 or more') };
  const event = newEvent('zone_density_overridden', actor, { zoneId: zone.id, rho: input.rho });
  const after = reduce(state.org, { ...event, seq: 0, at: iso(ctx.nowMs) } as StoredEvent, ctx);
  const result = density({ ...state, org: after }, ctx, actor, undefined) as ZoneDensity[];
  return { events: [event], result: result.find((d) => d.zoneId === zone.id)! };
};

export const commands = { setClock, moveConcert, setZoneDensity } satisfies Record<string, Command<any, any>>;

// ─── Selectors ───────────────────────────────────────────────────────────────

/** Festival time in epoch ms at real time `realNowMs`, from the last clock_set. The kernel seeds one on an empty log. */
export function festivalNowMs(state: Pick<State, 'org'>, realNowMs: number): number {
  const clock = state.org.clock;
  if (!clock) throw new Error('No clock_set in the log: the kernel seeds one before the first read.');
  return clock.festivalMs + (realNowMs - clock.realMs) * clock.speed;
}

/** Density ρ per zone id: the console's override, else the engine's simulation from each zone's base and the sets playing at its stage. */
export function densityByZone(state: State, ctx: Ctx): Record<string, number> {
  return { ...simulatedDensityAt(state, ctx, ctx.festivalNowMs), ...state.org.densityOverride };
}

/** The simulated density ρ per zone id at festival time `atMs`, without the console's override. */
export function simulatedDensityAt(state: State, ctx: Ctx, atMs: number): Record<string, number> {
  const zoneOfStage = new Map(ctx.content.stages.map((stage) => [stage.id, stage.zoneId]));
  return simulatedDensity({
    nowMs: atMs,
    baseByZone: Object.fromEntries(ctx.content.zones.map((zone) => [zone.id, zone.baseRho])),
    sets: concerts(state, ctx).flatMap((concert) => {
      const stageZoneId = zoneOfStage.get(concert.stageId);
      if (!stageZoneId) return [];
      return [{ stageZoneId, startMs: Date.parse(concert.start), endMs: Date.parse(concert.end), popularity: concert.popularity }];
    }),
  });
}

/** The concerts with their current times: content, with the organizer's moves applied. */
export function concerts(state: State, ctx: Ctx): Concert[] {
  const moved = state.org.moved;
  return ctx.content.concerts.map((concert) => {
    const move = moved[concert.id];
    return move ? { ...concert, start: move.start, end: move.end } : concert;
  });
}
