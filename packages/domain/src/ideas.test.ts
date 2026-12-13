import { aurora } from '@sidequest/content';
import type { Actor } from '@sidequest/contracts';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp, type App } from './kernel';
import { createMemoryLog } from './memory-log';

// What the festival offers a fan to do afterwards, and the facts it stands on.

const MONDAY = '2027-07-12T11:00:00+03:00';
const organizer: Actor = { kind: 'organizer' };
let app: App;
let mara: Actor;
beforeEach(async () => {
  let n = 0;
  app = createApp({ log: createMemoryLog(), content: aurora, secret: 's', now: () => Date.parse('2026-12-12T10:00:00Z'), newId: () => `id-${++n}` });
  mara = { kind: 'fan', id: (await app.session.join({ kind: 'system' }, { nickname: 'Mara', genres: ['hiphop'], artistIds: [], isAdult: true })).fan.id };
});
const toMonday = () => app.org.setClock(organizer, { festivalTime: MONDAY, speed: 0 });
const kinds = async () => (await app.ideas.mine(mara, undefined)).signals.map((s) => s.kind);

describe('ideas for after', () => {
  it('stand only on what the fan did: nobody is told about a crew or an artist they do not have', async () => {
    await toMonday();
    const empty = await app.ideas.mine(mara, undefined);
    expect(empty.signals).toEqual([]);
    expect(empty.ideas.every((i) => !i.title.includes('{'))).toBe(true);
    expect(empty.ideas.map((i) => i.id)).not.toContain('i-table');

    await app.journey.shareMood(mara, { words: ['calm'] });
    await app.journey.pickChapter(mara, { chapterId: 'city-lines' });
    expect(await kinds()).toEqual(['mood:calm', 'chapter']);
    expect((await app.ideas.mine(mara, undefined)).ideas.find((i) => i.id === 'i-road')!.title).toBe('Plan the road to City Lines');
  });

  it('come from the whole road: the crew from before and the quests from the festival', async () => {
    await app.journey.createCrew(mara, { name: 'Night Owls' });
    await app.org.setClock(organizer, { festivalTime: '2027-07-10T21:30:00+03:00', speed: 0 });
    await app.fan.completeQuest(mara, { questId: 'q-cups' });
    await toMonday();
    expect(await kinds()).toEqual(expect.arrayContaining(['crew', 'green']));
    expect((await app.ideas.mine(mara, undefined)).ideas.find((i) => i.id === 'i-table')!.title).toBe('Get Night Owls around one table');
  });

  it('keep the answer, let the fan take it back, and give the points for the first one done, once', async () => {
    await expect(app.ideas.answer(mara, { ideaId: 'i-quiet', answer: 'yes' })).rejects.toMatchObject({ code: 'outside_window' });
    await toMonday();
    const answerOf = async (id: string) => (await app.ideas.mine(mara, undefined)).ideas.find((i) => i.id === id)!.answer;
    expect(await app.ideas.answer(mara, { ideaId: 'i-quiet', answer: 'yes' })).toEqual({ pointsAwarded: 0 });
    expect(await answerOf('i-quiet')).toBe('yes');
    expect(await app.ideas.answer(mara, { ideaId: 'i-quiet', answer: 'done' })).toEqual({ pointsAwarded: 30 });
    expect(await app.ideas.answer(mara, { ideaId: 'i-refill', answer: 'done' })).toEqual({ pointsAwarded: 0 });
    expect((await app.ideas.mine(mara, undefined)).points).toBeNull();
    await app.ideas.answer(mara, { ideaId: 'i-brave', answer: 'no' });
    await app.ideas.answer(mara, { ideaId: 'i-brave', answer: null });
    expect(await answerOf('i-brave')).toBeNull();
    await expect(app.ideas.answer(mara, { ideaId: 'nope', answer: 'yes' })).rejects.toMatchObject({ code: 'not_found' });
    await expect(app.ideas.mine(organizer, undefined)).rejects.toMatchObject({ code: 'unauthorized' });
  });
});
