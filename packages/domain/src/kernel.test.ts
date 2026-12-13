import type { Actor, Festival, StoredEvent } from '@sidequest/contracts';
import { describe, expect, test } from 'vitest';
import { createApp, createKernel, DomainError, LogMoved, newEvent, type Ctx, type Decision, type Deps } from './kernel';
import { createMemoryLog } from './memory-log';
import * as org from './org';
import { slices } from './state';

const content: Festival = {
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
};

const organizer: Actor = { kind: 'organizer' };
const realStart = Date.parse('2026-12-12T15:00:00Z');

function makeDeps(events: StoredEvent[] = []) {
  const clock = { now: realStart };
  let id = 0;
  const deps: Deps = {
    log: createMemoryLog(events),
    content,
    secret: 'test-secret',
    now: () => clock.now,
    newId: () => `id-${++id}`,
  };
  return { deps, clock };
}

/** Yields a few microtasks, so an unserialized second command would read the state before the first one appends. */
const pause = async () => {
  for (let i = 0; i < 5; i++) await Promise.resolve();
};

/** A test slice: a counter whose command reads state, waits, then records the next value. */
const counter = {
  initial: { n: 0 },
  reduce: (state: { n: number }, event: StoredEvent) => (event.type === 'test_counted' ? { n: event.payload.n as number } : state),
  queries: {
    festivalNow: (_state: unknown, ctx: Ctx) => ctx.festivalNowMs,
  },
  commands: {
    bump: async (state: { counter: { n: number } }, _ctx: Ctx, actor: Actor): Promise<Decision<number>> => {
      const n = state.counter.n + 1;
      await pause();
      return { events: [{ type: 'test_counted', actor, payload: { n } }], result: n };
    },
    refuse: (_state: unknown, _ctx: Ctx, actor: Actor): Decision<never> => ({
      events: [{ type: 'test_refused', actor, payload: {} }],
      error: new DomainError('no_places', 'No places left'),
    }),
    join: (_state: unknown, _ctx: Ctx, actor: Actor, input: { fanId: string; nickname: string }): Decision<void> => ({
      events: [newEvent('fan_joined', actor, { ...input, tokenHash: 'hash' })],
    }),
    setClock: (_state: unknown, _ctx: Ctx, actor: Actor, input: { festivalTime: string; speed: number }): Decision<void> => ({
      events: [newEvent('clock_set', actor, input)],
    }),
  },
};

