import type { Actor, StoredEvent } from '@sidequest/contracts';
import { aurora } from '@sidequest/content';
import { signStationToken } from '@sidequest/engine';
import { describe, expect, it } from 'vitest';
import { NEW_FAN_DEFINITION } from './artist';
import { stationSecret } from './checkin';
import { createApp, type Deps } from './kernel';
import { createMemoryLog } from './memory-log';

const SECRET = 'artist-test-secret';
const REAL_START = Date.parse('2026-12-12T15:00:00Z');
const organizer: Actor = { kind: 'organizer' };
const ostra: Actor = { kind: 'artist', id: 'ostra' };
const fanActor = (id: string): Actor => ({ kind: 'fan', id });

/**
 * Saturday 21:20, during Ostra's set at the Forest Stage (21:00–22:40). Both fans stand in the
 * Forest (F). f-indie likes indie and follows nobody; f-follower picked Ostra at join.
 */
function seeded(): StoredEvent[] {
  const at = new Date(REAL_START).toISOString();
  let seq = 0;
  const e = (type: string, payload: Record<string, unknown>, actor: Actor = { kind: 'system' }): StoredEvent => ({ seq: ++seq, at, type, actor, payload });
  const fan = (fanId: string, artistIds: string[]) => [
    e('fan_joined', { fanId, nickname: `Fan ${fanId}`, tokenHash: `hash-${fanId}` }, fanActor(fanId)),
    e('fan_tastes_set', { fanId, genres: ['indie'], artistIds, isAdult: true }, fanActor(fanId)),
    e('fan_zone_set', { fanId, zoneId: 'F', source: 'manual' }, fanActor(fanId)),
  ];
  return [e('clock_set', { festivalTime: aurora.demoOpensAt, speed: 1 }), ...fan('f-indie', []), ...fan('f-follower', ['ostra'])];
}

function makeApp() {
  const clock = { now: REAL_START };
  let id = 0;
  const log = createMemoryLog(seeded());
  const deps: Deps = { log, content: aurora, secret: SECRET, now: () => clock.now, newId: () => `id-${++id}` };
  return { app: createApp(deps), clock, log };
}

const scanForest = async (app: ReturnType<typeof makeApp>['app'], fanId: string, atMs: number) =>
  app.checkin.scan(fanActor(fanId), { token: (await signStationToken('st-padure', stationSecret(SECRET, 'st-padure'), atMs)).token });

describe('artist panel', () => {
  it('a fan recommended Ostra on Now who checks in at her set is a new fan; a follower from join is not', async () => {
    const { app, clock, log } = makeApp();
    for (const fanId of ['f-indie', 'f-follower']) {
      const now = await app.artist.now(fanActor(fanId), undefined);
      expect(now.items.map((i) => i.questId)).toContain('q-ostra-set');
    }
    clock.now += 5 * 60_000;
    for (const fanId of ['f-indie', 'f-follower']) await scanForest(app, fanId, clock.now);

    const stats = await app.artist.stats(ostra, { artistId: 'ostra' });
    expect(stats.funnel).toEqual({ recommended: 2, seen: 2, started: 0, checkedIn: 2, newFans: 1 });
    expect(stats.sources).toEqual([{ zoneId: 'F', questId: 'q-ostra-set', title: "Be at Ostra's set", newFans: 1 }]);
    expect(stats.definition).toEqual(NEW_FAN_DEFINITION);
    expect(stats.sets.map((s) => s.concertId)).toContain('s-06');

    // Now records each artist quest once per fan, and nothing for the brand quests on it.
    await app.artist.now(fanActor('f-indie'), undefined);
    const shown = (await log.all()).filter((e) => e.type === 'quests_shown');
    expect(shown.map((e) => e.payload)).toEqual([
      { fanId: 'f-indie', questIds: ['q-ostra-set'], surface: 'now' },
      { fanId: 'f-follower', questIds: ['q-ostra-set'], surface: 'now' },
    ]);
  });

  it('a check-in at the set without a recommendation counts no new fan', async () => {
    const { app, clock } = makeApp();
    clock.now += 5 * 60_000;
    await scanForest(app, 'f-indie', clock.now);
    const stats = await app.artist.stats(organizer, { artistId: 'ostra' });
    expect(stats.funnel).toEqual({ recommended: 0, seen: 0, started: 0, checkedIn: 0, newFans: 0 });
  });

  it('an artist reads only its own panel; the organizer reads any', async () => {
    const { app } = makeApp();
    await expect(app.artist.stats(ostra, { artistId: 'nova-kairo' })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.artist.stats(fanActor('f-indie'), { artistId: 'ostra' })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.artist.stats(organizer, { artistId: 'nobody' })).rejects.toMatchObject({ code: 'not_found' });
  });
});
