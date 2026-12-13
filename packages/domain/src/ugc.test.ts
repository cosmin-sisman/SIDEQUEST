import { aurora } from '@sidequest/content';
import { signStationToken } from '@sidequest/engine';
import { describe, expect, it } from 'vitest';
import { stationSecret } from './checkin';
import { createApp } from './kernel';
import { createMemoryLog } from './memory-log';
import { moments } from './ugc';

const SECRET = 'test-secret';
const organizer = { kind: 'organizer' as const };
const MIN = 60_000;

function setup() {
  const clock = { now: Date.parse('2026-12-12T15:00:00Z') };
  let n = 0;
  const app = createApp({ log: createMemoryLog(), content: aurora, secret: SECRET, now: () => clock.now, newId: () => `id-${++n}` });
  return { app, clock };
}
type App = ReturnType<typeof setup>['app'];

async function join(app: App, nickname: string) {
  const joined = await app.session.join({ kind: 'fan' }, { nickname, genres: ['hiphop'], artistIds: ['ostra'], isAdult: true });
  return { kind: 'fan' as const, id: joined.fan.id };
}

const scan = async (app: App, fan: { kind: 'fan'; id: string }, stationId: string, atMs: number) =>
  app.checkin.scan(fan, { token: (await signStationToken(stationId, stationSecret(SECRET, stationId), atMs)).token });

const clip = (consent = { artist: true, festival: false }) => ({
  questId: 'q-ugc-ostra',
  mediaId: 'media-1',
  kind: 'clip' as const,
  durationSec: 9,
  consent,
});

