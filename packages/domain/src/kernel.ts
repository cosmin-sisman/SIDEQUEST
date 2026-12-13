// The domain kernel: an append-only event log, a cached fold over it, and a queue that runs one
// command at a time. Both hosts (the web mock and the API) run it. No Node or DOM API, no clock
// and no randomness here: everything comes in through Deps.
import type { Actor, DomainEvent, ErrorCode, EventType, Festival, Mail, SocialProvider, StoredEvent } from '@sidequest/contracts';
import * as accessSlice from './access';
import * as orgSlice from './org';
import * as questsSlice from './quests';
import { slices, type State } from './state';

export interface EventLog {
  /**
   * Assigns `seq` (increasing) and `at` (the ISO time of `atMs`). `afterSeq` is the last event the
   * writer had read: a log that several hosts write to throws `LogMoved` when there is a newer one.
   */
  append(events: NewEvent[], atMs: number, afterSeq?: number): Promise<StoredEvent[]>;
  /** Every stored event, in `seq` order. */
  all(): Promise<StoredEvent[]>;
}
/** Somebody else wrote first; the kernel reads again and decides again. */
export class LogMoved extends Error {}
export type NewEvent = Omit<StoredEvent, 'seq' | 'at'>;

export type Deps = {
  log: EventLog;
  /** The host passes @sidequest/content. */
  content: Festival;
  /** Signs station tokens. */
  secret: string;
  /** Real epoch ms. */
  now: () => number;
  /** Ids and reward codes. */
  newId: () => string;
  /** Delivers one message. A host without it has no email: what needs it answers `not_connected`. */
  mail?: (mail: Mail) => Promise<void>;
  social?: SocialGate;
  /** Opens staff accounts without an invitation, where there is no email. */
  teamCode?: string;
};
/** The host's link to Google and Apple: it alone can tell whether a credential is real. */
export type SocialGate = {
  providers: SocialProvider[];
  identify: (provider: SocialProvider, credential: string) => Promise<{ subject: string; email: string; name: string } | null>;
};
export type Ctx = Omit<Deps, 'log' | 'now' | 'mail'> & { canMail: boolean; nowMs: number; festivalNowMs: number };
/**
 * What a reducer sees. No time: a reducer must give the same state when the log is replayed
 * later, so it reads time from the event (`at`, or a payload field), never from "now".
 */
export type ReduceCtx = Pick<Ctx, 'content'>;

export class DomainError extends Error {
  constructor(
    public readonly code: ErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'DomainError';
  }
}

/** A command returns the events to record and what the caller gets back. `error` with `events` records a refusal. `mail` goes out once they are recorded, and only to the person it is for. */
export type Decision<R> = { events: NewEvent[]; result?: R; error?: DomainError; mail?: Mail[] };

export type Query<I, R> = (state: State, ctx: Ctx, actor: Actor, input: I) => R | Promise<R>;
export type Command<I, R> = (state: State, ctx: Ctx, actor: Actor, input: I) => Decision<R> | Promise<Decision<R>>;

/** Each event type's payload (the contracts' EventPayload, as a lookup that generic code can index). */
export type PayloadOf = { [E in DomainEvent as E['type']]: E['payload'] };

/** A typed event to record: `newEvent('fan_joined', actor, { fanId, nickname, tokenHash })`. */
export function newEvent<T extends EventType>(type: T, actor: Actor, payload: PayloadOf[T]): NewEvent {
  return { type, actor, payload: payload as Record<string, unknown> };
}

/** The payload of `event` typed by its type, or null when the type differs. */
export function payloadOf<T extends EventType>(event: StoredEvent, type: T): PayloadOf[T] | null {
  if (event.type !== type) return null;
  return event.payload as unknown as PayloadOf[T];
}

// ─── The generic kernel (the app below and the tests use it) ─────────────────

type AnyFn = (state: any, ctx: Ctx, actor: Actor, input: any) => unknown;

