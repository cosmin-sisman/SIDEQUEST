import type { StoredEvent } from '@sidequest/contracts';
import type { EventLog, NewEvent } from './kernel';

/** An EventLog in memory: the API's first adapter and the tests'. */
export function createMemoryLog(initial: StoredEvent[] = []): EventLog {
  const events = [...initial];
  return {
    async append(batch: NewEvent[], atMs: number) {
      const at = new Date(atMs).toISOString();
      let seq = events.at(-1)?.seq ?? 0;
      const stored = batch.map((e) => ({ ...e, seq: ++seq, at }));
      events.push(...stored);
      return stored;
    },
    async all() {
      return [...events];
    },
  };
}
