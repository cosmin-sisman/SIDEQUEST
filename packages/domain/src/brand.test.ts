import type { Actor, StoredEvent } from '@sidequest/contracts';
import { aurora } from '@sidequest/content';
import { signStationToken } from '@sidequest/engine';
import { describe, expect, it } from 'vitest';
import { summaryText } from './brand';
import { stationSecret } from './checkin';
import { createApp, type Deps } from './kernel';
import { createMemoryLog } from './memory-log';

const SECRET = 'brand-test-secret';
const REAL_START = Date.parse('2026-12-12T15:00:00Z');
const FANS = ['f-1', 'f-2', 'f-3', 'f-4', 'f-5', 'f-6'];
const organizer: Actor = { kind: 'organizer' };
const pulse: Actor = { kind: 'brand', id: 'pulse' };
const fanActor = (id: string): Actor => ({ kind: 'fan', id });

/** Saturday 21:20, six fans in the Food court (E). */
function seeded(): StoredEvent[] {
  const at = new Date(REAL_START).toISOString();
  let seq = 0;
  const e = (type: string, payload: Record<string, unknown>, actor: Actor = { kind: 'system' }): StoredEvent => ({ seq: ++seq, at, type, actor, payload });
  return [
    e('clock_set', { festivalTime: aurora.demoOpensAt, speed: 1 }),
    ...FANS.flatMap((fanId) => [
      e('fan_joined', { fanId, nickname: `Fan ${fanId}`, tokenHash: `hash-${fanId}` }, fanActor(fanId)),
      e('fan_zone_set', { fanId, zoneId: 'E', source: 'manual' }, fanActor(fanId)),
    ]),
  ];
}

function makeApp() {
  const clock = { now: REAL_START };
  let id = 0;
  const deps: Deps = { log: createMemoryLog(seeded()), content: aurora, secret: SECRET, now: () => clock.now, newId: () => `id-${++id}` };
  return { app: createApp(deps), clock };
}

const scanPulse = async (app: ReturnType<typeof makeApp>['app'], fanId: string, atMs: number) =>
  app.checkin.scan(fanActor(fanId), { token: (await signStationToken('st-pulse', stationSecret(SECRET, 'st-pulse'), atMs)).token });

describe('brand panel', () => {
  it('C9: Pulse asked for 3, we notified 6, 3 started, 2 arrived, both from another zone', async () => {
    const { app, clock } = makeApp();
    await app.campaign.setQuestLimit(organizer, { questId: 'q-pulse', maxPeople: 3 });
    await app.campaign.setCampaign(organizer, { questId: 'q-pulse', active: true });
    for (const fanId of ['f-1', 'f-2', 'f-3']) await app.campaign.startQuest(fanActor(fanId), { questId: 'q-pulse' });
    clock.now += 7 * 60_000;
    await scanPulse(app, 'f-1', clock.now);
    await scanPulse(app, 'f-2', clock.now);

    const stats = await app.brand.stats(pulse, { brandId: 'pulse' });
    const smoothie = stats.quests.find((q) => q.questId === 'q-pulse')!;
    expect(smoothie.maxPeople).toBe(3);
    expect(smoothie.funnel).toMatchObject({ notified: 6, started: 3, arrived: 2, fromOtherZone: 2, medianMinToStand: 7 });
    expect(stats.funnel).toEqual({ shown: 6, accepted: 3, checkedIn: 2, completed: 2, claimed: 0 });
    expect(stats.summary.label).toBe('Summary from the numbers');
    expect(stats.summary.text).toContain(
      'Smoothie at Pulse: Pulse Drinks asked for 3 people at the stand. We notified 6, 3 started, 2 arrived, both from another zone.',
    );
    expect(stats.summary.text).toContain('2 check-ins at the stand so far.');

    // Check-ins per festival hour beside the simulated density of the Pulse Zone (D, base 0.30).
    const now = stats.perHour.at(-1)!;
    expect(now).toMatchObject({ hour: '2027-07-10T18:00:00.000Z', checkins: 2, zoneRhoAvg: 0.3 });
    expect(stats.source).toBe('events+sim');
    expect(stats.segments).toEqual([]);
    expect(stats.aiSummary).toBeNull();
    expect(stats.rewards.map((r) => r.rewardId)).toContain('r-smoothie');
  });

  it('a brand reads only its own panel; the organizer reads any', async () => {
    const { app } = makeApp();
    await expect(app.brand.stats(pulse, { brandId: 'volta' })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.brand.stats(fanActor('f-1'), { brandId: 'pulse' })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.brand.stats(organizer, { brandId: 'nobody' })).rejects.toMatchObject({ code: 'not_found' });
    expect((await app.brand.stats(organizer, { brandId: 'volta' })).brandId).toBe('volta');
  });

  it('the summary says only what the numbers say', () => {
    const funnel = { notified: 4, opened: 1, started: 2, arrived: 1, fromOtherZone: 0, medianMinToStand: 5 };
    expect(summaryText('Volta', [{ questId: 'q', title: 'Charge', maxPeople: null, funnel }], [], 1)).toBe(
      'Charge: we notified 4, 2 started, 1 arrived, 0 of them from another zone. 1 check-in at the stand so far.',
    );
  });
});
