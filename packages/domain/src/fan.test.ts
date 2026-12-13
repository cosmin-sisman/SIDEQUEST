import { aurora } from '@sidequest/content';
import { describe, expect, it } from 'vitest';
import { createApp, DomainError } from './kernel';
import { createMemoryLog } from './memory-log';

const REAL_NOW = Date.parse('2026-12-12T15:00:00Z');

function setup() {
  let n = 0;
  return createApp({
    log: createMemoryLog(),
    content: aurora,
    secret: 'test-secret',
    now: () => REAL_NOW,
    newId: () => `id-${++n}`,
  });
}

/** Mara (hip-hop, house, follows Nova Kairo), as in the demo scenarios. */
async function joinMara(app: ReturnType<typeof setup>) {
  const joined = await app.session.join(
    { kind: 'fan' },
    { nickname: 'Mara', genres: ['hiphop', 'house'], artistIds: ['nova-kairo'], isAdult: true },
  );
  return { kind: 'fan' as const, id: joined.fan.id };
}

/** Mirko Sol, Ostra, Nova Kairo, Lumen Saturday and Lumen Sunday (D2). */
const FIVE = ['s-05', 's-06', 's-08', 's-09', 's-16'];

describe('fan slice', () => {
  it('refuses a fan that never joined', async () => {
    const app = setup();
    await expect(app.fan.now({ kind: 'fan', id: 'nobody' }, undefined)).rejects.toMatchObject({ code: 'unauthorized' });
  });

  it('completes "Choose your 5 concerts" once, when the schedule reaches five (D2)', async () => {
    const app = setup();
    const mara = await joinMara(app);

    expect((await app.fan.setSchedule(mara, { concertIds: FIVE.slice(0, 4) })).completed).toBeNull();

    const five = await app.fan.setSchedule(mara, { concertIds: FIVE });
    expect(five.completed).toMatchObject({ questId: 'q-five-sets', pointsAwarded: 30, totalPoints: 30 });
    expect(five.completed?.chainProgress).toMatchObject({ done: 1, total: 3 });

    expect((await app.fan.setSchedule(mara, { concertIds: [...FIVE].reverse() })).completed).toBeNull();
    expect((await app.session.me(mara, undefined)).points).toBe(30);
  });

  it('completes a self-confirmed quest once, and only that kind (D4)', async () => {
    const app = setup();
    const mara = await joinMara(app);

    const done = await app.fan.completeQuest(mara, { questId: 'q-ostra-listen' });
    expect(done).toMatchObject({ pointsAwarded: 20, chainProgress: { done: 1, total: 3 } });

    await expect(app.fan.completeQuest(mara, { questId: 'q-ostra-listen' })).rejects.toMatchObject({ code: 'already_done' });
    await expect(app.fan.completeQuest(mara, { questId: 'q-pulse' })).rejects.toBeInstanceOf(DomainError);
  });

  it('refuses "Done" when the quest is unavailable to the fan', async () => {
    const selfQuest = aurora.quests.find((q) => q.verification === 'self')!;
    const adultOnly = { ...aurora, quests: aurora.quests.map((q) => (q.id === selfQuest.id ? { ...q, minAge: 18 } : q)) };
    let n = 0;
    const strict = createApp({ log: createMemoryLog(), content: adultOnly, secret: 's', now: () => REAL_NOW, newId: () => `x-${++n}` });
    const teo = await strict.session.join({ kind: 'fan' }, { nickname: 'Teo', isAdult: false });
    await expect(strict.fan.completeQuest({ kind: 'fan', id: teo.fan.id }, { questId: selfQuest.id })).rejects.toMatchObject({
      code: 'too_young',
    });
  });

  it('plans Now for Mara in the food court at Saturday 21:20 (D6)', async () => {
    const app = setup();
    const mara = await joinMara(app);
    await app.fan.setSchedule(mara, { concertIds: FIVE });

    const before = await app.fan.now(mara, undefined);
    expect(before).toMatchObject({ zoneId: null, items: [] });

    await app.fan.setZone(mara, { zoneId: 'E', source: 'manual' });
    const now = await app.fan.now(mara, undefined);

    expect(Date.parse(now.festivalTime)).toBe(Date.parse('2027-07-10T21:20:00+03:00'));
    expect(now.nextConcert).toMatchObject({ artistName: 'Nova Kairo', walkMin: 4 });
    expect(Date.parse(now.nextConcert!.start)).toBe(Date.parse('2027-07-10T22:00:00+03:00'));

    const rows = now.items.map((i) => [i.questId, i.pointsShown, i.walkMin, i.slackMin]);
    expect(rows).toEqual(
      expect.arrayContaining([
        ['q-pulse', 80, 2, 19],
        ['q-ostra-set', 120, 6, 1],
        ['q-taco', 80, 3, 14],
      ]),
    );
    expect(now.items).toHaveLength(3);
    expect(now.items.find((i) => i.questId === 'q-pulse')!.reasons[0]).toBe('2 min walk, in time for Nova Kairo (22:00)');
  });

  it('plans around a followed artist before any schedule (the 4-minute demo skips D2)', async () => {
    const app = setup();
    const mara = await joinMara(app);
    await app.fan.setZone(mara, { zoneId: 'E', source: 'manual' });
    const now = await app.fan.now(mara, undefined);

    expect(now.nextConcert).toMatchObject({ artistName: 'Nova Kairo', walkMin: 4 });
    expect(Date.parse(now.nextConcert!.start)).toBe(Date.parse('2027-07-10T22:00:00+03:00'));
    expect(now.items.map((i) => [i.questId, i.pointsShown, i.slackMin])).toEqual(
      expect.arrayContaining([
        ['q-pulse', 80, 19],
        ['q-ostra-set', 120, 1],
        ['q-taco', 80, 14],
      ]),
    );
  });

  it('lists quests by phase with their chains', async () => {
    const app = setup();
    const mara = await joinMara(app);
    await app.fan.completeQuest(mara, { questId: 'q-ostra-listen' });

    const pre = await app.fan.quests(mara, { phase: 'pre' });
    expect(pre.map((q) => q.id)).toEqual(['q-five-sets', 'q-volta-store', 'q-ostra-listen', 'q-ugc-fit', 'q-blind', 'q-crew', 'q-day-tue', 'q-day-wed', 'q-day-thu', 'q-day-fri', 'q-calendar', 'q-wallet', 'q-music', 'q-photo-bag', 'q-city-murals', 'q-city-coffee', 'q-city-dish']);
    expect(pre.find((q) => q.id === 'q-ostra-listen')?.status).toBe('completed');

    const chains = await app.fan.chains(mara, undefined);
    expect(chains.find((c) => c.phase === 'pre')).toMatchObject({ done: 1, total: 3 });
  });

  it('opens crowd quests only while another zone is full, never in the full one', async () => {
    const app = setup();
    const mara = await joinMara(app);
    const crowdIds = async () => (await app.fan.quests(mara, { phase: 'festival' })).filter((q) => q.whenCrowded).map((q) => q.id);
    expect(await crowdIds()).toEqual([]);
    expect((await app.fan.now(mara, undefined)).crowd).toBeUndefined();

    await app.org.setZoneDensity({ kind: 'organizer' }, { zoneId: 'C', rho: 0.95 });
    expect(await crowdIds()).toEqual(['q-relief-lake', 'q-relief-court', 'q-relief-pulse', 'q-relief-forest', 'q-relief-trucks', 'q-relief-gate']);
    await app.org.setZoneDensity({ kind: 'organizer' }, { zoneId: 'E', rho: 0.9 });
    expect(await crowdIds()).not.toContain('q-relief-court');
    expect((await app.fan.now(mara, undefined)).crowd?.fullZoneIds).toEqual(['C', 'E']);

    const done = await app.fan.completeQuest(mara, { questId: 'q-relief-pulse' });
    expect(done.pointsAwarded).toBe(100); // 50, doubled: the Pulse Zone is quiet
    for (const zoneId of ['C', 'E']) await app.org.setZoneDensity({ kind: 'organizer' }, { zoneId, rho: null });
    expect(await crowdIds()).toEqual(['q-relief-pulse']); // done stays listed, the rest closed again
    await expect(app.fan.completeQuest(mara, { questId: 'q-relief-lake' })).rejects.toMatchObject({ code: 'outside_window' });
  });
});
