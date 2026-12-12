import type { Actor, StoredEvent } from '@sidequest/contracts';
import { aurora } from '@sidequest/content';
import { describe, expect, it } from 'vitest';
import * as campaign from './campaign';
import { createApp, type Deps, type EventLog } from './kernel';
import { createMemoryLog } from './memory-log';

const organizer: Actor = { kind: 'organizer' };
const REAL_START = Date.parse('2026-12-12T15:00:00Z');
const FANS = ['f-1', 'f-2', 'f-3', 'f-4', 'f-5', 'f-6'];
const fanActor = (id: string): Actor => ({ kind: 'fan', id });

/** A log that opens at Saturday 21:20 with six fans in the Food court (E). */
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
  const log: EventLog = createMemoryLog(seeded());
  const deps: Deps = { log, content: aurora, secret: 's', now: () => clock.now, newId: () => `id-${++id}` };
  return { app: createApp(deps), clock, log };
}

type App = ReturnType<typeof makeApp>['app'];
const flowOf = async (app: App, questId: string) => (await app.campaign.flow(organizer, undefined)).quests.find((q) => q.questId === questId)!;

describe('campaign', () => {
  it('3 places with 6 fans: one wave to all six, three start, the fourth gets no_places (B11, B12)', async () => {
    const { app, log } = makeApp();
    await app.campaign.setQuestLimit(organizer, { questId: 'q-pulse', maxPeople: 3 });
    await app.campaign.setCampaign(organizer, { questId: 'q-pulse', active: true });

    // The first wave assumes a 30% start rate: up to 10 fans for 3 places, and there are 6.
    const state = await app.state();
    expect(state.campaign.waves).toHaveLength(1);
    expect(state.campaign.waves[0]!.fanIds).toEqual(FANS);

    for (const fanId of ['f-1', 'f-2', 'f-3']) {
      const invite = campaign.invite(await app.state(), { content: aurora, secret: 's', newId: () => 'x', nowMs: REAL_START, canMail: false, festivalNowMs: Date.parse(aurora.demoOpensAt) }, fanId);
      expect(invite?.questId).toBe('q-pulse');
      await app.campaign.answerInvite(fanActor(fanId), { waveId: invite!.waveId, action: 'open' });
      const started = await app.campaign.startQuest(fanActor(fanId), { questId: 'q-pulse' });
      expect(started).toMatchObject({ questId: 'q-pulse', pointsShown: 80, replacedQuestId: null });
      expect(Date.parse(started.holdUntil)).toBe(Date.parse('2027-07-10T21:40:00+03:00'));
    }
    await expect(app.campaign.startQuest(fanActor('f-4'), { questId: 'q-pulse' })).rejects.toMatchObject({ code: 'no_places' });

    // With the places taken, the next tick sends nothing.
    await app.tick();
    expect((await app.state()).campaign.waves).toHaveLength(1);

    // f-1 scans at the Pulse stand: arrived, from another zone (E → D).
    await log.append(
      [{ type: 'checkin_recorded', actor: fanActor('f-1'), payload: { fanId: 'f-1', questId: 'q-pulse', stationId: 'st-pulse', zoneId: 'D', method: 'qr', pointsAwarded: 80, multiplier: 2, fraudFlag: null } }],
      REAL_START,
    );
    const flow = await flowOf(app, 'q-pulse');
    expect(flow).toMatchObject({ maxPeople: 3, held: 2, arrived: 1, free: 0, campaignActive: true, wavesSent: 1 });
    expect(flow.funnel).toMatchObject({ notified: 6, opened: 3, started: 3, arrived: 1, fromOtherZone: 1 });
  });

  it('frees a place when the hold expires after 20 festival minutes or the fan gives it up', async () => {
    const { app, clock } = makeApp();
    await app.campaign.setQuestLimit(organizer, { questId: 'q-pulse', maxPeople: 1 });
    await app.campaign.startQuest(fanActor('f-1'), { questId: 'q-pulse' });
    await expect(app.campaign.startQuest(fanActor('f-2'), { questId: 'q-pulse' })).rejects.toMatchObject({ code: 'no_places' });

    expect(await app.campaign.cancelQuest(fanActor('f-1'), { questId: 'q-pulse' })).toEqual({ questId: 'q-pulse', released: true });
    await app.campaign.startQuest(fanActor('f-2'), { questId: 'q-pulse' });

    clock.now += 21 * 60_000; // past the 20-minute hold
    await expect(app.campaign.startQuest(fanActor('f-3'), { questId: 'q-pulse' })).resolves.toMatchObject({ questId: 'q-pulse' });
  });

  it('refuses a start when the zone reached its max sent (B13) or is over 85% (B10)', async () => {
    const { app } = makeApp();
    await app.campaign.setZoneLimit(organizer, { zoneId: 'F', maxPeople: 1 });
    await app.campaign.startQuest(fanActor('f-1'), { questId: 'q-sonic' });
    await expect(app.campaign.startQuest(fanActor('f-2'), { questId: 'q-ostra-set' })).rejects.toMatchObject({ code: 'zone_full' });
    // The fan holding the zone's only place may switch quests inside it: the new start replaces the hold.
    await expect(app.campaign.startQuest(fanActor('f-1'), { questId: 'q-ostra-set' })).resolves.toMatchObject({ replacedQuestId: 'q-sonic' });

    await app.org.setZoneDensity(organizer, { zoneId: 'B', rho: 0.95 });
    await expect(app.campaign.startQuest(fanActor('f-3'), { questId: 'q-taco' })).rejects.toMatchObject({ code: 'quest_paused' });
  });

  it('switches the held place when the fan starts another quest, and "Not now" closes the invite', async () => {
    const { app } = makeApp();
    await app.campaign.startQuest(fanActor('f-1'), { questId: 'q-pulse' });
    const second = await app.campaign.startQuest(fanActor('f-1'), { questId: 'q-taco' });
    expect(second.replacedQuestId).toBe('q-pulse');

    await app.campaign.setCampaign(organizer, { questId: 'q-volta-charge', active: true });
    const wave = (await app.state()).campaign.waves[0]!;
    await app.campaign.answerInvite(fanActor('f-2'), { waveId: wave.waveId, action: 'dismiss' });
    const ctx = { content: aurora, secret: 's', newId: () => 'x', nowMs: REAL_START, canMail: false, festivalNowMs: Date.parse(aurora.demoOpensAt) };
    expect(campaign.invite(await app.state(), ctx, 'f-2')).toBeNull();
    expect(campaign.invite(await app.state(), ctx, 'f-3')?.questId).toBe('q-volta-charge');
  });

  it('counts the overview from recorded events (B17)', async () => {
    const { app, log } = makeApp();
    await log.append(
      [
        { type: 'checkin_recorded', actor: fanActor('f-1'), payload: { fanId: 'f-1', questId: 'q-pulse', stationId: 'st-pulse', zoneId: 'D', method: 'qr', pointsAwarded: 80, multiplier: 2, fraudFlag: null } },
        { type: 'checkin_rejected', actor: fanActor('f-2'), payload: { fanId: 'f-2', stationId: 'st-pulse', questId: 'q-pulse', reason: 'invalid_token' } },
        { type: 'reward_claimed', actor: fanActor('f-1'), payload: { fanId: 'f-1', rewardId: 'r-smoothie', code: 'K3X9QP' } },
        { type: 'reward_redeemed', actor: { kind: 'staff' }, payload: { rewardId: 'r-smoothie', code: 'K3X9QP', stationId: 'st-pulse' } },
      ],
      REAL_START,
    );
    expect(await app.campaign.overview(organizer, undefined)).toMatchObject({
      fansJoined: 6,
      checkinsAccepted: 1,
      checkinsRejected: 1,
      rewardsClaimed: 1,
      rewardsRedeemed: 1,
      quests: 45,
      activeStations: 1,
      fraudFlags: 0,
    });
  });

  it('keeps the console to the organizer', async () => {
    const { app } = makeApp();
    await expect(app.campaign.flow(fanActor('f-1'), undefined)).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.campaign.setQuestLimit(fanActor('f-1'), { questId: 'q-pulse', maxPeople: 3 })).rejects.toMatchObject({ code: 'forbidden' });
  });
});
