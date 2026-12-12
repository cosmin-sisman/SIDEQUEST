import { FraudDecideRequest, type Actor, type Festival, type Quest, type StoredEvent } from '@sidequest/contracts';
import { signStationToken } from '@sidequest/engine';
import { describe, expect, test } from 'vitest';
import { points, stationSecret } from './checkin';
import { createApp, type Deps } from './kernel';
import { createMemoryLog } from './memory-log';

// Scenario B16 on invented data: the Pulse stand in zone D, the forest stage in F, 6 minutes'
// walk apart. The clock runs at 1×, so a real minute is a festival minute.

const quest = (q: Partial<Quest> & Pick<Quest, 'id' | 'title' | 'points' | 'stationId'>): Quest => ({
  phase: 'festival',
  type: 'visit',
  brandId: null,
  artistId: null,
  description: '',
  location: { kind: 'zone', zoneId: 'D' },
  durationMin: 5,
  tags: [],
  window: null,
  stock: null,
  minAge: 0,
  verification: 'rotating_qr',
  verificationTarget: null,
  chainId: null,
  rewardId: null,
  ...q,
});

const content: Festival = {
  id: 'test-fest',
  name: 'Test Fest',
  timezone: 'Europe/Bucharest',
  days: ['2027-07-10'],
  demoOpensAt: '2027-07-10T21:20:00+03:00',
  zones: [
    { id: 'D', name: 'Pulse zone', capacity: 1000, baseRho: 0.3 },
    { id: 'E', name: 'Food court', capacity: 1000, baseRho: 0.3 },
    { id: 'F', name: 'Forest', capacity: 1000, baseRho: 0.3 },
  ],
  stages: [{ id: 'forest', name: 'Forest Stage', zoneId: 'F' }],
  stations: [
    { id: 'st-pulse', name: 'Pulse stand', zoneId: 'D', brandId: null },
    { id: 'st-food', name: 'Food stand', zoneId: 'E', brandId: null },
    { id: 'st-forest', name: 'Forest Stage QR', zoneId: 'F', brandId: null },
  ],
  brands: [],
  artists: [],
  concerts: [],
  quests: [
    quest({ id: 'q-pulse', title: 'Pulse', points: 40, stationId: 'st-pulse' }),
    quest({ id: 'q-food', title: 'Food', points: 30, stationId: 'st-food', location: { kind: 'zone', zoneId: 'E' } }),
    quest({ id: 'q-forest', title: 'Forest', points: 60, stationId: 'st-forest', location: { kind: 'zone', zoneId: 'F' } }),
  ],
  rewards: [],
  chains: [],
  walkMinutes: { D: { D: 0, E: 2, F: 6 }, E: { D: 2, E: 0, F: 6 }, F: { D: 6, E: 6, F: 0 } },
};

const SECRET = 'test-secret';
const REAL_START = Date.parse('2026-12-12T15:00:00Z');
const MIN = 60_000;
const mara: Actor = { kind: 'fan', id: 'f-mara' };
const organizer: Actor = { kind: 'organizer' };

function setup() {
  const clock = { now: REAL_START };
  let id = 0;
  const seeded: StoredEvent[] = [
    {
      seq: 1,
      at: new Date(REAL_START).toISOString(),
      type: 'clock_set',
      actor: organizer,
      payload: { festivalTime: '2027-07-10T21:20:00+03:00', speed: 1 },
    },
    {
      seq: 2,
      at: new Date(REAL_START).toISOString(),
      type: 'fan_joined',
      actor: mara,
      payload: { fanId: 'f-mara', nickname: 'Mara', tokenHash: 'hash' },
    },
  ];
  const deps: Deps = { log: createMemoryLog(seeded), content, secret: SECRET, now: () => clock.now, newId: () => `id-${++id}` };
  const app = createApp(deps);
  /** Mara scans the station `minutesLater` after the previous step. */
  const scanAt = async (stationId: string, minutesLater: number) => {
    clock.now += minutesLater * MIN;
    const { token } = await signStationToken(stationId, stationSecret(SECRET, stationId), clock.now);
    return app.checkin.scan(mara, { token });
  };
  const pauseClock = () => app.org.setClock(organizer, { festivalTime: '2027-07-10T21:20:00+03:00', speed: 0 });
  return { app, scanAt, pauseClock };
}