export type SliceDef<S> = {
  initial: S;
  reduce: (state: S, event: StoredEvent, ctx: ReduceCtx) => S;
  queries: Record<string, AnyFn>;
  commands: Record<string, AnyFn>;
  tick?: AnyFn;
};
type Defs = { org: typeof orgSlice } & Record<string, SliceDef<any>>;
export type StateOf<D> = { [K in keyof D]: D[K] extends SliceDef<infer S> ? S : never };

type BindQuery<F> = F extends (state: any, ctx: Ctx, actor: Actor, input: infer I) => infer R
  ? (actor: Actor, input: I) => Promise<Awaited<R>>
  : never;
type BindCommand<F> = F extends (state: any, ctx: Ctx, actor: Actor, input: infer I) => infer D
  ? (actor: Actor, input: I) => Promise<Awaited<D> extends Decision<infer R> ? R : never>
  : never;
type Bound<D extends SliceDef<any>> = { [K in keyof D['queries']]: BindQuery<D['queries'][K]> } & {
  [K in keyof D['commands']]: BindCommand<D['commands'][K]>;
};

export type Kernel<D extends Defs> = { [K in keyof D]: Bound<D[K]> } & {
  /** Called with every batch of events this app records. Returns the unsubscribe function. */
  subscribe(listener: (events: StoredEvent[]) => void): () => void;
  /** The host calls it every 5 s: each slice's `tick` runs as a system command. */
  tick(): Promise<void>;
  /** The current state, folded from the log. */
  state(): Promise<StateOf<D>>;
};

/** Another host wrote between reading and writing this many times in a row: give up. */
const MAX_RETRIES = 5;

