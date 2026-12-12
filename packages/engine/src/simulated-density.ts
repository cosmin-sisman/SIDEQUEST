/**
 * A simple simulated density for the demo console, labelled "SIMULATION" wherever it is shown
 * (specification §7.1, F12 P0 "a base density"). The specification gives no formula: this one
 * was decided by the orchestrator on 2026-12-12 and is calibrated on the Saturday 21:20 demo.
 *
 *   ρ(zone) = base(zone) + peakRise × popularity × ramp
 *   ramp    = 0 until 30 min before a set at the zone's stage, rising linearly to 1 at its start,
 *             1 while it plays, 0 once it ends
 *
 * With several sets at one zone, the largest rise counts.
 */

export const SIMULATED_DENSITY = {
  rampMin: 30,
  peakRise: 0.4,
} as const;

export interface SimulatedSet {
  stageZoneId: string;
  startMs: number;
  endMs: number;
  /** 0–1: how much of the festival the artist draws. */
  popularity: number;
}

export interface SimulatedDensityInput {
  nowMs: number;
  /** Density per zone with nothing playing. Only these zones are returned. */
  baseByZone: Readonly<Record<string, number>>;
  sets: readonly SimulatedSet[];
}

const MS_PER_MIN = 60_000;

function ramp(set: SimulatedSet, nowMs: number): number {
  if (nowMs >= set.endMs) return 0;
  if (nowMs >= set.startMs) return 1;
  const minutesBefore = (set.startMs - nowMs) / MS_PER_MIN;
  return minutesBefore >= SIMULATED_DENSITY.rampMin ? 0 : 1 - minutesBefore / SIMULATED_DENSITY.rampMin;
}

export function simulatedDensity({ nowMs, baseByZone, sets }: SimulatedDensityInput): Record<string, number> {
  const density: Record<string, number> = {};
  for (const [zoneId, base] of Object.entries(baseByZone)) {
    const rise = sets
      .filter((set) => set.stageZoneId === zoneId)
      .reduce((max, set) => Math.max(max, SIMULATED_DENSITY.peakRise * set.popularity * ramp(set, nowMs)), 0);
    density[zoneId] = base + rise;
  }
  return density;
}
