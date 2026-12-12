import { aurora } from '@sidequest/content';
import { createApp } from '@sidequest/domain';
import { afterAll, describe, expect, test } from 'vitest';
import { PgEventLog } from './pg-log';

// Runs against a real Postgres only when TEST_DATABASE_URL is set (the local Supabase:
// postgresql://postgres:postgres@127.0.0.1:56322/postgres). Each run uses its own table.
const url = process.env.TEST_DATABASE_URL;
const table = `events_test_${Date.now()}`;
const logs: PgEventLog[] = [];

afterAll(async () => {
  await logs[0]?.dropTableAndClose();
  for (const log of logs.slice(1)) await log.close();
});

describe.skipIf(!url)('the Postgres event log', () => {
  test('a reconnected log replays to the same state, and the fan token still works', async () => {
    let id = 0;
    const deps = (log: PgEventLog) => ({
      log,
      content: aurora,
      secret: 'test-secret',
      now: () => Date.parse('2026-12-12T16:00:00Z'),
      newId: () => `id-${Date.now()}-${++id}`,
    });
    const first = await PgEventLog.connect(url!, table);
    logs.push(first);
    const before = createApp(deps(first));
    const { fan, token } = await before.session.join({ kind: 'system' }, { nickname: 'Mira' });

    const second = await PgEventLog.connect(url!, table);
    logs.push(second);
    const after = createApp(deps(second));

    expect(await after.state()).toEqual(await before.state());
    expect(await after.session.fanIdForToken({ kind: 'system' }, { token })).toBe(fan.id);
    const stored = await second.all();
    expect(stored.map((e) => e.seq)).toEqual([1, 2]);
    expect(stored[1]!.at).toBe('2026-12-12T16:00:00.000Z');
  });
});
