import { describe, expect, test } from 'vitest';
import { simulateEvening, type CrowdSimInput } from './crowd-sim';

// A tiny invented evening: a stage (S) next to a small stand zone (P) and a quiet food zone (Q).
const START = Date.parse('2027-07-10T18:00:00+03:00');
const min = (m: number) => START + m * 60_000;

const evening = (over: Partial<CrowdSimInput> = {}): CrowdSimInput => ({
  seed: 7,
  startMs: START,
  endMs: min(120),
  zones: [
    { id: 'S', capacity: 400, hangout: 0.1 },
    { id: 'P', capacity: 100, hangout: 2 },
    { id: 'Q', capacity: 300, hangout: 1 },
  ],
  walk: { S: { S: 0, P: 2, Q: 4 }, P: { P: 0, Q: 3 }, Q: { Q: 0 } },
  sets: [
    { setId: 'a', artistId: 'x', genres: ['house'], stageZoneId: 'S', startMs: min(0), endMs: min(40), popularity: 0.8 },
    { setId: 'b', artistId: 'y', genres: ['hiphop'], stageZoneId: 'S', startMs: min(80), endMs: min(120), popularity: 0.6 },
  ],
  quests: [{ questId: 'q-food', zoneId: 'Q', points: 50, durationMin: 5, tags: ['house'], brandId: 'food' }],
  stands: [{ zoneId: 'P', brandId: 'drinks' }],
  focus: { artistId: 'y', genre: 'hiphop' },
  nudges: false,
  compliance: 0,
  agents: 300,
  attendance: 600,
  ...over,
});

describe('simulateEvening', () => {
  test('is deterministic for a seed and changes with it', () => {
    expect(simulateEvening(evening())).toEqual(simulateEvening(evening()));
    expect(simulateEvening(evening({ seed: 8 }))).not.toEqual(simulateEvening(evening()));
  });

  test('sends no notification without nudges, and never fills a zone past capacity', () => {
    const result = simulateEvening(evening());
    expect(result.notified).toBe(0);
    expect(result.started).toBe(0);
    expect(result.peak.rho).toBeLessThanOrEqual(1);
  });

  // Not asserted: fewer crowded minutes. In a zone with more demand than room, a place a nudge
  // frees is refilled by someone without the app; the Aurora numbers (domain sim.test) show both.
  test('with nudges, followers do the quest: more visits to its brand', () => {
    const without = simulateEvening(evening());
    const withNudges = simulateEvening(evening({ nudges: true, compliance: 0.6, adoption: 1 }));
    expect(withNudges.started).toBeGreaterThan(0);
    expect(withNudges.visitsByBrand.food ?? 0).toBeGreaterThan(without.visitsByBrand.food ?? 0);
  });
});
