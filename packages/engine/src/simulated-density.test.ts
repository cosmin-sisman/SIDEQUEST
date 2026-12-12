import { describe, expect, it } from 'vitest';
import { simulatedDensity, type SimulatedSet } from './simulated-density';

const MIN = 60_000;
const at = (hh: number, mm: number) => Date.UTC(2026, 6, 11, hh, mm);

const base = { A: 0.3, B: 0.35, C: 0.3, D: 0.3, E: 0.35, F: 0.25, G: 0.25 };
const ostra: SimulatedSet = { stageZoneId: 'F', startMs: at(21, 0), endMs: at(22, 0), popularity: 0.75 };
const vela: SimulatedSet = { stageZoneId: 'G', startMs: at(21, 30), endMs: at(22, 30), popularity: 0.6 };

describe('simulatedDensity', () => {
  it('gives the Saturday 21:20 demo densities', () => {
    const d = simulatedDensity({ nowMs: at(21, 20), baseByZone: base, sets: [ostra, vela] });
    // F: Ostra playing → 0.25 + 0.4 × 0.75 × 1 = 0.55.
    // G: Vela in 10 min → ramp 20/30 → 0.25 + 0.4 × 0.6 × 2/3 = 0.41.
    expect(d.F).toBeCloseTo(0.55, 9);
    expect(d.G).toBeCloseTo(0.41, 9);
    expect(d).toMatchObject({ A: 0.3, B: 0.35, C: 0.3, D: 0.3, E: 0.35 });
  });

  it('stays at the base until 30 minutes before a set', () => {
    expect(simulatedDensity({ nowMs: at(21, 0), baseByZone: base, sets: [vela] }).G).toBe(0.25);
  });

  it('reaches the full rise at the start and keeps it until the end', () => {
    // 0.25 + 0.4 × 0.6 = 0.49
    expect(simulatedDensity({ nowMs: at(21, 30), baseByZone: base, sets: [vela] }).G).toBeCloseTo(0.49, 9);
    expect(simulatedDensity({ nowMs: at(22, 30) - MIN, baseByZone: base, sets: [vela] }).G).toBeCloseTo(0.49, 9);
  });

  it('drops back to the base when the set ends', () => {
    expect(simulatedDensity({ nowMs: at(22, 30), baseByZone: base, sets: [vela] }).G).toBe(0.25);
  });

  it('counts the larger rise when two sets touch one zone', () => {
    const next: SimulatedSet = { stageZoneId: 'F', startMs: at(22, 0), endMs: at(23, 0), popularity: 1 };
    // 21:45: Ostra adds 0.3; the next set, 15 min away, adds 0.4 × 1 × 0.5 = 0.2.
    expect(simulatedDensity({ nowMs: at(21, 45), baseByZone: base, sets: [ostra, next] }).F).toBeCloseTo(0.55, 9);
  });

  it('returns only the zones that have a base', () => {
    const d = simulatedDensity({ nowMs: at(21, 20), baseByZone: { F: 0.25 }, sets: [ostra, vela] });
    expect(Object.keys(d)).toEqual(['F']);
  });
});
