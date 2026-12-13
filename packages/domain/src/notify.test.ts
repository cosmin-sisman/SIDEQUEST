import { aurora } from '@sidequest/content';
import type { Actor, SendBroadcastRequest } from '@sidequest/contracts';
import { describe, expect, test } from 'vitest';
import { createApp } from './kernel';
import { createMemoryLog } from './memory-log';

// Messages to fans on the Aurora content: the festival sends, partners ask, the fan stays in charge.

const as = (id: string): Actor => ({ kind: 'account', id });
const organizer: Actor = { kind: 'organizer' };
const [irina, dan, ana, mihai, bea, ostra] = ['a-irina', 'a-dan', 'a-ana', 'a-mihai', 'a-bea', 'a-ostra'].map(as) as [Actor, Actor, Actor, Actor, Actor, Actor];
const SATURDAY = '2027-07-10T21:20:00+03:00';

async function setup(festivalTime = SATURDAY) {
  const clock = { now: Date.parse('2026-12-12T15:00:00Z') };
  let id = 0;
  const app = createApp({ log: createMemoryLog(), content: aurora, secret: 's', now: () => clock.now, newId: () => `id-${++id}` });
  const goTo = (time: string) => app.org.setClock(organizer, { festivalTime: time, speed: 0 });
  await goTo(festivalTime);
  const join = async (nickname: string, artistIds: string[] = []): Promise<Actor> => {
    const { fan } = await app.session.join({ kind: 'system' }, { nickname, genres: ['house'], artistIds, isAdult: true });
    return { kind: 'fan', id: fan.id };
  };
  const titles = async (fan: Actor) => (await app.notify.inbox(fan, undefined)).items.map((i) => i.title);
  return { app, goTo, join, titles };
}
const news = (title: string, more: Partial<SendBroadcastRequest> = {}): SendBroadcastRequest => ({
  kind: 'announcement', title, body: 'Come and see.', audience: { kind: 'all' }, questId: null, push: true, about: null, confirmAll: true, ...more,
});

