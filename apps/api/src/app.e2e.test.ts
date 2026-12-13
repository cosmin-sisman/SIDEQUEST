import 'reflect-metadata';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';
import { Test } from '@nestjs/testing';
import { aurora } from '@sidequest/content';
import { mkdtempSync, readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join as joinPath } from 'node:path';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { AppModule } from './app.module';
import { DomainHost, memoryLog } from './domain-host';
import { parseEnv } from './env';
import { configureHttp } from './http';

const ORGANIZER_KEY = 'organizer-key-example';
const STAFF_KEY = 'staff-pulse-key-example';
const OSTRA_KEY = 'artist-ostra-key-example';
const MAIL_DIR = mkdtempSync(joinPath(tmpdir(), 'sq-mail-'));
const env = parseEnv({
  MAIL_DIR,
  MEDIA_DIR: mkdtempSync(joinPath(tmpdir(), 'sq-media-')),
  APP_SECRET: 'test-secret-0123456789',
  ACCESS_KEYS: `organizer=${ORGANIZER_KEY},staff:st-pulse=${STAFF_KEY},artist:ostra=${OSTRA_KEY}`,
});

let nest: NestFastifyApplication;

beforeEach(async () => {
  const moduleRef = await Test.createTestingModule({ imports: [AppModule.with(env, aurora, memoryLog())] }).compile();
  nest = moduleRef.createNestApplication<NestFastifyApplication>(new FastifyAdapter());
  configureHttp(nest);
  await nest.init();
  await nest.getHttpAdapter().getInstance().ready();
});

afterEach(async () => {
  await nest.close();
});

const bearer = (credential: string) => ({ authorization: `Bearer ${credential}` });

async function join(nickname = 'Mira') {
  const res = await nest.inject({ method: 'POST', url: '/api/users', payload: { nickname } });
  expect(res.statusCode).toBe(200);
  return res.json() as { fan: { id: string; nickname: string }; token: string };
}