export function createKernel<D extends Defs>(deps: Deps, defs: D): Kernel<D> {
  const names = Object.keys(defs) as (keyof D & string)[];
  const initial = () => Object.fromEntries(names.map((n) => [n, defs[n]!.initial])) as StateOf<D>;
  const reduceCtx: ReduceCtx = { content: deps.content };

  let state = initial();
  let foldedSeq = -1;
  let foldedCount = 0;
  const listeners = new Set<(events: StoredEvent[]) => void>();

  const apply = (events: StoredEvent[]) => {
    for (const event of events) {
      const next = { ...state } as Record<string, unknown>;
      for (const n of names) next[n] = defs[n]!.reduce((state as Record<string, unknown>)[n], event, reduceCtx);
      state = next as StateOf<D>;
      foldedSeq = event.seq;
      foldedCount += 1;
    }
  };

  /** Folds what the log gained since the last fold (another tab may have appended), seeding the clock on an empty log. */
  const fold = async () => {
    let events = await deps.log.all();
    if (events.length === 0) {
      const seed = newEvent('clock_set', { kind: 'system' }, { festivalTime: deps.content.demoOpensAt, speed: 1 });
      try {
        events = await deps.log.append([seed], deps.now(), 0);
        notify(events);
      } catch (error) {
        if (!(error instanceof LogMoved)) throw error;
        events = await deps.log.all();
      }
    }
    if (events.length < foldedCount) {
      state = initial();
      foldedSeq = -1;
      foldedCount = 0;
    }
    apply(events.filter((e) => e.seq > foldedSeq));
    return state;
  };

  // Quests are the content's plus the organizer's (quests.ts). Every reader reads them as
  // ctx.content.quests, so this is the one place they are merged; kept until the slice changes.
  // What the festival turned off (access.ts) is paused in the same place.
  type Merge = { quests: questsSlice.QuestsState; festivals: accessSlice.AccessState['festivals'] | undefined; content: Festival };
  let merged: Merge | null = null;
  const contentOf = (current: StateOf<D>): Festival => {
    const { quests, access } = current as { quests?: questsSlice.QuestsState; access?: accessSlice.AccessState };
    if (!quests) return deps.content; // a kernel built without the quests slice (kernel tests)
    if (merged?.quests !== quests || merged.festivals !== access?.festivals) {
      const all = questsSlice.list({ quests }, deps.content);
      merged = { quests, festivals: access?.festivals, content: { ...deps.content, quests: access ? accessSlice.applyModules(access, all) : all } };
    }
    return merged.content;
  };

  // The one place that decides who may call what, for both hosts: a signed-in account becomes the
  // kind its role acts as, or the call is refused before the slice sees it.
  const enter = (current: StateOf<D>, actor: Actor, call: string, input: unknown): Actor => {
    const { access } = current as { access?: accessSlice.AccessState };
    return access ? accessSlice.enter(access, deps.now(), actor, call, input) : actor;
  };

  const ctxOf = (current: StateOf<D>): Ctx => {
    const nowMs = deps.now();
    return {
      content: contentOf(current),
      secret: deps.secret,
      newId: deps.newId,
      canMail: deps.mail !== undefined,
      ...(deps.social ? { social: deps.social } : {}),
      ...(deps.teamCode ? { teamCode: deps.teamCode } : {}),
      nowMs,
      festivalNowMs: orgSlice.festivalNowMs(current as unknown as Pick<State, 'org'>, nowMs),
    };
  };

  const notify = (events: StoredEvent[]) => {
    if (events.length === 0) return;
    for (const listener of listeners) listener(events);
  };

  // One operation at a time: a command decides on fresh state and its events land before the next one reads.
  let queue: Promise<unknown> = Promise.resolve();
  const serial = <R>(work: () => Promise<R>): Promise<R> => {
    const run = queue.then(work);
    queue = run.catch(() => undefined);
    return run;
  };

  const runCommand = (call: string, fn: AnyFn, actor: Actor, input: unknown) =>
    serial(async () => {
      const decide = async (triesLeft: number): Promise<Decision<unknown>> => {
        const current = await fold();
        const decision = (await fn(current, ctxOf(current), enter(current, actor, call, input), input)) as Decision<unknown>;
        if (decision.events.length === 0) return decision;
        try {
          const stored = await deps.log.append(decision.events, deps.now(), foldedSeq);
          apply(stored);
          notify(stored);
          return decision;
        } catch (error) {
          if (error instanceof LogMoved && triesLeft > 0) return decide(triesLeft - 1);
          throw error;
        }
      };
      const decision = await decide(MAX_RETRIES);
      for (const mail of decision.mail ?? []) await deps.mail?.(mail);
      if (decision.error) throw decision.error;
      return decision.result;
    });

  const runQuery = (call: string, fn: AnyFn, actor: Actor, input: unknown) =>
    serial(async () => {
      const current = await fold();
      return fn(current, ctxOf(current), enter(current, actor, call, input), input);
    });

  const app: Record<string, unknown> = {
    subscribe(listener: (events: StoredEvent[]) => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    // Every slice ticks even when another one fails; the host gets the first failure afterwards.
    async tick() {
      const failures: unknown[] = [];
      for (const n of names) {
        const tick = defs[n]!.tick;
        if (tick) await runCommand(`${n}.tick`, tick, { kind: 'system' }, undefined).catch((error: unknown) => failures.push(error));
      }
      if (failures.length > 0) throw failures[0];
    },
    state: () => serial(fold),
  };
  for (const n of names) {
    const bound: Record<string, unknown> = {};
    for (const [k, fn] of Object.entries(defs[n]!.queries)) bound[k] = (actor: Actor, input: unknown) => runQuery(`${n}.${k}`, fn, actor, input);
    for (const [k, fn] of Object.entries(defs[n]!.commands)) bound[k] = (actor: Actor, input: unknown) => runCommand(`${n}.${k}`, fn, actor, input);
    app[n] = bound;
  }
  return app as Kernel<D>;
}

export type App = Kernel<typeof slices>;

/** The SIDEQUEST app: every slice over one log. */
export function createApp(deps: Deps): App {
  return createKernel(deps, slices);
}