describe('UGC missions (F18)', () => {
  it('Mara: a clip at Ostra is refused without the Forest Stage check-in, taken after it, and stores her consent', async () => {
    const { app, clock } = setup();
    const mara = await join(app, 'Mara');

    await expect(app.ugc.submit(mara, clip())).rejects.toMatchObject({ code: 'no_anchor' });

    await scan(app, mara, 'st-padure', clock.now);
    clock.now += 10 * MIN;
    const sent = await app.ugc.submit(mara, clip());

    expect(sent).toMatchObject({
      questId: 'q-ugc-ostra',
      status: 'pending',
      consent: { artist: true, festival: false },
      anchor: { stationId: 'st-padure', stationName: 'Forest Stage QR' },
      pointsAwarded: null,
    });
    expect(sent.anchor.checkinTime).not.toBeNull();
    expect(await app.ugc.mine(mara, undefined)).toMatchObject([{ submissionId: sent.submissionId, status: 'pending' }]);
  });

  it('the anchor expires 30 festival minutes after the check-in', async () => {
    const { app, clock } = setup();
    const mara = await join(app, 'Mara');
    await scan(app, mara, 'st-padure', clock.now);
    clock.now += 31 * MIN;
    await expect(app.ugc.submit(mara, clip())).rejects.toMatchObject({ code: 'no_anchor' });
  });

  it('refuses a photo where a clip is asked, and a clip outside 5–15 s', async () => {
    const { app, clock } = setup();
    const mara = await join(app, 'Mara');
    await scan(app, mara, 'st-padure', clock.now);
    await expect(app.ugc.submit(mara, { ...clip(), kind: 'photo', durationSec: null })).rejects.toMatchObject({ code: 'bad_media' });
    await expect(app.ugc.submit(mara, { ...clip(), durationSec: 20 })).rejects.toMatchObject({ code: 'bad_media' });
    await expect(app.ugc.submit(mara, { ...clip(), durationSec: 3 })).rejects.toMatchObject({ code: 'bad_media' });
  });

  it('approval gives the points once; the moment reaches only the audiences the fan agreed to', async () => {
    const { app, clock } = setup();
    const mara = await join(app, 'Mara');
    const teo = await join(app, 'Teo');
    await scan(app, mara, 'st-padure', clock.now);
    await scan(app, teo, 'st-padure', clock.now);
    const pointsBefore = (await app.session.me(mara, undefined)).points;

    const hers = await app.ugc.submit(mara, clip({ artist: true, festival: false }));
    const his = await app.ugc.submit(teo, clip({ artist: false, festival: true }));
    expect(moments(await app.state(), { artistId: 'ostra' })).toEqual([]);

    await app.ugc.moderate(organizer, { submissionId: hers.submissionId, decision: 'approved' });
    await app.ugc.moderate(organizer, { submissionId: his.submissionId, decision: 'approved' });

    const [approved] = await app.ugc.mine(mara, undefined);
    expect(approved).toMatchObject({ status: 'approved' });
    // 80 points, 2× if the Forest Stage zone is quiet (F7).
    expect([80, 160]).toContain(approved!.pointsAwarded);
    expect((await app.session.me(mara, undefined)).points).toBe(pointsBefore + approved!.pointsAwarded!);

    const state = await app.state();
    expect(moments(state, { artistId: 'ostra' }).map((m) => m.submissionId)).toEqual([hers.submissionId]);
    expect(moments(state, { festival: true }).map((m) => m.submissionId)).toEqual([his.submissionId]);
    expect(moments(state, { artistId: 'nova-kairo' })).toEqual([]);
    expect(moments(state, { artistId: 'ostra' })[0]).toMatchObject({ kind: 'clip', mediaId: 'media-1', artistId: 'ostra', stageZoneId: 'F' });

    await expect(app.ugc.moderate(organizer, { submissionId: hers.submissionId, decision: 'approved' })).rejects.toMatchObject({
      code: 'already_done',
    });
    await expect(app.ugc.submit(mara, clip())).rejects.toMatchObject({ code: 'already_done' });
  });

  it('a rejection keeps the reason and gives no points; a withdrawn moment leaves the recaps', async () => {
    const { app, clock } = setup();
    const mara = await join(app, 'Mara');
    await scan(app, mara, 'st-padure', clock.now);
    const first = await app.ugc.submit(mara, clip({ artist: true, festival: true }));
    await app.ugc.moderate(organizer, { submissionId: first.submissionId, decision: 'rejected', reason: 'Faces up close' });
    expect((await app.ugc.mine(mara, undefined))[0]).toMatchObject({ status: 'rejected', reason: 'Faces up close', pointsAwarded: null });

    // A rejected moment can be sent again.
    const second = await app.ugc.submit(mara, clip({ artist: true, festival: true }));
    await app.ugc.moderate(organizer, { submissionId: second.submissionId, decision: 'approved' });
    expect(moments(await app.state(), { festival: true })).toHaveLength(1);

    await app.ugc.withdraw(mara, { submissionId: second.submissionId });
    const state = await app.state();
    expect(moments(state, { festival: true })).toEqual([]);
    expect(moments(state, { artistId: 'ostra' })).toEqual([]);
    // Withdrawing keeps the points, and cannot be used to earn them twice.
    const points = (await app.session.me(mara, undefined)).points;
    await expect(app.ugc.submit(mara, clip())).rejects.toMatchObject({ code: 'already_done' });
    expect((await app.session.me(mara, undefined)).points).toBe(points);
  });

  it('only the organizer moderates, and a fan cannot withdraw another fan\'s moment', async () => {
    const { app, clock } = setup();
    const mara = await join(app, 'Mara');
    const teo = await join(app, 'Teo');
    await scan(app, mara, 'st-padure', clock.now);
    const sent = await app.ugc.submit(mara, clip());
    await expect(app.ugc.moderate(mara, { submissionId: sent.submissionId, decision: 'approved' })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.ugc.queue(mara, undefined)).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.ugc.withdraw(teo, { submissionId: sent.submissionId })).rejects.toMatchObject({ code: 'not_found' });
    expect(await app.ugc.queue(organizer, undefined)).toMatchObject([{ submissionId: sent.submissionId, nickname: 'Mara', status: 'pending' }]);
  });

  it('a photo quest without a station needs no check-in', async () => {
    const { app } = setup();
    const mara = await join(app, 'Mara');
    const sent = await app.ugc.submit(mara, {
      questId: 'q-ugc-fit',
      mediaId: 'media-2',
      kind: 'photo',
      durationSec: null,
      consent: { artist: false, festival: false },
    });
    expect(sent.anchor).toEqual({ stationId: null, stationName: null, checkinTime: null });
  });

  const cupPhoto = (seen: { label: string; score: number } | null) => ({
    questId: 'q-photo-smoothie', mediaId: 'media-3', kind: 'photo' as const, durationSec: null, consent: { artist: true, festival: true }, seen,
  });

  it('a photo quest pays on the spot when the phone is sure it saw the object, and never joins a recap', async () => {
    const { app, clock } = setup();
    const mara = await join(app, 'Mara');
    await expect(app.ugc.submit(mara, cupPhoto({ label: 'cup', score: 0.9 }))).rejects.toMatchObject({ code: 'no_anchor' });
    await scan(app, mara, 'st-pulse', clock.now);
    const before = (await app.session.me(mara, undefined)).points;
    const sent = await app.ugc.submit(mara, cupPhoto({ label: 'cup', score: 0.9 }));
    expect(sent).toMatchObject({ status: 'approved', decidedBy: 'ai', seen: { label: 'cup' }, consent: { artist: false, festival: false } });
    expect((await app.session.me(mara, undefined)).points).toBe(before + sent.pointsAwarded!);
    expect(sent.pointsAwarded).toBeGreaterThan(0);
  });

  it('an unsure or wrong photo waits for a person, who can still approve it', async () => {
    for (const seen of [null, { label: 'cup', score: 0.3 }, { label: 'dog', score: 0.95 }]) {
      const { app, clock } = setup();
      const mara = await join(app, 'Mara');
      await scan(app, mara, 'st-pulse', clock.now);
      const sent = await app.ugc.submit(mara, cupPhoto(seen));
      expect(sent).toMatchObject({ status: 'pending', decidedBy: null, pointsAwarded: null, seen });
      await app.ugc.moderate(organizer, { submissionId: sent.submissionId, decision: 'approved' });
      expect((await app.ugc.mine(mara, undefined))[0]).toMatchObject({ status: 'approved', decidedBy: 'person' });
    }
  });
});
