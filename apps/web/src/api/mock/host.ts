// The mock host: the domain (`@sidequest/domain`) running in the browser, one app per tab, over
// an event log in localStorage that every tab of the browser shares. Handlers in ./handlers call
// it in one line: `'GET /api/now': (c) => mockApp().fan.now(actorOf(c), undefined)`.

import type { Actor, StoredEvent } from '@sidequest/contracts';
import { aurora } from '@sidequest/content';
import { createApp, newEvent, type App, type EventLog, type NewEvent } from '@sidequest/domain';
import { publish } from '@/live/bus';
import { clearFan } from '@/session';
import { deliver, demoSocial, emptyMailbox } from './mailbox';
import type { MockContext } from './registry';

export const LOG_KEY = 'sq-log';

/** A new log holding only the festival clock at the demo's opening time, Sat 21:20, at `speed`. */
function seedLog(speed: number): StoredEvent[] {
  const seed = newEvent('clock_set', { kind: 'system' }, { festivalTime: aurora.demoOpensAt, speed });
  const stored = [{ ...seed, seq: 1, at: new Date().toISOString() }];
  localStorage.setItem(LOG_KEY, JSON.stringify(stored));
  return stored;
}

function readLog(): StoredEvent[] {
  const raw = localStorage.getItem(LOG_KEY);
  return raw ? (JSON.parse(raw) as StoredEvent[]) : [];
}

/**
 * The shared log. Each read and each append is one synchronous read-modify-write of one
 * localStorage key, so tabs never interleave inside it. An empty log gets the default clock
 * here, in the same step that finds it empty, so two tabs opening at once seed it only once.
 */
const localStorageLog: EventLog = {
  async append(batch: NewEvent[], atMs: number) {
    const events = readLog();
    const at = new Date(atMs).toISOString();
    let seq = events.at(-1)?.seq ?? 0;
    const stored = batch.map((e) => ({ ...e, seq: ++seq, at }));
    localStorage.setItem(LOG_KEY, JSON.stringify([...events, ...stored]));
    return stored;
  },
  async all() {
    const events = readLog();
    return events.length > 0 ? events : seedLog(1);
  },
};

let app: App | undefined;

/** The one domain app of this tab. */
export function mockApp(): App {
  if (app) return app;
  app = createApp({
    log: localStorageLog,
    content: aurora,
    // Mock mode only: the browser holds everything anyway.
    secret: 'sidequest-mock-secret',
    now: () => Date.now(),
    newId: () => crypto.randomUUID(),
    mail: deliver,
    social: demoSocial,
  });
  startLiveUpdates(app);
  startTicking(app);
  return app;
}

/** The actor of the request, resolved by the transport from the tab's session. */
export function actorOf(c: MockContext): Actor {
  return c.actor;
}

/**
 * Starts the festival again, for every tab of this browser: the log goes (the other tabs restart
 * on that), and a new one starts with the clock paused at Sat 21:20, so the demo never opens on a
 * running clock and the planner's slack reads as in the runbook (Ostra 1 min, not 0). Each tab
 * forgets its fan (that fan no longer exists) and reloads, so no tab keeps a state folded from the
 * old log. Staff keys stay.
 */
export function resetMock(): void {
  localStorage.removeItem(LOG_KEY);
  emptyMailbox();
  seedLog(0);
  restartTab();
}

function restartTab() {
  clearFan();
  window.location.reload();
}

/** This tab's own writes, and other tabs' writes (the storage event), refresh the screens. */
function startLiveUpdates(app: App) {
  app.subscribe((events) => publish({ type: events.at(-1)?.type ?? 'events' }, { localOnly: true }));
  window.addEventListener('storage', (event) => {
    // Another tab reset the demo (or storage was cleared): start this tab over too.
    if ((event.key === LOG_KEY && event.newValue === null) || event.key === null) restartTab();
    else if (event.key === LOG_KEY) publish({ type: 'log_changed' }, { localOnly: true });
  });
}

const TICK_MS = 5_000;

/** Time-driven work (waves, expiries) runs every 5 s in the one tab that holds the lock. */
function startTicking(app: App) {
  if (!('locks' in navigator)) return;
  void navigator.locks.request('sidequest-tick', () => {
    setInterval(() => void app.tick().catch((error: unknown) => console.error('Mock tick failed', error)), TICK_MS);
    // Hold the lock for the tab's lifetime; the next tab takes over when this one closes.
    return new Promise<never>(() => {});
  });
}
