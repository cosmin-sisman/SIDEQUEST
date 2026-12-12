import type { Actor, Festival, Quest, StoredEvent } from '@sidequest/contracts';
import { signStationToken } from '@sidequest/engine';
import { describe, expect, test } from 'vitest';
import { award, stationSecret } from './checkin';
import { createApp, type Deps } from './kernel';
import { createMemoryLog } from './memory-log';

// Scenario C and D10–D14, on invented data: Pulse in zone D (30% → 2×), the forest stage in F,
// a full zone E. The kernel seeds the clock at Saturday 21:20 festival time.

const quest = (q: Partial<Quest> & Pick<Quest, 'id' | 'title' | 'points'>): Quest => ({
  phase: 'festival',
  type: 'visit',
  brandId: null,
  artistId: null,
  description: '',
  location: { kind: 'zone', zoneId: 'D' },
  stationId: null,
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
    { id: 'E', name: 'Food court', capacity: 1000, baseRho: 0.9 },
    { id: 'F', name: 'Forest', capacity: 1000, baseRho: 0.25 },
  ],
  stages: [{ id: 'forest', name: 'Forest Stage', zoneId: 'F' }],
  stations: [
    { id: 'st-pulse', name: 'Pulse stand', zoneId: 'D', brandId: 'b-pulse' },
    { id: 'st-food', name: 'Taco stand', zoneId: 'E', brandId: null },
    { id: 'st-forest', name: 'Forest stage', zoneId: 'F', brandId: null },
  ],
  brands: [],
  artists: [{ id: 'a-ostra', name: 'Ostra', genres: [] }],
  concerts: [
    { id: 'c-ostra', artistId: 'a-ostra', stageId: 'forest', start: '2027-07-10T21:00:00+03:00', end: '2027-07-10T22:00:00+03:00' },
  ] as Festival['concerts'],
  quests: [
    quest({ id: 'q-smoothie', title: 'Smoothie at Pulse', points: 40, stationId: 'st-pulse', chainId: 'ch-sat', rewardId: 'r-smoothie' }),
    quest({ id: 'q-taco', title: 'Taco', points: 40, stationId: 'st-food', location: { kind: 'zone', zoneId: 'E' } }),
    quest({
      id: 'q-ostra',
      title: "Be at Ostra's set",
      points: 120,
      stationId: 'st-forest',
      location: { kind: 'zone', zoneId: 'F' },
      window: { start: '2027-07-10T21:00:00+03:00', end: '2027-07-10T22:00:00+03:00' },
      chainId: 'ch-sat',
    }),
    quest({ id: 'q-3', title: 'Third', points: 10, verification: 'self', chainId: 'ch-sat' }),
    quest({ id: 'q-4', title: 'Fourth', points: 10, verification: 'self', chainId: 'ch-sat' }),
  ],
  rewards: [
    { id: 'r-smoothie', name: 'Free smoothie', description: '', kind: 'claim', stock: 400, brandId: null },
    { id: 'r-wristband', name: 'Wristband', description: '', kind: 'claim', stock: 10, brandId: null },
  ],
  chains: [{ id: 'ch-sat', name: 'Saturday at Aurora', phase: 'festival', rewardId: 'r-wristband' }],
  walkMinutes: {},
};

const SECRET = 'test-secret';
const REAL_START = Date.parse('2026-12-12T15:00:00Z');
const mara: Actor = { kind: 'fan', id: 'f-mara' };
const staff: Actor = { kind: 'staff', id: 'st-pulse' };

function setup(extra: StoredEvent[] = []) {
  const clock = { now: REAL_START };
  let id = 0;
  const joined: StoredEvent = {
    seq: 1,
    at: new Date(REAL_START).toISOString(),
    type: 'fan_joined',
    actor: mara,
    payload: { fanId: 'f-mara', nickname: 'Mara', tokenHash: 'hash' },
  };
  const seeded = [clockAt('2027-07-10T21:20:00+03:00'), joined, ...extra];
  const log = createMemoryLog(seeded.map((e, i) => ({ ...e, seq: i + 1 })));
  const deps: Deps = { log, content, secret: SECRET, now: () => clock.now, newId: () => `id-${++id}` };
  const app = createApp(deps);
  const tokenFor = async (stationId: string, atMs = clock.now) =>
    (await signStationToken(stationId, stationSecret(SECRET, stationId), atMs)).token;
  return { app, clock, log, tokenFor };
}

