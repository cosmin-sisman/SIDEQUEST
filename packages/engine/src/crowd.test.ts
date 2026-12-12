import { describe, expect, it } from 'vitest';
import { crowdLevel } from './crowd';

// Specification §6.3 and §7.2: double points when ρ < 0.40, single when 0.40 ≤ ρ ≤ 0.85,
// the zone's quests pause when ρ > 0.85.
describe('crowdLevel', () => {
  it('pays double points in an empty or quiet zone', () => {
    expect(crowdLevel(0)).toEqual({ multiplier: 2, paused: false });
    expect(crowdLevel(0.39)).toEqual({ multiplier: 2, paused: false });
  });

  it('pays single points from exactly 40% density', () => {
    expect(crowdLevel(0.4)).toEqual({ multiplier: 1, paused: false });
    expect(crowdLevel(0.6)).toEqual({ multiplier: 1, paused: false });
  });

  it('keeps the zone open at exactly 85% density', () => {
    expect(crowdLevel(0.85)).toEqual({ multiplier: 1, paused: false });
  });

  it('pauses the zone above 85% density, past full included', () => {
    expect(crowdLevel(0.86)).toEqual({ multiplier: 1, paused: true });
    expect(crowdLevel(1.3)).toEqual({ multiplier: 1, paused: true });
  });
});
