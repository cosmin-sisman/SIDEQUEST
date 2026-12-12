import { describe, expect, it } from 'vitest';
import { fixtureFestival } from './fan.fixture';
import { createApp, DomainError } from './kernel';
import { createMemoryLog } from './memory-log';

const REAL_NOW = Date.parse('2026-12-12T15:00:00Z');

function setup() {
  let n = 0;
  const app = createApp({
    log: createMemoryLog(),
    content: fixtureFestival,
    secret: 'test-secret',
    now: () => REAL_NOW,
    newId: () => `id${++n}`,
  });
  return app;
}

/** Mara (hip-hop, house, follows Nova Kairo), as in the demo scenarios. */
async function joinMara(app: ReturnType<typeof setup>) {
  const joined = await app.fan.join(
    { kind: 'fan' },
    { nickname: 'Mara', genres: ['hiphop', 'house'], artistIds: ['nova-kairo'], isAdult: true, consent: true, hashToken: (t) => `h:${t}` },
  );
  return { ...joined, actor: { kind: 'fan' as const, id: joined.fanId } };
}

const FIVE = ['c-mirko', 'c-ostra', 'c-nova', 'c-lumen-sat', 'c-lumen-sun'];

describe('fan slice', () => {
  it('joins with tastes and finds the fan by token hash', async () => {
    const app = setup();
    const mara = await joinMara(app);
    const me = await app.fan.me(mara.actor, undefined);
    expect(me).toMatchObject({ nickname: 'Mara', genres: ['hiphop', 'house'], artistIds: ['nova-kairo'], points: 0 });
    const { fan } = await import('./index');
    expect(fan.fanIdForTokenHash(await app.state(), `h:${mara.token}`)).toBe(mara.fanId);
  });

  it('refuses a request without a joined fan', async () => {
    const app = setup();
    await expect(app.fan.me({ kind: 'fan' }, undefined)).rejects.toMatchObject({ code: 'unauthorized' });
  });

  it('completes "Choose 5 concerts" once, when the schedule reaches five', async () => {
    const app = setup();
    const mara = await joinMara(app);

    const four = await app.fan.setSchedule(mara.actor, { concertIds: FIVE.slice(0, 4) });
    expect(four.completed).toBeNull();

    const five = await app.fan.setSchedule(mara.actor, { concertIds: FIVE });
    expect(five.completed).toMatchObject({ questId: 'q-schedule', pointsAwarded: 30, totalPoints: 30 });
    expect(five.completed?.chainProgress).toEqual({ chainId: 'road', done: 1, total: 3 });

    const again = await app.fan.setSchedule(mara.actor, { concertIds: [...FIVE].reverse() });
    expect(again.completed).toBeNull();
    expect((await app.fan.me(mara.actor, undefined)).points).toBe(30);
  });

  it('completes a self-confirmed quest once, and only that kind', async () => {
    const app = setup();
    const mara = await joinMara(app);

    const done = await app.fan.complete(mara.actor, { questId: 'q-listen-ostra' });
    expect(done).toMatchObject({ pointsAwarded: 20, chainProgress: { chainId: 'road', done: 1, total: 3 } });

    await expect(app.fan.complete(mara.actor, { questId: 'q-listen-ostra' })).rejects.toMatchObject({ code: 'already_done' });
    await expect(app.fan.complete(mara.actor, { questId: 'q-smoothie' })).rejects.toBeInstanceOf(DomainError);
  });

  it('plans Now for Mara in the food court at Saturday 21:20 (D6)', async () => {
    const app = setup();
    const mara = await joinMara(app);
    await app.fan.setSchedule(mara.actor, { concertIds: FIVE });

    const before = await app.fan.now(mara.actor, undefined);
    expect(before.zoneId).toBeNull();
    expect(before.items).toEqual([]);

    await app.fan.setZone(mara.actor, { zoneId: 'E', source: 'manual' });
    const now = await app.fan.now(mara.actor, undefined);

    expect(now.festivalTime).toBe('2027-07-10T18:20:00.000Z');
    expect(now.nextConcert).toMatchObject({ artistName: 'Nova Kairo', stageName: 'Main Stage', walkMin: 4 });
    expect(Date.parse(now.nextConcert!.start)).toBe(Date.parse('2027-07-10T22:00:00+03:00'));

    const byId = Object.fromEntries(now.items.map((i) => [i.questId, i]));
    expect(Object.keys(byId).sort()).toEqual(['q-ostra-set', 'q-smoothie', 'q-taco']);
    expect(byId['q-smoothie']).toMatchObject({ walkMin: 2, slackMin: 19 });
    expect(byId['q-ostra-set']).toMatchObject({ walkMin: 6, slackMin: 1 });
    expect(byId['q-taco']).toMatchObject({ walkMin: 3, slackMin: 14 });
    expect(byId['q-smoothie']!.reasons[0]).toBe('2 min walk, in time for Nova Kairo (22:00)');
  });

  it('lists quests by phase with their chains', async () => {
    const app = setup();
    const mara = await joinMara(app);
    await app.fan.complete(mara.actor, { questId: 'q-listen-ostra' });

    const pre = await app.fan.quests(mara.actor, { phase: 'pre' });
    expect(pre.map((q) => q.id)).toEqual(['q-schedule', 'q-volta-store', 'q-listen-ostra']);
    expect(pre.find((q) => q.id === 'q-listen-ostra')?.status).toBe('completed');

    const chains = await app.fan.chains(mara.actor, undefined);
    expect(chains.find((c) => c.chainId === 'road')).toMatchObject({ done: 1, total: 3, rewardName: 'Fast lane at the entrance' });
  });
});