describe('messages to fans', () => {
  test('a moved concert is suggested once and reaches only the artist’s fans', async () => {
    const { app, join, titles } = await setup();
    const [mara, andrei] = [await join('Mara', ['nova-kairo']), await join('Andrei', ['ostra'])];
    const set = (await app.org.festival(ana, undefined)).concerts.find((c) => c.artistId === 'nova-kairo')!;
    expect((await app.notify.board(ana, undefined)).suggestions).toEqual([]);
    const later = (iso: string) => new Date(Date.parse(iso) + 30 * 60_000).toISOString();
    await app.org.moveConcert(ana, { concertId: set.id, start: later(set.start), end: later(set.end) });

    const [draft] = (await app.notify.board(ana, undefined)).suggestions;
    expect(draft).toMatchObject({ kind: 'schedule_change', audience: { kind: 'artist_followers', id: 'nova-kairo' } });
    expect(await app.notify.reach(ana, draft!)).toMatchObject({ audience: 1, people: 1, waitsUntil: null });
    await app.notify.send(ana, draft!);

    expect(await titles(mara)).toContain(draft!.title);
    expect(await titles(andrei)).not.toContain(draft!.title);
    const board = await app.notify.board(ana, undefined);
    expect(board.suggestions).toEqual([]);
    expect(board.broadcasts[0]).toMatchObject({ status: 'sent', people: 1, delivered: 1, opened: 0 });
    await app.notify.open(mara, { itemId: board.broadcasts[0]!.id });
    expect((await app.notify.board(ana, undefined)).broadcasts[0]!.opened).toBe(1);
  });

  test('everyone needs a second yes, and stopping keeps the message from the rest', async () => {
    const { app, join, titles } = await setup();
    const mara = await join('Mara');
    await app.journey.simulateCrowd(organizer, undefined);
    await expect(app.notify.send(ana, news('The Grove is open', { confirmAll: false }))).rejects.toMatchObject({ code: 'bad_request' });
    const { broadcastId } = await app.notify.send(ana, news('The Grove is open'));
    // Real people first.
    expect(await titles(mara)).toContain('The Grove is open');
    await app.tick();
    await app.notify.stop(ana, { broadcastId });
    const stopped = (await app.notify.board(ana, undefined)).broadcasts[0]!;
    await app.tick();
    const later = (await app.notify.board(ana, undefined)).broadcasts[0]!;
    expect(stopped.status).toBe('stopped');
    expect(stopped.delivered).toBeGreaterThan(1);
    expect(stopped.delivered).toBeLessThan(stopped.people);
    expect(later.delivered).toBe(stopped.delivered);
    await expect(app.notify.stop(ana, { broadcastId })).rejects.toMatchObject({ code: 'already_done' });
  });

  test('a fan gets at most four a day, nothing on a topic turned off, and safety always', async () => {
    const { app, join, titles } = await setup();
    const [mara, andrei] = [await join('Mara'), await join('Andrei')];
    await app.notify.setPrefs(andrei, { off: ['news'], push: true });
    for (const n of [1, 2, 3, 4]) await app.notify.send(ana, news(`News ${n}`));
    await expect(app.notify.send(ana, news('News 5'))).rejects.toMatchObject({ code: 'bad_request' });
    expect(await app.notify.reach(ana, news('News 5'))).toMatchObject({ audience: 2, people: 0, overLimit: 1, turnedOff: 1 });
    await app.notify.send(ana, news('Main Stage is closing', { kind: 'safety' }));
    expect(await titles(mara)).toHaveLength(5);
    expect(await titles(andrei)).toEqual(['Main Stage is closing']);
    expect((await app.notify.board(ana, undefined)).broadcasts[0]).toMatchObject({ phones: 1 });
    await app.notify.read(mara, undefined);
    expect((await app.notify.inbox(mara, undefined)).unread).toBe(0);
    // The demo clock stands still: what comes next is new all the same, and first.
    await app.notify.send(ana, news('Main Stage is open again', { kind: 'safety' }));
    expect(await app.notify.inbox(mara, undefined)).toMatchObject({ unread: 1, items: [{ title: 'Main Stage is open again', unread: true }, {}, {}, {}, {}, {}] });
  });

  test('in the quiet hours a message waits for the morning, a safety message does not', async () => {
    const { app, goTo, join, titles } = await setup('2027-07-11T02:30:00+03:00');
    const mara = await join('Mara');
    expect((await app.notify.reach(ana, news('Breakfast'))).waitsUntil).toBe('2027-07-11T06:00:00.000Z');
    await app.notify.send(ana, news('Breakfast'));
    await app.notify.send(ana, news('Storm coming', { kind: 'safety' }));
    await app.tick();
    expect(await titles(mara)).toEqual(['Storm coming']);
    await goTo('2027-07-11T09:05:00+03:00');
    await app.tick();
    expect(await titles(mara)).toContain('Breakfast');
  });

  test('a brand and an artist only ask; the festival decides', async () => {
    const { app, join, titles } = await setup();
    const mara = await join('Mara', ['ostra']);
    const ask = { title: 'Free refills at Pulse', body: 'Until midnight.', audience: { kind: 'all' as const }, questId: 'q-pulse' };
    await app.notify.ask(bea, { ...ask, brandId: 'pulse' });
    await expect(app.notify.ask(bea, { ...ask, brandId: 'volta' })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.notify.ask(bea, { ...ask, brandId: 'pulse', questId: 'q-volta-charge' })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.notify.ask(bea, { ...ask, brandId: 'pulse', audience: { kind: 'artist_followers', id: 'ostra' } })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.notify.send(bea, news('Pulse now'))).rejects.toMatchObject({ code: 'forbidden' });
    expect(await titles(mara)).toEqual([]);

    const [waiting] = (await app.notify.board(ana, undefined)).broadcasts;
    expect(waiting).toMatchObject({ status: 'waiting', from: { kind: 'brand', id: 'pulse' }, people: 0 });
    await expect(app.notify.decide(bea, { broadcastId: waiting!.id, approved: true, confirmAll: true })).rejects.toMatchObject({ code: 'forbidden' });
    await app.notify.decide(ana, { broadcastId: waiting!.id, approved: true, confirmAll: true });
    expect((await app.notify.inbox(mara, undefined)).items[0]).toMatchObject({ label: 'From Pulse Drinks', link: { to: 'quest', id: 'q-pulse' }, unread: true });

    await app.notify.ask(ostra, { title: 'A new song tonight', body: '', audience: { kind: 'artist_followers', id: 'ostra' }, questId: null, artistId: 'ostra' });
    const second = (await app.notify.board(ana, undefined)).broadcasts[0]!;
    await app.notify.decide(ana, { broadcastId: second.id, approved: false, reason: 'Keep the surprise.' });
    expect((await app.notify.asked(ostra, { artistId: 'ostra' })).broadcasts[0]).toMatchObject({ status: 'rejected', reason: 'Keep the surprise.' });
  });

  test('platform support sees and stops, it does not write; a moderator sees nothing', async () => {
    const { app, join } = await setup();
    await join('Mara');
    await app.journey.simulateCrowd(organizer, undefined);
    const { broadcastId } = await app.notify.send(ana, news('Hello'));
    await expect(app.notify.send(dan, news('From the platform'))).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.notify.board(mihai, undefined)).rejects.toMatchObject({ code: 'forbidden' });
    await app.notify.stop(dan, { broadcastId });
    expect((await app.notify.board(dan, undefined)).broadcasts[0]!.status).toBe('stopped');
  });

  test('with notifications off at the festival only safety messages leave', async () => {
    const { app, join } = await setup();
    await join('Mara');
    const [festival] = await app.access.festivals(irina, undefined);
    await app.access.patchFestival(irina, { festivalId: festival!.id, modules: { push: false } });
    await expect(app.notify.send(ana, news('Hello'))).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.notify.send(ana, news('Rain', { kind: 'safety' }))).resolves.toBeDefined();
  });

  test('a concert in the schedule is announced 15 minutes before it starts', async () => {
    const { app, goTo, join, titles } = await setup();
    const mara = await join('Mara');
    const set = (await app.org.festival(ana, undefined)).concerts.find((c) => Date.parse(c.start) > Date.parse(SATURDAY) + 30 * 60_000)!;
    await app.fan.setSchedule(mara, { concertIds: [set.id] });
    expect(await titles(mara)).toEqual([]);
    await goTo(new Date(Date.parse(set.start) - 14 * 60_000).toISOString());
    expect((await titles(mara))[0]).toMatch(/starts in 15 min/);
  });
});
