import { aurora } from '@sidequest/content';
import { NowQuery, nowQueryOf } from '@sidequest/contracts';
import { describe, expect, it } from 'vitest';
import { parseIntent, understood, type CopilotSet } from './copilot';
import { createApp } from './kernel';
import { createMemoryLog } from './memory-log';

const REAL_NOW = Date.parse('2026-12-12T15:00:00Z');

/** Mara (hip-hop, house, follows Nova Kairo) in the food court (E), Saturday 21:20, as in D6. */
async function maraInE() {
  let n = 0;
  const app = createApp({ log: createMemoryLog(), content: aurora, secret: 'test-secret', now: () => REAL_NOW, newId: () => `id-${++n}` });
  const joined = await app.session.join({ kind: 'fan' }, { nickname: 'Mara', genres: ['hiphop', 'house'], artistIds: ['nova-kairo'], isAdult: true });
  const mara = { kind: 'fan' as const, id: joined.fan.id };
  await app.fan.setZone(mara, { zoneId: 'E', source: 'manual' });
  return { app, mara };
}

const SETS: CopilotSet[] = [
  { setId: 's-06', artistName: 'Ostra', start: '2027-07-10T21:00:00+03:00' },
  { setId: 's-08', artistName: 'Nova Kairo', start: '2027-07-10T22:00:00+03:00' },
];

describe('copilot (F16, §11.1)', () => {
  it('Mara: "I have 40 minutes, want food and Nova Kairo" → only food, feasible for 22:00, and the Understood line', async () => {
    const { app, mara } = await maraInE();
    const { intent } = await app.fan.copilot(mara, { text: 'I have 40 minutes, want food and Nova Kairo' });
    expect(intent).toEqual({ minutes: 40, wants: ['food'], mustAttendSetId: 's-08', maxWalkMin: null });

    const now = await app.fan.now(mara, { intent });
    expect(now.copilot).toEqual({ intent, understood: '40 min · food · Nova Kairo 22:00' });
    expect(now.nextConcert).toMatchObject({ artistName: 'Nova Kairo' });
    // Taco Lab is the only food stand: 3 min walk, 9 min, 4 min on to the Main Stage, 10 min buffer → 14 to spare.
    expect(now.items.map((i) => [i.questId, i.walkMin, i.slackMin])).toEqual([['q-taco', 3, 14]]);
    expect(now.items[0]!.reasons[0]).toBe('3 min walk, in time for Nova Kairo (22:00)');
  });

  it('without an intent (or an empty one) Now is the D6 plan, with no copilot field', async () => {
    const { app, mara } = await maraInE();
    const plain = await app.fan.now(mara, undefined);
    expect(plain.copilot).toBeUndefined();
    expect(plain.items.map((i) => [i.questId, i.pointsShown, i.slackMin])).toEqual(
      expect.arrayContaining([
        ['q-pulse', 80, 19],
        ['q-ostra-set', 120, 1],
        ['q-taco', 80, 14],
      ]),
    );
    const empty = await app.fan.now(mara, { intent: { minutes: null, wants: [], mustAttendSetId: null, maxWalkMin: null } });
    expect(empty.items).toEqual(plain.items);
    expect(empty.copilot).toBeUndefined();
  });

  it('the chips read as intents', () => {
    expect(parseIntent('Food nearby', SETS)).toEqual({ minutes: null, wants: ['food'], mustAttendSetId: null, maxWalkMin: 5 });
    expect(parseIntent('Before Nova Kairo', SETS)).toMatchObject({ mustAttendSetId: 's-08', wants: [] });
    expect(parseIntent('Quiet zone', SETS)).toMatchObject({ wants: ['quiet'] });
    expect(parseIntent('Max 5 min walk', SETS)).toEqual({ minutes: null, wants: [], mustAttendSetId: null, maxWalkMin: 5 });
  });

  it('reads Romanian, hours, and a walk limit apart from the time budget', () => {
    expect(parseIntent('am 40 de minute, vreau să mănânc și să prind Nova Kairo', SETS)).toEqual({ // english-check: allow — the spec's Romanian sentence (§11.1)
      minutes: 40,
      wants: ['food'],
      mustAttendSetId: 's-08',
      maxWalkMin: null,
    });
    expect(parseIntent('1 hour, something quiet, 5 minutes away at most', SETS)).toEqual({
      minutes: 60,
      wants: ['quiet'],
      mustAttendSetId: null,
      maxWalkMin: 5,
    });
    expect(parseIntent('hello', SETS)).toEqual({ minutes: null, wants: [], mustAttendSetId: null, maxWalkMin: null });
  });

  it('writes the Understood line in the festival clock', () => {
    expect(understood({ minutes: 30, wants: ['drink', 'quiet'], mustAttendSetId: 's-06', maxWalkMin: 5 }, SETS, 'Europe/Bucharest')).toBe(
      '30 min · drinks · quiet zone · Ostra 21:00 · max 5 min walk',
    );
  });

  it('GET /api/now carries an intent in its query and back', () => {
    const intent = { minutes: 40, wants: ['food' as const], mustAttendSetId: 's-08', maxWalkMin: null };
    const query = nowQueryOf(intent);
    expect(query).toBe('?minutes=40&wants=food&set=s-08');
    expect(NowQuery.parse(Object.fromEntries(new URLSearchParams(query)))).toEqual({ intent });
    expect(NowQuery.parse({})).toEqual({});
  });
});
