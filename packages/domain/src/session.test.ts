import type { Festival } from '@sidequest/contracts';
import { describe, expect, test } from 'vitest';
import { createApp, type Deps } from './kernel';
import { createMemoryLog } from './memory-log';

const content = {
  id: 'test-fest',
  name: 'Test Fest',
  timezone: 'Europe/Bucharest',
  days: ['2027-07-10'],
  demoOpensAt: '2027-07-10T21:20:00+03:00',
  zones: [],
  stages: [],
  stations: [],
  brands: [],
  artists: [],
  concerts: [],
  quests: [],
  rewards: [],
  chains: [],
  walkMinutes: {},
} as unknown as Festival;

function makeApp() {
  let id = 0;
  const deps: Deps = {
    log: createMemoryLog(),
    content,
    secret: 'test-secret',
    now: () => Date.parse('2026-12-12T15:00:00Z'),
    newId: () => `00000000-0000-4000-8000-${String(++id).padStart(12, '0')}`,
  };
  return { app: createApp(deps), deps };
}

const system = { kind: 'system' } as const;

describe('the session slice', () => {
  test('a fan joins, and the token finds the fan again', async () => {
    const { app, deps } = makeApp();

    const joined = await app.session.join(system, { nickname: '  Mira  ', genres: ['techno'] });

    expect(joined.fan.nickname).toBe('Mira');
    expect(await app.session.fanIdForToken(system, { token: joined.token })).toBe(joined.fan.id);
    expect(await app.session.fanIdForToken(system, { token: 'someone-else' })).toBeNull();
    expect(await app.session.me({ kind: 'fan', id: joined.fan.id }, undefined)).toEqual({ id: joined.fan.id, nickname: 'Mira', points: 0 });
    const types = (await deps.log.all()).map((e) => e.type);
    expect(types).toEqual(['clock_set', 'fan_joined', 'fan_tastes_set']);
  });

  test('the log holds only the hash of the token', async () => {
    const { app, deps } = makeApp();

    const { token } = await app.session.join(system, { nickname: 'Tudor' });

    expect(JSON.stringify(await deps.log.all())).not.toContain(token);
  });

  test('a nickname outside 2 to 20 characters is refused', async () => {
    const { app } = makeApp();

    await expect(app.session.join(system, { nickname: ' A ' })).rejects.toMatchObject({ code: 'bad_request' });
    await expect(app.session.join(system, { nickname: 'x'.repeat(21) })).rejects.toMatchObject({ code: 'bad_request' });
  });

  test('me without a joined fan is unauthorized', async () => {
    const { app } = makeApp();

    await expect(app.session.me({ kind: 'fan', id: 'nobody' }, undefined)).rejects.toMatchObject({ code: 'unauthorized' });
  });
});
