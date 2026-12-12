import { aurora } from '@sidequest/content';
import type { Actor } from '@sidequest/contracts';
import { describe, expect, test } from 'vitest';
import { createApp } from './kernel';
import { createMemoryLog } from './memory-log';

// The fan's whole road on the Aurora content: Mara hears Ostra without a name on Tuesday, meets
// somebody on Saturday, and on Monday her next chapter follows from both.

const organizer: Actor = { kind: 'organizer' };
const TUESDAY = '2027-07-06T18:00:00+03:00';
const SATURDAY = '2027-07-10T21:20:00+03:00';
const MONDAY = '2027-07-12T11:00:00+03:00';

async function setup(festivalTime: string) {
  const clock = { now: Date.parse('2026-12-12T15:00:00Z') };
  let id = 0;
  const app = createApp({ log: createMemoryLog(), content: aurora, secret: 's', now: () => clock.now, newId: () => `id-${++id}` });
  const goTo = (time: string) => app.org.setClock(organizer, { festivalTime: time, speed: 0 });
  await goTo(festivalTime);
  const join = async (nickname: string, genres: string[], artistIds: string[] = []): Promise<Actor> => {
    const { fan } = await app.session.join({ kind: 'system' }, { nickname, genres, artistIds, isAdult: true });
    return { kind: 'fan', id: fan.id };
  };
  const mine = (actor: Actor) => app.journey.mine(actor, undefined);
  return { app, clock, goTo, join, mine };
}