const clockAt = (festivalTime: string): StoredEvent => ({
  seq: 0,
  at: new Date(REAL_START).toISOString(),
  type: 'clock_set',
  actor: { kind: 'organizer' },
  payload: { festivalTime, speed: 1 },
});

describe('scan', () => {
  test('pays 40 × 2 at Pulse, advances the chain and unlocks the smoothie (C4, D10)', async () => {
    const { app, tokenFor } = setup();
    const result = await app.checkin.scan(mara, { token: await tokenFor('st-pulse') });
    expect(result).toEqual({
      questId: 'q-smoothie',
      stationId: 'st-pulse',
      pointsAwarded: 80,
      multiplier: 2,
      totalPoints: 80,
      chainProgress: { chainId: 'ch-sat', done: 1, total: 4 },
      rewardUnlocked: { rewardId: 'r-smoothie', name: 'Free smoothie' },
      fraudFlag: null,
    });
    const state = await app.state();
    expect(state.checkin.completions).toHaveLength(1);
  });

  test('refuses a second scan at the same station and records the refusal', async () => {
    const { app, log, tokenFor } = setup();
    await app.checkin.scan(mara, { token: await tokenFor('st-pulse') });
    await expect(app.checkin.scan(mara, { token: await tokenFor('st-pulse') })).rejects.toMatchObject({ code: 'already_done' });
    const rejected = (await log.all()).filter((e) => e.type === 'checkin_rejected');
    expect(rejected.map((e) => e.payload)).toEqual([
      { fanId: 'f-mara', stationId: 'st-pulse', questId: 'q-smoothie', reason: 'already_done' },
    ]);
  });

  test('accepts a token in the next window and refuses one two rotations old (C6)', async () => {
    const { app, clock, tokenFor } = setup();
    const token = await tokenFor('st-pulse', REAL_START - (REAL_START % 20_000));
    clock.now = REAL_START - (REAL_START % 20_000) + 40_000;
    await expect(app.checkin.scan(mara, { token })).rejects.toMatchObject({ code: 'invalid_token' });
    clock.now -= 20_000;
    await expect(app.checkin.scan(mara, { token })).resolves.toMatchObject({ pointsAwarded: 80 });
  });

  test('refuses a token with a changed signature or an unknown station', async () => {
    const { app, tokenFor } = setup();
    const token = await tokenFor('st-pulse');
    await expect(app.checkin.scan(mara, { token: token.replace('st-pulse', 'st-food') })).rejects.toMatchObject({ code: 'invalid_token' });
    await expect(app.checkin.scan(mara, { token: token.replace('st-pulse', 'st-nowhere') })).rejects.toMatchObject({ code: 'invalid_token' });
  });

  test("pays 120 at the forest stage during Ostra's set: the stage zone is not free (D13)", async () => {
    const { app, tokenFor } = setup();
    await app.checkin.scan(mara, { token: await tokenFor('st-pulse') });
    const result = await app.checkin.scan(mara, { token: await tokenFor('st-forest') });
    expect(result).toMatchObject({ pointsAwarded: 120, multiplier: 1, totalPoints: 200, chainProgress: { done: 2, total: 4 } });
    expect(result.rewardUnlocked).toBeNull();
  });

  test('refuses the stage quest before the set starts', async () => {
    const { app, tokenFor } = setup([clockAt('2027-07-10T20:30:00+03:00')]);
    await expect(app.checkin.scan(mara, { token: await tokenFor('st-forest') })).rejects.toMatchObject({ code: 'outside_window' });
  });

  test('pauses a zone over 85%', async () => {
    const { app, tokenFor } = setup();
    await expect(app.checkin.scan(mara, { token: await tokenFor('st-food') })).rejects.toMatchObject({ code: 'quest_paused' });
  });

  test('needs a fan', async () => {
    const { app, tokenFor } = setup();
    await expect(app.checkin.scan(staff, { token: await tokenFor('st-pulse') })).rejects.toMatchObject({ code: 'unauthorized' });
  });
});

