import { aurora } from '@sidequest/content';
import { describe, expect, it } from 'vitest';
import { createApp } from './kernel';
import { createMemoryLog } from './memory-log';

const REAL_NOW = Date.parse('2026-12-12T15:00:00Z');
const organizer = { kind: 'organizer' as const };

function setup() {
  let n = 0;
  return createApp({ log: createMemoryLog(), content: aurora, secret: 'test-secret', now: () => REAL_NOW, newId: () => `id-${++n}` });
}

async function join(app: ReturnType<typeof setup>, nickname: string, artistIds: string[]) {
  const joined = await app.session.join({ kind: 'fan' }, { nickname, genres: ['hiphop'], artistIds, isAdult: true });
  const fan = { kind: 'fan' as const, id: joined.fan.id };
  await app.fan.setZone(fan, { zoneId: 'E', source: 'manual' });
  return fan;
}

/** Console → Move a concert → "+30" at Nova Kairo (B14), as the demo does it. */
const moveNovaKairo = (app: ReturnType<typeof setup>, start = '2027-07-10T22:30:00+03:00', end = '2027-07-11T00:00:00+03:00') =>
  app.org.moveConcert(organizer, { concertId: 's-08', start, end });

describe('moved-concert notices (B15)', () => {
  it('Mara, who follows Nova Kairo, gets the notice after the move; a fan without her does not', async () => {
    const app = setup();
    const mara = await join(app, 'Mara', ['nova-kairo']);
    const teo = await join(app, 'Teo', []);
    expect((await app.fan.now(mara, undefined)).notices).toEqual([]);

    await moveNovaKairo(app);

    expect((await app.fan.now(mara, undefined)).notices).toEqual([
      { concertId: 's-08', artistName: 'Nova Kairo', stageName: 'Main Stage', from: '2027-07-10T22:00:00+03:00', to: '2027-07-10T22:30:00+03:00' },
    ]);
    expect((await app.fan.now(teo, undefined)).notices).toEqual([]);
    // A fan who put the set in the schedule gets it too.
    await app.fan.setSchedule(teo, { concertIds: ['s-08'] });
    expect((await app.fan.now(teo, undefined)).notices).toHaveLength(1);
  });

  it('a dismissed notice stays dismissed, until the concert moves again', async () => {
    const app = setup();
    const mara = await join(app, 'Mara', ['nova-kairo']);
    await moveNovaKairo(app);
    await app.fan.dismissNotice(mara, { concertId: 's-08' });
    expect((await app.fan.now(mara, undefined)).notices).toEqual([]);
    // From the log again, as after a reload of the server: still dismissed.
    expect((await app.fan.now(mara, undefined)).notices).toEqual([]);

    await moveNovaKairo(app, '2027-07-10T23:00:00+03:00', '2027-07-11T00:30:00+03:00');
    expect((await app.fan.now(mara, undefined)).notices).toMatchObject([{ to: '2027-07-10T23:00:00+03:00' }]);
  });

  it('a concert moved back to its programme time shows no notice', async () => {
    const app = setup();
    const mara = await join(app, 'Mara', ['nova-kairo']);
    await moveNovaKairo(app);
    await moveNovaKairo(app, '2027-07-10T19:00:00Z', '2027-07-10T20:30:00Z');
    expect((await app.fan.now(mara, undefined)).notices).toEqual([]);
  });

  it('refuses an unknown concert', async () => {
    const app = setup();
    const mara = await join(app, 'Mara', []);
    await expect(app.fan.dismissNotice(mara, { concertId: 's-nope' })).rejects.toMatchObject({ code: 'not_found' });
  });
});