describe('the API host', () => {
  test('health answers through a Nest controller', async () => {
    const res = await nest.inject({ method: 'GET', url: '/api/health' });
    expect(res.json()).toEqual({ ok: true });
  });

  test('a fan joins, and the token identifies the fan', async () => {
    const { fan, token } = await join();

    const me = await nest.inject({ method: 'GET', url: '/api/me', headers: bearer(token) });

    expect(me.statusCode).toBe(200);
    expect(me.json()).toEqual({ id: fan.id, nickname: 'Mira', points: 0 });
  });

  test('a domain refusal comes back as the fixed error body', async () => {
    const res = await nest.inject({ method: 'POST', url: '/api/users', payload: { nickname: 'A' } });

    expect(res.statusCode).toBe(400);
    expect(res.json()).toEqual({ error: { code: 'bad_request', message: expect.any(String) } });
  });

  test('a malformed JSON body gets the same error body', async () => {
    const res = await nest.inject({ method: 'POST', url: '/api/users', payload: '{"nickname":', headers: { 'content-type': 'application/json' } });

    expect(res.statusCode).toBe(400);
    expect(res.json().error.code).toBe('bad_request');
  });

  test('a login code goes to the mailbox, never back to whoever asked for it', async () => {
    const post = (url: string, payload: object) => nest.inject({ method: 'POST', url, payload });
    const asked = await post('/api/auth/code', { email: 'Mira@example.test', purpose: 'fan_sign_up' });
    const [file] = readdirSync(MAIL_DIR);
    const code = /^Subject: (\d{6})/m.exec(readFileSync(joinPath(MAIL_DIR, file!), 'utf8'))![1]!;
    expect(asked.json()).toEqual({ challengeId: expect.any(String), minutes: 10 });
    expect(asked.body).not.toContain(code);

    const made = await post('/api/auth/fan/register', { challengeId: asked.json().challengeId, code, password: 'a long enough secret', join: { nickname: 'Mira' } });
    expect(made.statusCode).toBe(200);
    const back = await post('/api/auth/fan/password', { email: 'mira@example.test', password: 'a long enough secret' });
    expect(back.json().fan).toEqual(made.json().fan);
    expect((await post('/api/auth/fan/password', { email: 'mira@example.test', password: 'not the right one' })).statusCode).toBe(401);
    const { token } = back.json();
    await post('/api/auth/sign-out', { token });
    expect((await nest.inject({ method: 'GET', url: '/api/me', headers: bearer(token) })).statusCode).toBe(401);
  });

  test('the detailed reports refuse a fan, a shared key and a report that does not exist', async () => {
    const { token } = await join();
    const codes = await Promise.all(
      [token, ORGANIZER_KEY].flatMap((key) => ['fans?who=real', 'people'].map((r) => nest.inject({ method: 'GET', url: `/api/reports/${r}`, headers: bearer(key) }))),
    );
    expect(codes.map((r) => r.statusCode)).toEqual([403, 403, 403, 403]);
    const wrong = await nest.inject({ method: 'POST', url: '/api/reports/salaries/export', headers: bearer(ORGANIZER_KEY), payload: { block: 'x' } });
    expect(wrong.statusCode).toBe(404);
  });

  test('without a credential a fan route is 401, with the wrong role 403', async () => {
    const { token } = await join();

    const anonymous = await nest.inject({ method: 'GET', url: '/api/me' });
    const unknown = await nest.inject({ method: 'GET', url: '/api/me', headers: bearer('not-a-token') });
    const staffOnFanRoute = await nest.inject({ method: 'GET', url: '/api/me', headers: bearer(STAFF_KEY) });
    const fanOnConsole = await nest.inject({ method: 'POST', url: '/api/org/clock', headers: bearer(token), payload: { speed: 10 } });

    expect([anonymous.statusCode, unknown.statusCode, staffOnFanRoute.statusCode, fanOnConsole.statusCode]).toEqual([401, 401, 403, 403]);
    expect(fanOnConsole.json().error.code).toBe('forbidden');
  });

  test('/api/now answers for a fan, or 501 until the fan slice builds it', async () => {
    const { token } = await join();
    const built = typeof (nest.get(DomainHost).app.fan as Record<string, unknown>).now === 'function';

    const res = await nest.inject({ method: 'GET', url: '/api/now', headers: bearer(token) });

    if (built) expect(res.statusCode).toBe(200);
    else expect(res.json()).toEqual({ error: { code: 'not_implemented', message: 'fan.now is not built yet.' } });
  });

  test('an artist key reads its own panel only', async () => {
    const own = await nest.inject({ method: 'GET', url: '/api/artists/ostra/stats', headers: bearer(OSTRA_KEY) });
    const other = await nest.inject({ method: 'GET', url: '/api/artists/nova-kairo/stats', headers: bearer(OSTRA_KEY) });

    expect(own.statusCode).toBe(200);
    expect(own.json()).toMatchObject({ artistId: 'ostra', funnel: { newFans: 0 }, source: 'events' });
    expect(other.json().error.code).toBe('forbidden');
  });

  test('a moved concert shows on Now for a fan who follows the artist, until dismissed (B15)', async () => {
    const joined = await nest.inject({ method: 'POST', url: '/api/users', payload: { nickname: 'Mara', artistIds: ['nova-kairo'] } });
    const token = joined.json().token as string;
    const move = await nest.inject({
      method: 'PATCH',
      url: '/api/org/sets/s-08',
      headers: bearer(ORGANIZER_KEY),
      payload: { start: '2027-07-10T22:30:00+03:00', end: '2027-07-11T00:00:00+03:00' },
    });
    expect(move.statusCode).toBe(200);

    const now = await nest.inject({ method: 'GET', url: '/api/now', headers: bearer(token) });
    expect(now.json().notices).toEqual([
      { concertId: 's-08', artistName: 'Nova Kairo', stageName: 'Main Stage', from: '2027-07-10T22:00:00+03:00', to: '2027-07-10T22:30:00+03:00' },
    ]);

    const dismiss = await nest.inject({ method: 'POST', url: '/api/me/notices/s-08/dismiss', headers: bearer(token) });
    expect(dismiss.statusCode).toBe(200);
    expect((await nest.inject({ method: 'GET', url: '/api/now', headers: bearer(token) })).json().notices).toEqual([]);
  });

  test('the copilot reads a sentence without a model key, and Now follows the intent in its query', async () => {
    const { token } = await join();
    const zone = await nest.inject({ method: 'PUT', url: '/api/me/zone', headers: bearer(token), payload: { zoneId: 'E', source: 'manual' } });
    expect(zone.statusCode).toBe(200);

    const read = await nest.inject({ method: 'POST', url: '/api/copilot', headers: bearer(token), payload: { text: 'I have 40 minutes, want food and Nova Kairo' } });
    expect(read.statusCode).toBe(200);
    expect(read.json()).toEqual({ minutes: 40, wants: ['food'], mustAttendSetId: 's-08', maxWalkMin: null });

    const now = await nest.inject({ method: 'GET', url: '/api/now?minutes=40&wants=food&set=s-08', headers: bearer(token) });
    expect(now.statusCode).toBe(200);
    expect(now.json().copilot.understood).toBe('40 min · food · Nova Kairo 22:00');
    expect(now.json().items.map((i: { questId: string }) => i.questId)).toEqual(['q-taco']);

    const bad = await nest.inject({ method: 'GET', url: '/api/now?wants=pizza', headers: bearer(token) });
    expect(bad.statusCode).toBe(400);
  });

  test('a body that fails its contract schema is refused before the domain runs', async () => {
    const res = await nest.inject({ method: 'POST', url: '/api/org/clock', headers: bearer(ORGANIZER_KEY), payload: { speed: 99 } });

    expect(res.statusCode).toBe(400);
    expect(res.json().error.code).toBe('bad_request');
  });

  test('the organizer sets the clock through the console slice', async () => {
    const res = await nest.inject({
      method: 'POST',
      url: '/api/org/clock',
      headers: bearer(ORGANIZER_KEY),
      payload: { festivalTime: '2027-07-10T22:00:00+03:00', speed: 10 },
    });

    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ speed: 10 });
    const read = await nest.inject({ method: 'GET', url: '/api/org/clock', headers: bearer(ORGANIZER_KEY) });
    expect(read.json()).toMatchObject({ speed: 10 });
  });

  test('the quest editor creates and edits a quest, and the festival serves it (B5)', async () => {
    const payload = {
      type: 'visit',
      title: 'Listen to a set on headphones at Sonic',
      description: '',
      zoneId: 'F',
      stationId: 'st-sonic',
      points: 30,
      durationMin: 5,
      window: { start: '2027-07-10T16:00:00+03:00', end: '2027-07-12T02:00:00+03:00' },
      maxPeople: 50,
      brandId: 'sonic',
      rewardId: null,
    };
    const { token } = await join();
    const refused = await nest.inject({ method: 'POST', url: '/api/admin/editor/quests', headers: bearer(token), payload });
    const invalid = await nest.inject({ method: 'POST', url: '/api/admin/editor/quests', headers: bearer(ORGANIZER_KEY), payload: { ...payload, points: 0 } });
    const created = await nest.inject({ method: 'POST', url: '/api/admin/editor/quests', headers: bearer(ORGANIZER_KEY), payload });
    const id = created.json().quest.id as string;
    const edited = await nest.inject({ method: 'PATCH', url: `/api/admin/editor/quests/${id}`, headers: bearer(ORGANIZER_KEY), payload: { points: 45 } });
    const list = await nest.inject({ method: 'GET', url: '/api/admin/editor/quests', headers: bearer(ORGANIZER_KEY) });
    const festival = await nest.inject({ method: 'GET', url: '/api/festival' });

    expect(refused.statusCode).toBe(403);
    expect(invalid.statusCode).toBe(400);
    expect(created.json()).toMatchObject({ source: 'organizer', maxPeople: 50, quest: { points: 30 } });
    expect(edited.json()).toMatchObject({ quest: { id, points: 45 } });
    expect(list.json().find((r: { quest: { id: string } }) => r.quest.id === id)).toMatchObject({ maxPeople: 50, quest: { points: 45 } });
    expect(festival.json().quests.find((q: { id: string }) => q.id === id)).toMatchObject({ points: 45 });
  });

  test('the campaign assistant proposes 3 quests, and only an approval publishes one (F17)', async () => {
    const org = bearer(ORGANIZER_KEY);
    const objective = '300 visits between 15 and 18, hip-hop audience, 200 prizes';
    const short = await nest.inject({ method: 'POST', url: '/api/brands/pulse/campaign-proposals', headers: org, payload: { objective: 'more' } });
    const proposed = await nest.inject({ method: 'POST', url: '/api/brands/pulse/campaign-proposals', headers: org, payload: { objective } });
    const proposals = proposed.json() as { id: string; source: string; problems: string[]; estimate: { label: string }; draft: { title: string } }[];
    const pending = await nest.inject({ method: 'GET', url: '/api/admin/editor/proposals', headers: org });
    const before = await nest.inject({ method: 'GET', url: '/api/festival' });
    const approved = await nest.inject({ method: 'POST', url: `/api/admin/editor/proposals/${proposals[0]!.id}/approve`, headers: org });
    const after = await nest.inject({ method: 'GET', url: '/api/festival' });
    const title = proposals[0]!.draft.title;

    expect(short.statusCode).toBe(400);
    expect(proposed.statusCode).toBe(200);
    // No model key in tests: the templates for the brand's category answer.
    expect(proposals.map((p) => [p.source, p.problems, p.estimate.label])).toEqual(Array(3).fill(['template', [], 'SIMULATION']));
    expect(pending.json()).toHaveLength(3);
    expect(before.json().quests.map((q: { title: string }) => q.title)).not.toContain(title);
    expect(approved.json()).toMatchObject({ source: 'organizer', quest: { brandId: 'pulse', title } });
    expect(after.json().quests.map((q: { title: string }) => q.title)).toContain(title);
  });

  test('a zone patch sets the density override and the limit, and reads both back', async () => {
    const zoneId = aurora.zones[0]!.id;

    const both = await nest.inject({ method: 'PATCH', url: `/api/admin/zones/${zoneId}`, headers: bearer(ORGANIZER_KEY), payload: { maxPeople: 3, densityOverride: 0.9 } });
    const limitOnly = await nest.inject({ method: 'PATCH', url: `/api/admin/zones/${zoneId}`, headers: bearer(ORGANIZER_KEY), payload: { maxPeople: 5 } });

    expect(both.json()).toEqual({ zoneId, maxPeople: 3, densityOverride: 0.9 });
    expect(limitOnly.json()).toEqual({ zoneId, maxPeople: 5, densityOverride: 0.9 });
  });

  test('a connected stream receives the events a POST records', async () => {
    await nest.listen(0, '127.0.0.1');
    const address = nest.getHttpServer().address() as { port: number };
    const abort = new AbortController();
    const res = await fetch(`http://127.0.0.1:${address.port}/api/events`, { signal: abort.signal });
    const reader = res.body!.getReader();
    let text = new TextDecoder().decode((await reader.read()).value);
    expect(text).toContain(': connected');

    // The first command on the fresh log records the seeded clock_set, then fan_joined (private).
    await join();
    while (!text.includes('"type":"clock"')) text += new TextDecoder().decode((await reader.read()).value);
    abort.abort();

    expect(text).toContain('id: 1\ndata: {"seq":1,"type":"clock"');
  });

  test('the stream replays what follows Last-Event-ID', async () => {
    await join();
    await nest.listen(0, '127.0.0.1');
    const address = nest.getHttpServer().address() as { port: number };
    const abort = new AbortController();

    const res = await fetch(`http://127.0.0.1:${address.port}/api/events`, { headers: { 'last-event-id': '0' }, signal: abort.signal });
    const reader = res.body!.getReader();
    let text = '';
    while (!text.includes('"type":"clock"')) text += new TextDecoder().decode((await reader.read()).value);
    abort.abort();

    expect(res.headers.get('content-type')).toBe('text/event-stream');
    // The seeded clock_set is seq 1; fan_joined is private, so it never reaches the public stream.
    expect(text).toContain('id: 1\ndata: {"seq":1,"type":"clock","data":{"festivalTime":"2027-07-10T21:20:00+03:00","speed":1}}');
    expect(text).not.toContain('Mira');
  });
  test('a UGC moment: the file is stored, the clip needs the Forest Stage check-in, and approval gives the points (F18)', async () => {
    const { token } = await join();
    const bytes = Buffer.from('not really a video, but bytes');
    const upload = await nest.inject({ method: 'POST', url: '/api/media', headers: { ...bearer(token), 'content-type': 'video/mp4' }, payload: bytes });
    expect(upload.statusCode).toBe(200);
    const { mediaId } = upload.json() as { mediaId: string };
    const served = await nest.inject({ method: 'GET', url: `/api/media/${mediaId}` });
    expect(served.statusCode).toBe(200);
    expect(served.headers['content-type']).toBe('video/mp4');
    expect(served.rawPayload.equals(bytes)).toBe(true);
    expect((await nest.inject({ method: 'POST', url: '/api/media', headers: { 'content-type': 'video/mp4' }, payload: bytes })).statusCode).toBe(401);
    expect((await nest.inject({ method: 'POST', url: '/api/media', headers: bearer(token), payload: { a: 1 } })).statusCode).toBe(400);

    const moment = { mediaId, kind: 'clip', durationSec: 8, consent: { artist: true, festival: true } };
    const early = await nest.inject({ method: 'POST', url: '/api/quests/q-ugc-ostra/ugc', headers: bearer(token), payload: moment });
    expect(early.statusCode).toBe(409);
    expect(early.json().error.code).toBe('no_anchor');

    const qr = await nest.inject({ method: 'GET', url: '/api/stations/st-padure/qr', headers: bearer(ORGANIZER_KEY) });
    const scan = await nest.inject({ method: 'POST', url: '/api/checkins', headers: bearer(token), payload: { token: qr.json().url.slice(3) } });
    expect(scan.statusCode).toBe(200);

    const sent = await nest.inject({ method: 'POST', url: '/api/quests/q-ugc-ostra/ugc', headers: bearer(token), payload: moment });
    expect(sent.statusCode).toBe(200);
    const { submissionId } = sent.json() as { submissionId: string };

    expect((await nest.inject({ method: 'GET', url: '/api/org/ugc', headers: bearer(token) })).statusCode).toBe(403);
    const queue = await nest.inject({ method: 'GET', url: '/api/org/ugc', headers: bearer(ORGANIZER_KEY) });
    expect(queue.json()).toMatchObject([{ submissionId, status: 'pending', nickname: 'Mira', anchor: { stationId: 'st-padure' } }]);
    const noReason = await nest.inject({ method: 'POST', url: `/api/org/ugc/${submissionId}/moderate`, headers: bearer(ORGANIZER_KEY), payload: { decision: 'rejected' } });
    expect(noReason.statusCode).toBe(400);
    const approved = await nest.inject({ method: 'POST', url: `/api/org/ugc/${submissionId}/moderate`, headers: bearer(ORGANIZER_KEY), payload: { decision: 'approved' } });
    expect(approved.statusCode).toBe(200);

    const mine = await nest.inject({ method: 'GET', url: '/api/me/ugc', headers: bearer(token) });
    expect(mine.json()).toMatchObject([{ submissionId, status: 'approved', nickname: null }]);
    expect(mine.json()[0].pointsAwarded).toBeGreaterThan(0);
  });

  test('an invitation becomes an account whose role decides every call, until it is suspended', async () => {
    const call = (method: 'GET' | 'POST' | 'PATCH', url: string, credential: string, payload?: object) => nest.inject({ method, url, headers: bearer(credential), ...(payload ? { payload } : {}) });
    const invited = await call('POST', '/api/team/invitations', ORGANIZER_KEY, { name: 'Bogdan', email: 'bogdan@example.test', role: 'brand_owner', scopeIds: ['pulse'] });
    expect(invited.statusCode).toBe(200);
    const { token: link } = invited.json() as { token: string };

    const accepted = await nest.inject({ method: 'POST', url: '/api/auth/accept', payload: { token: link } });
    expect(accepted.statusCode).toBe(200);
    const { token, account } = accepted.json() as { token: string; account: { id: string } };
    expect((await nest.inject({ method: 'POST', url: '/api/auth/accept', payload: { token: link } })).statusCode).not.toBe(200);

    expect((await call('GET', '/api/auth/me', token)).json()).toMatchObject({ level: 'brand', account: { membership: { role: 'brand_owner', scopeIds: ['pulse'] } } });
    expect((await call('GET', '/api/brands/pulse/admin', token)).statusCode).toBe(200);
    expect((await call('GET', '/api/brands/volta/admin', token)).statusCode).toBe(403);
    expect((await call('GET', '/api/org/clock', token)).statusCode).toBe(200);
    for (const url of ['/api/org/brands', '/api/audit', '/api/platform/roles', '/api/org/ugc']) expect((await call('GET', url, token)).statusCode).toBe(403);
    expect((await call('POST', '/api/org/clock', token, { speed: 0 })).statusCode).toBe(403);
    expect((await call('GET', '/api/me', token)).statusCode).toBe(403);

    const asked = await call('POST', '/api/brands/pulse/quest-requests', token, {
      type: 'visit', title: 'Second smoothie', description: 'Come back with a friend.', zoneId: 'D', stationId: 'st-pulse',
      points: 30, durationMin: 10, window: null, maxPeople: null, rewardId: null,
    });
    expect(asked.json()).toMatchObject([{ source: 'brand', status: 'proposed' }]);

    expect((await call('PATCH', `/api/team/accounts/${account.id}`, ORGANIZER_KEY, { status: 'suspended' })).statusCode).toBe(200);
    expect((await call('GET', '/api/brands/pulse/admin', token)).statusCode).toBe(401);
  });
});
