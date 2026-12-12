import type { Actor } from '@sidequest/contracts';
import { aurora } from '@sidequest/content';
import { describe, expect, it } from 'vitest';
import { createApp, DomainError, type Deps } from './kernel';
import { createMemoryLog } from './memory-log';

const organizer: Actor = { kind: 'organizer' };
const fan: Actor = { kind: 'fan', id: 'f-1' };
const REAL_START = Date.parse('2026-12-12T15:00:00Z');

function makeApp() {
  const clock = { now: REAL_START };
  let id = 0;
  const deps: Deps = { log: createMemoryLog(), content: aurora, secret: 's', now: () => clock.now, newId: () => `id-${++id}` };
  return { app: createApp(deps), clock };
}

const rhoOf = async (app: ReturnType<typeof makeApp>['app']) =>
  Object.fromEntries((await app.org.density(organizer, undefined)).map((d) => [d.zoneId, Number(d.rho.toFixed(2))]));

describe('org', () => {
  it('opens at Saturday 21:20 with the simulated densities of scenario B9', async () => {
    const { app } = makeApp();
    expect(Date.parse((await app.org.clock(organizer, undefined)).festivalTime)).toBe(Date.parse(aurora.demoOpensAt));
    expect(await rhoOf(app)).toEqual({ A: 0.3, B: 0.35, C: 0.3, D: 0.3, E: 0.35, F: 0.55, G: 0.41 });
  });

  it('pauses festival time at speed 0 and runs again from the same moment', async () => {
    const { app, clock } = makeApp();
    const festivalTime = async () => Date.parse((await app.org.clock(organizer, undefined)).festivalTime);
    expect(await festivalTime()).toBe(Date.parse(aurora.demoOpensAt));
    clock.now += 60_000;
    const paused = await app.org.setClock(organizer, { speed: 0 });
    expect(paused.speed).toBe(0);
    const frozen = await festivalTime();
    expect(frozen).toBe(Date.parse(aurora.demoOpensAt) + 60_000);

    clock.now += 10 * 60_000;
    expect(await festivalTime()).toBe(frozen);

    await app.org.setClock(organizer, { speed: 1 });
    clock.now += 60_000;
    expect(await festivalTime()).toBe(frozen + 60_000);
    await expect(app.org.setClock(organizer, { speed: 0.5 })).rejects.toMatchObject({ code: 'bad_request' });
  });

  it('fills, empties and returns a zone to the simulation (B10)', async () => {
    const { app } = makeApp();
    const filled = await app.org.setZoneDensity(organizer, { zoneId: 'B', rho: 0.95 });
    expect(filled).toMatchObject({ zoneId: 'B', rho: 0.95, count: 1140, overridden: true });
    await app.org.setZoneDensity(organizer, { zoneId: 'D', rho: 0.1 });
    expect(await rhoOf(app)).toMatchObject({ B: 0.95, D: 0.1 });
    await app.org.setZoneDensity(organizer, { zoneId: 'B', rho: null });
    expect(await rhoOf(app)).toMatchObject({ B: 0.35, D: 0.1 });
  });

  it('moves Nova Kairo by 30 minutes in the festival view (B14)', async () => {
    const { app } = makeApp();
    await app.org.moveConcert(organizer, { concertId: 's-08', start: '2027-07-10T22:30:00+03:00', end: '2027-07-11T00:00:00+03:00' });
    const festival = await app.org.festival(organizer, undefined);
    expect(festival.concerts.find((c) => c.id === 's-08')).toMatchObject({ start: '2027-07-10T22:30:00+03:00' });
    expect(festival.concerts).toHaveLength(16);
  });

  it('jumps the clock to a preset and runs it at 10× (B8)', async () => {
    const { app, clock } = makeApp();
    await app.org.setClock(organizer, { festivalTime: '2027-07-10T18:00:00+03:00' });
    await app.org.setClock(organizer, { speed: 10 });
    clock.now += 60_000; // one real minute
    const now = await app.org.clock(organizer, undefined);
    expect(now.speed).toBe(10);
    expect(Date.parse(now.festivalTime)).toBe(Date.parse('2027-07-10T18:10:00+03:00'));
  });

  it('refuses console commands from a fan and unknown ids', async () => {
    const { app } = makeApp();
    await expect(app.org.setClock(fan, { speed: 10 })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.org.moveConcert(organizer, { concertId: 's-99', start: '2027-07-10T22:30:00+03:00', end: '2027-07-10T23:00:00+03:00' })).rejects.toBeInstanceOf(DomainError);
  });
});