describe('the domain kernel', () => {
  test('two commands dispatched together run one after the other', async () => {
    const { deps } = makeDeps();
    const app = createKernel(deps, { org, counter });

    const results = await Promise.all([app.counter.bump(organizer, undefined), app.counter.bump(organizer, undefined)]);

    expect(results).toEqual([1, 2]);
    const counted = (await deps.log.all()).filter((e) => e.type === 'test_counted');
    expect(counted.map((e) => e.payload.n)).toEqual([1, 2]);
    expect(counted[0]!.seq).toBeLessThan(counted[1]!.seq);
  });

  test('a command that returns an error with events records them and rejects', async () => {
    const { deps } = makeDeps();
    const app = createKernel(deps, { org, counter });

    await expect(app.counter.refuse(organizer, undefined)).rejects.toMatchObject({ code: 'no_places' });

    expect((await deps.log.all()).map((e) => e.type)).toContain('test_refused');
  });

  test('the fold of a reloaded log equals the live state', async () => {
    const { deps } = makeDeps();
    const live = createKernel(deps, { ...slices, counter });
    await live.counter.join(organizer, { fanId: 'fan-1', nickname: 'Mira' });
    await live.counter.bump(organizer, undefined);
    await live.counter.join(organizer, { fanId: 'fan-2', nickname: 'Tudor' });

    const reloaded = createKernel(makeDeps(await deps.log.all()).deps, { ...slices, counter });

    expect(await reloaded.state()).toEqual(await live.state());
    expect((await live.state()).fan.ids).toEqual(['fan-1', 'fan-2']);
  });

  test('an empty log starts at the demo opening, at speed 1', async () => {
    const { deps, clock } = makeDeps();
    const app = createKernel(deps, { org, counter });

    expect(await app.counter.festivalNow(organizer, undefined)).toBe(Date.parse('2027-07-10T21:20:00+03:00'));
    clock.now += 60_000;
    expect(await app.counter.festivalNow(organizer, undefined)).toBe(Date.parse('2027-07-10T21:21:00+03:00'));
  });

  test('festival time follows clock_set at speed 10', async () => {
    const { deps, clock } = makeDeps();
    const app = createKernel(deps, { org, counter });

    await app.counter.setClock(organizer, { festivalTime: '2027-07-10T22:00:00+03:00', speed: 10 });
    clock.now += 60_000;

    expect(await app.counter.festivalNow(organizer, undefined)).toBe(Date.parse('2027-07-10T22:10:00+03:00'));
  });

  test('density rises in the zone whose stage is playing', async () => {
    const { deps } = makeDeps();
    deps.content = {
      ...content,
      zones: [
        { id: 'zone-f', name: 'Zone F', capacity: 1000, baseRho: 0.15 },
        { id: 'zone-b', name: 'Zone B', capacity: 1000, baseRho: 0.3 },
      ],
      stages: [{ id: 'stage-f', name: 'Stage F', zoneId: 'zone-f' }],
      concerts: [{ id: 'set-1', artistId: 'artist-1', stageId: 'stage-f', start: '2027-07-10T21:00:00+03:00', end: '2027-07-10T22:00:00+03:00', popularity: 1 }],
    } as Festival;
    const app = createKernel(deps, { org, counter: { ...counter, queries: { density: (state: any, ctx: Ctx) => org.densityByZone(state, ctx) } } });

    const density = await app.counter.density(organizer, undefined);

    expect(density['zone-f']).toBeCloseTo(0.55);
    expect(density['zone-b']).toBeCloseTo(0.3);
  });

  test('createApp exposes every slice and notifies subscribers', async () => {
    const { deps } = makeDeps();
    const app = createApp(deps);
    const seen: string[] = [];
    app.subscribe((events) => seen.push(...events.map((e) => e.type)));

    const state = await app.state();

    expect(Object.keys(state).sort()).toEqual(['access', 'artist', 'assistant', 'brand', 'campaign', 'checkin', 'fan', 'fanRecap', 'fraud', 'ideas', 'journey', 'notify', 'org', 'partners', 'quests', 'recap', 'reports', 'session', 'signin', 'sim', 'ugc']);
    expect(seen).toEqual(['clock_set']);
    await app.tick();
  });

  test('a failing slice tick does not stop the next slice tick', async () => {
    const { deps } = makeDeps();
    const failing = { ...counter, tick: () => ({ events: [], error: new DomainError('internal', 'tick failed') }) };
    const ticking = { ...counter, tick: (_s: unknown, _c: Ctx, actor: Actor) => ({ events: [{ type: 'test_ticked', actor, payload: {} }] }) };
    const app = createKernel(deps, { org, failing, ticking });

    await expect(app.tick()).rejects.toMatchObject({ code: 'internal' });

    expect((await deps.log.all()).map((e) => e.type)).toContain('test_ticked');
  });
});

describe('a log that several hosts write to', () => {
  test('a command that another host overtook decides again on the newer state', async () => {
    const { deps } = makeDeps();
    const shared = deps.log;
    let overtaken = false;
    const log: Deps['log'] = {
      all: () => shared.all(),
      async append(events, atMs, afterSeq) {
        if (events[0]!.type === 'test_counted' && !overtaken) {
          overtaken = true;
          await shared.append([{ type: 'test_counted', actor: organizer, payload: { n: 7 } }], atMs);
        }
        if (afterSeq !== undefined && ((await shared.all()).at(-1)?.seq ?? 0) > afterSeq) throw new LogMoved();
        return shared.append(events, atMs);
      },
    };
    const kernel = createKernel({ ...deps, log }, { org, counter });
    expect(await kernel.counter.bump(organizer, undefined)).toBe(8);
    expect((await shared.all()).filter((e) => e.type === 'test_counted').map((e) => e.payload.n)).toEqual([7, 8]);
  });
});