describe('code', () => {
  test('checks in with the 6-character code instead of the QR (D14)', async () => {
    const { app } = setup();
    const view = await app.checkin.station(staff, { stationId: 'st-pulse' });
    const result = await app.checkin.code(mara, { code: view.code.toLowerCase() });
    expect(result).toMatchObject({ questId: 'q-smoothie', pointsAwarded: 80 });
  });

  test('refuses a code no station shows', async () => {
    const { app } = setup();
    await expect(app.checkin.code(mara, { code: 'ZZZZZZ' })).rejects.toMatchObject({ code: 'invalid_token' });
  });
});

describe('rewards', () => {
  test('claims the smoothie, redeems it once and leaves 399 (C5, D11)', async () => {
    const { app, tokenFor } = setup();
    await expect(app.checkin.claimReward(mara, { rewardId: 'r-smoothie' })).rejects.toMatchObject({ code: 'reward_locked' });
    await app.checkin.scan(mara, { token: await tokenFor('st-pulse') });

    const { code } = await app.checkin.claimReward(mara, { rewardId: 'r-smoothie' });
    expect(code).toMatch(/^[2-9A-HJ-NP-Z]{6}$/);
    await expect(app.checkin.claimReward(mara, { rewardId: 'r-smoothie' })).rejects.toMatchObject({ code: 'already_claimed' });

    const redeemed = await app.checkin.redeemReward(staff, { code });
    expect(redeemed).toMatchObject({ rewardId: 'r-smoothie', rewardName: 'Free smoothie', nickname: 'Mara', stockLeft: 399 });
    await expect(app.checkin.redeemReward(staff, { code })).rejects.toMatchObject({
      code: 'code_used',
      message: 'The code was already used (Free smoothie).',
    });
    await expect(app.checkin.redeemReward(mara, { code })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.checkin.redeemReward({ kind: 'brand', id: 'b-pulse' }, { code })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.checkin.redeemReward(staff, { code: 'ZZZZZZ' })).rejects.toMatchObject({ code: 'not_found' });
  });

  test("shows each reward's status, stock and chain progress", async () => {
    const { app, tokenFor } = setup();
    await app.checkin.scan(mara, { token: await tokenFor('st-pulse') });
    const views = await app.checkin.rewards(mara, undefined);
    expect(views.map((r) => [r.id, r.status, r.stockLeft, r.chain?.done ?? null])).toEqual([
      ['r-smoothie', 'unlocked', 400, null],
      ['r-wristband', 'locked', 10, 1],
    ]);
  });

  test('unlocks the chain reward when its last quest is done', async () => {
    const { app, clock, log, tokenFor } = setup();
    await app.checkin.scan(mara, { token: await tokenFor('st-pulse') });
    await app.checkin.scan(mara, { token: await tokenFor('st-forest') });

    // The two self-confirmed quests, through award, as the fan slice calls it.
    const state = await app.state();
    const ctx = { content, secret: SECRET, newId: () => 'x', nowMs: clock.now, canMail: false, festivalNowMs: Date.parse('2027-07-10T21:20:00+03:00') };
    const events = [...award(state, ctx, 'f-mara', 'q-3', 'self'), ...award(state, ctx, 'f-mara', 'q-4', 'self')];
    expect(events.map((e) => [e.type, e.payload.method, e.payload.pointsAwarded])).toEqual([
      ['quest_completed', 'self', 20],
      ['quest_completed', 'self', 20],
    ]);
    await log.append(events, clock.now);

    const views = await app.checkin.rewards(mara, undefined);
    expect(views.find((r) => r.id === 'r-wristband')).toMatchObject({ status: 'unlocked', chain: { done: 4, total: 4 } });
  });
});

describe('station', () => {
  test('shows the QR link, the code, the seconds left and the last check-ins, without names', async () => {
    const { app, tokenFor } = setup();
    await app.checkin.scan(mara, { token: await tokenFor('st-pulse') });
    const view = await app.checkin.station(staff, { stationId: 'st-pulse' });
    expect(view.url).toMatch(/^\/c\/st-pulse\.\d+\.[\w-]{12}$/);
    expect(view.code).toHaveLength(6);
    expect(view.expiresInSec).toBeGreaterThan(0);
    expect(view.expiresInSec).toBeLessThanOrEqual(20);
    expect(view).toMatchObject({ questId: 'q-smoothie', questTitle: 'Smoothie at Pulse' });
    expect(view.recentCheckins).toEqual([{ questId: 'q-smoothie', festivalTime: '2027-07-10T18:20:00.000Z', pointsAwarded: 80 }]);
  });
});
