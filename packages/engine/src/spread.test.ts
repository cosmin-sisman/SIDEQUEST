import { expect, test } from 'vitest';
import { FILL_UP_TO, REOPEN_AT, spreadCrowd } from './spread';

const zones = [
  { zoneId: 'C', capacity: 6000, rho: 0.95 },
  { zoneId: 'D', capacity: 1000, rho: 0.3 },
  { zoneId: 'E', capacity: 1500, rho: 0.35 },
  { zoneId: 'A', capacity: 3000, rho: 0.3 },
];

test('a full zone reopens, nobody is lost and no other zone fills up', () => {
  const { people, oneIn, rhoAfter } = spreadCrowd(zones);
  expect(people).toBe(900);
  expect(oneIn).toBe(6);
  expect(rhoAfter.C).toBeCloseTo(REOPEN_AT, 9);
  const total = (rho: (z: (typeof zones)[number]) => number) => zones.reduce((sum, z) => sum + rho(z) * z.capacity, 0);
  expect(total((z) => rhoAfter[z.zoneId]!)).toBeCloseTo(total((z) => z.rho), 6);
  for (const id of ['A', 'D', 'E']) expect(rhoAfter[id]).toBeLessThanOrEqual(FILL_UP_TO);
});

test('with no zone full, nothing moves', () => {
  const calm = zones.map((z) => ({ ...z, rho: 0.3 }));
  expect(spreadCrowd(calm)).toEqual({ people: 0, oneIn: null, rhoAfter: { C: 0.3, D: 0.3, E: 0.3, A: 0.3 } });
});