describe('impossible travel (B16)', () => {
  test('Pulse then the forest stage one minute apart (6-minute walk) is one flag; the points stay', async () => {
    const { app, scanAt } = setup();
    const pulse = await scanAt('st-pulse', 0);
    const forest = await scanAt('st-forest', 1);

    const flags = await app.fraud.flags(organizer, undefined);
    expect(flags).toEqual([
      {
        flagId: expect.any(String),
        kind: 'impossible_travel',
        fanId: 'f-mara',
        nickname: 'Mara',
        from: { stationId: 'st-pulse', name: 'Pulse stand', festivalTime: '2027-07-10T18:20:00.000Z' },
        to: { stationId: 'st-forest', name: 'Forest Stage QR', festivalTime: '2027-07-10T18:21:00.000Z' },
        minutesApart: 1,
        walkMinutes: 6,
        points: forest.pointsAwarded,
        decision: null,
      },
    ]);
    expect(points(await app.state(), 'f-mara')).toBe(pulse.pointsAwarded + forest.pointsAwarded);
    expect((await app.campaign.overview(organizer, undefined)).fraudFlags).toBe(1);
  });

  test('"Cancel points" with a reason takes the award back and closes the flag', async () => {
    const { app, scanAt } = setup();
    const pulse = await scanAt('st-pulse', 0);
    await scanAt('st-forest', 1);
    const [flag] = await app.fraud.flags(organizer, undefined);

    const decided = await app.fraud.decide(organizer, { flagId: flag!.flagId, action: 'cancel', reason: 'Two stations in one minute' });

    expect(decided.decision).toEqual({ action: 'cancel', reason: 'Two stations in one minute', decidedAt: '2027-07-10T18:21:00.000Z' });
    expect(points(await app.state(), 'f-mara')).toBe(pulse.pointsAwarded);
    expect((await app.campaign.overview(organizer, undefined)).fraudFlags).toBe(0);
    await expect(app.fraud.decide(organizer, { flagId: flag!.flagId, action: 'ignore' })).rejects.toMatchObject({ code: 'bad_request' });
  });

  test('"Ignore" keeps the points', async () => {
    const { app, scanAt } = setup();
    const pulse = await scanAt('st-pulse', 0);
    const forest = await scanAt('st-forest', 1);
    const [flag] = await app.fraud.flags(organizer, undefined);

    await app.fraud.decide(organizer, { flagId: flag!.flagId, action: 'ignore' });

    expect(points(await app.state(), 'f-mara')).toBe(pulse.pointsAwarded + forest.pointsAwarded);
    expect((await app.fraud.flags(organizer, undefined))[0]!.decision).toMatchObject({ action: 'ignore', reason: null });
  });

  test('a walk that takes at least the walking time is not flagged', async () => {
    const { app, scanAt } = setup();
    await scanAt('st-pulse', 0);
    await scanAt('st-food', 2);
    await scanAt('st-forest', 6);
    expect(await app.fraud.flags(organizer, undefined)).toEqual([]);
  });

  test('with the festival clock paused, real minutes still count as walking time', async () => {
    const { app, scanAt, pauseClock } = setup();
    await pauseClock();
    await scanAt('st-pulse', 0);
    await scanAt('st-forest', 7);
    expect(await app.fraud.flags(organizer, undefined)).toEqual([]);
    await scanAt('st-food', 1);
    expect(await app.fraud.flags(organizer, undefined)).toMatchObject([{ minutesApart: 1, walkMinutes: 6 }]);
  });

  test('only the organizer sees and decides flags', async () => {
    const { app } = setup();
    await expect(app.fraud.flags(mara, undefined)).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.fraud.decide({ kind: 'staff', id: 'st-pulse' }, { flagId: 'x', action: 'ignore' })).rejects.toMatchObject({ code: 'forbidden' });
  });

  test('the route refuses "Cancel points" without a reason', () => {
    expect(FraudDecideRequest.safeParse({ action: 'cancel' }).success).toBe(false);
    expect(FraudDecideRequest.safeParse({ action: 'cancel', reason: '  ' }).success).toBe(false);
    expect(FraudDecideRequest.safeParse({ action: 'ignore' }).success).toBe(true);
  });
});
