// The crowd simulator for the console (F12, scenario B18, demo minute 3:20). It reads the
// festival content only and keeps no state: every number it returns is a SIMULATION.
import type { Actor, Festival, StoredEvent } from '@sidequest/contracts';
import { CROWD_SIM, simulateEvening, type CrowdSimInput, type CrowdSimResult, type PlannerQuest } from '@sidequest/engine';
import { DomainError, type Command, type Query, type ReduceCtx } from './kernel';

export type SimState = Record<string, never>;

export const initial: SimState = {};

export function reduce(state: SimState, _event: StoredEvent, _ctx: ReduceCtx): SimState {
  return state;
}

/** The demo's evening and assumptions. Decided by the orchestrator on the owner's behalf, 2026-12-12. */
export const SIM_SCENARIO = {
  from: '2027-07-10T18:00:00+03:00',
  to: '2027-07-11T00:00:00+03:00',
  seed: 2027,
  /** Where people hang out between sets (food and stand zones), by attractiveness. */
  hangout: { B: 1, D: 1.2, E: 1, C: 0.2, G: 0.2, F: 0.15 } as Record<string, number>,
  focus: { artistId: 'ostra', genre: 'hiphop' },
  /** §7.3: c is unknown, so three hypotheses; the first screen leads with the middle one. */
  compliances: [0.1, 0.25, 0.4],
  headline: 0.25,
} as const;

/** One run as the console shows it. `compliance` is 0 for the run without notifications. */
export type SimRun = {
  compliance: number;
  brandVisits: number;
  peak: { zoneId: string; name: string; rho: number };
  /** Zone-minutes over 85% where people go between sets (no stage): what notifications can move. */
  minutesOver85BetweenSets: number;
  /** Zone-minutes over 85% at the stages: concert crowds, which notifications don't move. */
  minutesOver85AtStages: number;
  newFans: number;
  notified: number;
  started: number;
};
export type SimReport = {
  label: 'SIMULATION';
  assumptions: {
    from: string;
    to: string;
    seed: number;
    agents: number;
    attendance: number;
    adoption: number;
    firstWaveStartRate: number;
    placesPerWave: number;
    waveEveryMin: number;
  };
  focusArtist: string;
  /** Names of the zones counted in `minutesOver85BetweenSets`. */
  betweenSetsZones: string[];
  baseline: SimRun;
  withWaves: SimRun[];
  headline: number;
};

/** The simulator's input from the festival content. */
export function simInput(
  content: Festival,
  span: { from: string; to: string } = SIM_SCENARIO,
): Omit<CrowdSimInput, 'nudges' | 'compliance'> {
  const startMs = Date.parse(span.from);
  const endMs = Date.parse(span.to);
  const stageZone = new Map(content.stages.map((s) => [s.id, s.zoneId]));
  const artist = new Map(content.artists.map((a) => [a.id, a]));
  const quests: PlannerQuest[] = content.quests.flatMap((q) =>
    // Crowd quests open by themselves when a zone is full; the evening without them is the baseline.
    q.phase === 'festival' && q.location.kind === 'zone' && !q.whenCrowded
      ? [
          {
            questId: q.id,
            zoneId: q.location.zoneId,
            points: q.points,
            durationMin: q.durationMin,
            tags: q.tags,
            ...(q.brandId ? { brandId: q.brandId } : {}),
            ...(q.artistId ? { artistId: q.artistId } : {}),
            ...(q.window ? { windowStartMs: Date.parse(q.window.start), windowEndMs: Date.parse(q.window.end) } : {}),
          },
        ]
      : [],
  );
  return {
    seed: SIM_SCENARIO.seed,
    startMs,
    endMs,
    zones: content.zones.map((z) => ({ id: z.id, capacity: z.capacity, hangout: SIM_SCENARIO.hangout[z.id] ?? 0 })),
    walk: content.walkMinutes,
    sets: content.concerts
      .filter((c) => Date.parse(c.end) > startMs && Date.parse(c.start) < endMs)
      .map((c) => ({
        setId: c.id,
        artistId: c.artistId,
        genres: artist.get(c.artistId)?.genres ?? [],
        stageZoneId: stageZone.get(c.stageId) ?? '',
        startMs: Date.parse(c.start),
        endMs: Date.parse(c.end),
        popularity: c.popularity,
      })),
    quests,
    stands: content.stations.flatMap((s) => (s.zoneId && s.brandId ? [{ zoneId: s.zoneId, brandId: s.brandId }] : [])),
    focus: SIM_SCENARIO.focus,
  };
}

/** The baseline and the three hypotheses, from one content version and seed. */
export function simReport(content: Festival): SimReport {
  const input = simInput(content);
  const stageZones = new Set(content.stages.map((s) => s.zoneId));
  const zoneName = (id: string) => content.zones.find((z) => z.id === id)?.name ?? id;
  const betweenSets = content.zones.filter((z) => !stageZones.has(z.id)).map((z) => z.id);
  const view = (compliance: number, r: CrowdSimResult): SimRun => {
    const sum = (keep: (zoneId: string) => boolean) =>
      Object.entries(r.minutesOver85ByZone).reduce((total, [zoneId, min]) => total + (keep(zoneId) ? min : 0), 0);
    return {
      compliance,
      brandVisits: r.brandVisits,
      peak: { ...r.peak, name: zoneName(r.peak.zoneId) },
      minutesOver85BetweenSets: sum((id) => !stageZones.has(id)),
      minutesOver85AtStages: sum((id) => stageZones.has(id)),
      newFans: r.newFans,
      notified: r.notified,
      started: r.started,
    };
  };
  const baseline = view(0, simulateEvening({ ...input, nudges: false, compliance: 0 }));
  const withWaves = SIM_SCENARIO.compliances.map((c) => view(c, simulateEvening({ ...input, nudges: true, compliance: c })));
  return {
    label: 'SIMULATION',
    assumptions: {
      from: SIM_SCENARIO.from,
      to: SIM_SCENARIO.to,
      seed: SIM_SCENARIO.seed,
      agents: CROWD_SIM.agents,
      attendance: CROWD_SIM.attendance,
      adoption: CROWD_SIM.adoption,
      firstWaveStartRate: CROWD_SIM.firstWaveStartRate,
      placesPerWave: CROWD_SIM.placesPerWave,
      waveEveryMin: CROWD_SIM.waveEveryMin,
    },
    focusArtist: content.artists.find((a) => a.id === SIM_SCENARIO.focus.artistId)?.name ?? SIM_SCENARIO.focus.artistId,
    betweenSetsZones: betweenSets.map(zoneName),
    baseline,
    withWaves,
    headline: SIM_SCENARIO.headline,
  };
}

// The simulation is pure: one run per content version (the seed is fixed).
let cached: { key: string; report: SimReport } | null = null;

function requireOrganizer(actor: Actor): void {
  if (actor.kind !== 'organizer') throw new DomainError('forbidden', 'Only the organizer can run the simulator');
}

export const queries = {
  report: (_state, ctx, actor) => {
    requireOrganizer(actor);
    const key = JSON.stringify(simInput(ctx.content));
    if (cached?.key !== key) cached = { key, report: simReport(ctx.content) };
    return cached.report;
  },
} satisfies Record<string, Query<any, any>>;

export const commands = {} satisfies Record<string, Command<any, any>>;
