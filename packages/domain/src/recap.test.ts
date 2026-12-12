import { aurora } from '@sidequest/content';
import type { Actor } from '@sidequest/contracts';
import { signStationToken } from '@sidequest/engine';
import { describe, expect, test } from 'vitest';
import { stationSecret } from './checkin';
import { createApp } from './kernel';
import { createMemoryLog } from './memory-log';

// "Your night" (F14) on the Aurora content, after the demo's actions: Mara (hip-hop and house,
// follows Nova Kairo) checks in at Pulse, claims the smoothie, then checks in at Ostra's set.

const SECRET = 'test-secret';
const MIN = 60_000;

function setup() {
  const clock = { now: Date.parse('2026-12-12T15:00:00Z') };
  let id = 0;
  const app = createApp({ log: createMemoryLog(), content: aurora, secret: SECRET, now: () => clock.now, newId: () => `id-${++id}` });
  const scan = async (mara: Actor, stationId: string) => {
    const { token } = await signStationToken(stationId, stationSecret(SECRET, stationId), clock.now);
    return app.checkin.scan(mara, { token });
  };
  return { app, clock, scan };
}

describe('recap', () => {
  test("Mara's night after the demo: Ostra seen and discovered, Pulse visited, the smoothie claimed", async () => {
    const { app, clock, scan } = setup();
    const { fan } = await app.session.join({ kind: 'system' }, { nickname: 'Mara', genres: ['hiphop', 'house'], artistIds: ['nova-kairo'], isAdult: true });
    const mara: Actor = { kind: 'fan', id: fan.id };

    const pulse = await scan(mara, 'st-pulse');
    const smoothie = aurora.rewards.find((r) => r.id === pulse.rewardUnlocked?.rewardId)!;
    await app.checkin.claimReward(mara, { rewardId: smoothie.id });
    clock.now += 10 * MIN;
    const ostra = await scan(mara, 'st-padure');

    const recap = await app.recap.mine(mara, undefined);

    expect(recap).toEqual({
      nickname: 'Mara',
      festivalName: aurora.name,
      day: 'Saturday',
      artists: [{ artistId: 'ostra', name: 'Ostra', stageName: 'Forest Stage', start: '2027-07-10T21:00:00+03:00' }],
      discovered: { artistId: 'ostra', name: 'Ostra', genres: aurora.artists.find((a) => a.id === 'ostra')!.genres },
      questsDone: 2,
      points: pulse.pointsAwarded + ostra.pointsAwarded,
      rewards: [{ rewardId: smoothie.id, name: smoothie.name }],
      brands: [{ brandId: 'pulse', name: aurora.brands.find((b) => b.id === 'pulse')!.name, stationName: 'Pulse stand' }],
      titles: {
        opening: `Your Saturday at ${aurora.name}`,
        quests: `2 quests, ${pulse.pointsAwarded + ostra.pointsAwarded} points`,
        closing: 'You found Ostra. See you next year',
      },
      aiAssisted: false,
    });
  });

  test('an artist the fan picked at join is seen, not discovered', async () => {
    const { app, scan } = setup();
    const { fan } = await app.session.join({ kind: 'system' }, { nickname: 'Ilie', genres: ['hiphop'], artistIds: ['ostra'], isAdult: true });
    const ilie: Actor = { kind: 'fan', id: fan.id };
    await scan(ilie, 'st-padure');

    const recap = await app.recap.mine(ilie, undefined);
    expect(recap.artists.map((a) => a.artistId)).toEqual(['ostra']);
    expect(recap.discovered).toBeNull();
    expect(recap.titles.closing).toBe('See you next year');
  });

  test('a fan with no check-ins gets an empty night, and only a fan can ask', async () => {
    const { app } = setup();
    const { fan } = await app.session.join({ kind: 'system' }, { nickname: 'Ana' });
    const recap = await app.recap.mine({ kind: 'fan', id: fan.id }, undefined);
    expect(recap).toMatchObject({ artists: [], discovered: null, questsDone: 0, points: 0, rewards: [], brands: [] });
    await expect(app.recap.mine({ kind: 'organizer' }, undefined)).rejects.toMatchObject({ code: 'unauthorized' });
  });
});