describe('journey', () => {
  test('before: three songs without a name complete the quest once, and a liked one outside the taste is a find', async () => {
    const { app, join, mine } = await setup(TUESDAY);
    const mara = await join('Mara', ['hiphop', 'house'], ['nova-kairo']);
    let road = await mine(mara);
    expect(road).toMatchObject({ phase: 'before', daysToGo: 4, dailyQuestId: 'q-day-tue' });
    expect(road.blind.nextArtistId).toBe('ostra');

    const earned: number[] = [];
    for (let i = 0; i < 3; i++) {
      const artistId = (await mine(mara)).blind.nextArtistId!;
      earned.push((await app.journey.rateBlind(mara, { artistId, liked: artistId === 'ostra' })).pointsAwarded);
    }
    road = await mine(mara);
    // Ostra's own "Listen" quest comes with the first song.
    expect(earned).toEqual([20, 0, 40]);
    expect(road.blind.nextArtistId).toBeNull();
    expect(road.taste.foundArtists.map((a) => a.name)).toEqual(['Ostra']);
    expect(road.taste.foundGenres).toEqual(['indie']);
  });

  test('before: the second person in a crew completes the quest for both', async () => {
    const { app, join, mine } = await setup(TUESDAY);
    const [mara, andrei] = [await join('Mara', ['house']), await join('Andrei', ['techno'])];
    await app.journey.createCrew(mara, { name: 'Plan B' });
    const { crew } = await mine(mara);
    await expect(app.journey.joinCrew(andrei, { code: 'ZZZZ' })).rejects.toMatchObject({ code: 'not_found' });
    expect(await app.journey.joinCrew(andrei, { code: crew!.code.toLowerCase() })).toEqual({ pointsAwarded: 50 });
    expect((await mine(mara)).crew).toMatchObject({ points: 100, members: [{ nickname: 'Mara' }, { nickname: 'Andrei' }] });
  });

  test('live: two fans who both asked are paired, meet with the other’s code, and keep each other only when both say so', async () => {
    const { app, join, mine } = await setup(SATURDAY);
    const [mara, andrei] = [await join('Mara', ['hiphop', 'house']), await join('Andrei', ['hiphop'])];
    await app.journey.wantMate(mara, undefined);
    expect((await mine(mara)).mate.status).toBe('looking');
    await app.journey.wantMate(andrei, undefined);
    const [m, a] = [(await mine(mara)).mate, (await mine(andrei)).mate];
    expect(m).toMatchObject({ status: 'paired', nickname: 'Andrei', shared: ['hiphop'], simulated: false, demoCode: null });

    await expect(app.journey.meetMate(mara, { code: m.myCode! })).rejects.toMatchObject({ code: 'invalid_token' });
    expect(await app.journey.meetMate(mara, { code: a.myCode! })).toEqual({ pointsAwarded: 100 });
    await app.journey.keepMate(mara, undefined);
    expect((await mine(mara)).mate).toMatchObject({ status: 'met', iKeep: true, bothKeep: false });
    await app.journey.keepMate(andrei, undefined);
    expect((await mine(mara)).mate.bothKeep).toBe(true);
  });

  test('live: alone for too long, the fan gets a simulated mate, only where the crowd is simulated', async () => {
    const { app, clock, join, mine } = await setup(SATURDAY);
    const mara = await join('Mara', ['hiphop']);
    await app.journey.wantMate(mara, undefined);
    clock.now += 13_000;
    await app.tick();
    expect((await mine(mara)).mate.status).toBe('looking');
    await app.journey.simulateCrowd(organizer, undefined);
    await app.tick();
    const { mate } = await mine(mara);
    expect(mate).toMatchObject({ status: 'paired', simulated: true });
    await app.journey.meetMate(mara, { code: mate.demoCode! });
    expect((await mine(mara)).mate.status).toBe('met');
  });

  test('live: a moment counts each phone once and passes', async () => {
    const { app, clock, join, mine } = await setup(SATURDAY);
    const mara = await join('Mara', ['hiphop']);
    await app.journey.launchMoment(organizer, { title: 'Light up the night' });
    expect(await app.journey.joinMoment(mara, undefined)).toEqual({ pointsAwarded: 30 });
    expect(await app.journey.joinMoment(mara, undefined)).toEqual({ pointsAwarded: 0 });
    expect((await mine(mara)).moment).toMatchObject({ joined: 1, me: true });
    clock.now += 60_000;
    expect((await mine(mara)).moment).toBeNull();
    await expect(app.journey.joinMoment(mara, undefined)).rejects.toMatchObject({ code: 'not_found' });
  });

  test('after: the next chapter that has what the fan found here comes first, and the road’s reward unlocks', async () => {
    const { app, goTo, join, mine } = await setup(TUESDAY);
    const mara = await join('Mara', ['hiphop'], []);
    await app.journey.rateBlind(mara, { artistId: 'ostra', liked: true });
    await goTo(MONDAY);
    const road = await mine(mara);
    expect(road.phase).toBe('after');
    expect(road.chapters[0]).toMatchObject({ id: 'city-lines', cameFor: ['hiphop'], foundHere: ['indie'] });
    await app.journey.shareMood(mara, { words: ['surprised', 'together'] });
    await app.fan.completeQuest(mara, { questId: 'q-after-listen' });
    expect(await app.journey.pickChapter(mara, { chapterId: 'city-lines' })).toEqual({ pointsAwarded: 30 });
    expect((await mine(mara)).chapters[0]!.picked).toBe(true);
    expect((await app.fan.chains(mara, undefined)).find((c) => c.chainId === 'after')).toMatchObject({ done: 3, total: 3 });
  });

  test('the demo crowd lives only the parts up to now, once, and never takes a place', async () => {
    const { app, goTo } = await setup(TUESDAY);
    expect(await app.journey.simulateCrowd(organizer, undefined)).toEqual({ added: 60, simulated: 60 });
    let view = await app.journey.overview(organizer, undefined);
    expect(view.fans).toEqual({ total: 60, simulated: 60 });
    expect(view.live.checkins - view.before.storeVisits).toBe(0);
    expect(view.after.words).toEqual([]);

    await goTo(SATURDAY);
    await app.journey.simulateCrowd(organizer, undefined);
    expect(await app.journey.simulateCrowd(organizer, undefined)).toEqual({ added: 0, simulated: 60 });
    view = await app.journey.overview(organizer, undefined);
    expect(view.live.met).toBe(6);
    const flow = await app.campaign.flow(organizer, undefined);
    expect(flow.quests.every((q) => q.arrived === 0)).toBe(true);
    expect(await app.fraud.flags(organizer, undefined)).toEqual([]);
  });
});
