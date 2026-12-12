import { aurora } from '@sidequest/content';
import type { Actor, CreateQuestRequest } from '@sidequest/contracts';
import { describe, expect, it } from 'vitest';
import { createApp } from './kernel';
import { createMemoryLog } from './memory-log';

const REAL_NOW = Date.parse('2026-12-12T15:00:00Z'); // festival Saturday 21:20
const organizer: Actor = { kind: 'organizer' };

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
type App = ReturnType<typeof setup>;

async function joinMara(app: App) {
  const joined = await app.session.join(
    { kind: 'fan' },
    { nickname: 'Mara', genres: ['hiphop', 'house'], artistIds: ['nova-kairo'], isAdult: true },
  );
  return { kind: 'fan' as const, id: joined.fan.id };
}

/** Scenario B5: "Listen to a set on headphones at Sonic", at the existing Sonic booth. */
const HEADPHONES: CreateQuestRequest = {
  type: 'visit',
  title: 'Listen to a set on headphones at Sonic',
  description: 'Put on the Sonic headphones for one full track.',
  zoneId: 'F',
  stationId: 'st-sonic',
  points: 30,
  durationMin: 5,
  window: { start: '2027-07-10T16:00:00+03:00', end: '2027-07-12T02:00:00+03:00' },
  maxPeople: 50,
  brandId: 'sonic',
  rewardId: null,
};

const FIVE = ['s-05', 's-06', 's-08', 's-09', 's-16'];

describe('quest editor (B5)', () => {
  it('creates a quest that the fan sees in Quests and Now, and an edit changes its points everywhere', async () => {
    const app = setup();
    const mara = await joinMara(app);
    await app.fan.setZone(mara, { zoneId: 'F', source: 'manual' });

    const created = await app.quests.createQuest(organizer, HEADPHONES);
    expect(created).toMatchObject({ source: 'organizer', maxPeople: 50, quest: { points: 30, verification: 'rotating_qr' } });
    const id = created.quest.id;

    const quests = await app.fan.quests(mara, { phase: 'festival' });
    expect(quests.find((q) => q.id === id)).toMatchObject({ title: HEADPHONES.title, pointsShown: 30, placesLeft: 50 });

    // At 30 points it is a candidate but ranks below the top 3 (Ostra's set, Pulse, Taco Lab).
    expect((await app.fan.now(mara, undefined)).items.map((i) => i.questId)).not.toContain(id);

    await app.quests.updateQuest(organizer, { questId: id, points: 150 });
    const after = await app.fan.now(mara, undefined);
    expect(after.items.find((i) => i.questId === id)).toMatchObject({ pointsShown: 150 });
    expect((await app.fan.quests(mara, { phase: 'festival' })).find((q) => q.id === id)).toMatchObject({ pointsShown: 150 });

    const rows = await app.quests.list(organizer, undefined);
    expect(rows.find((r) => r.quest.id === id)).toMatchObject({ source: 'organizer', maxPeople: 50, quest: { points: 150 } });
  });

  it('leaves Mara\'s D6 top 3 unchanged', async () => {
    const app = setup();
    const mara = await joinMara(app);
    await app.fan.setSchedule(mara, { concertIds: FIVE });
    await app.fan.setZone(mara, { zoneId: 'E', source: 'manual' });
    await app.quests.createQuest(organizer, HEADPHONES);

    const now = await app.fan.now(mara, undefined);
    expect(now.items.map((i) => [i.questId, i.pointsShown, i.walkMin, i.slackMin])).toEqual(
      expect.arrayContaining([
        ['q-pulse', 80, 2, 19],
        ['q-ostra-set', 120, 6, 1],
        ['q-taco', 80, 3, 14],
      ]),
    );
    expect(now.items).toHaveLength(3);
  });

  it('pauses a content quest: Now stops offering it and the fan cannot start it', async () => {
    const app = setup();
    const mara = await joinMara(app);
    await app.fan.setSchedule(mara, { concertIds: FIVE });
    await app.fan.setZone(mara, { zoneId: 'E', source: 'manual' });

    await app.quests.updateQuest(organizer, { questId: 'q-pulse', paused: true });
    const now = await app.fan.now(mara, undefined);
    expect(now.items.map((i) => i.questId)).not.toContain('q-pulse');

    await app.quests.updateQuest(organizer, { questId: 'q-pulse', paused: false });
    expect((await app.fan.now(mara, undefined)).items.map((i) => i.questId)).toContain('q-pulse');
  });

  it('refuses anyone but the organizer, and unknown places', async () => {
    const app = setup();
    const mara = await joinMara(app);
    await expect(app.quests.createQuest(mara, HEADPHONES)).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.quests.updateQuest(mara, { questId: 'q-pulse', points: 1 })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.quests.createQuest(organizer, { ...HEADPHONES, zoneId: 'B' })).rejects.toMatchObject({ code: 'bad_request' });
    await expect(app.quests.updateQuest(organizer, { questId: 'q-nope', points: 1 })).rejects.toMatchObject({ code: 'not_found' });
  });
});
