import type { StoredEvent } from '@sidequest/contracts';
import { LogMoved, type EventLog, type NewEvent } from '@sidequest/domain';
import pg from 'pg';

type Row = { seq: string; at: Date; type: string; actor: StoredEvent['actor']; payload: StoredEvent['payload'] };

const toStored = (row: Row): StoredEvent => ({
  seq: Number(row.seq),
  at: row.at.toISOString(),
  type: row.type,
  actor: row.actor,
  payload: row.payload,
});

/** One lock per database: appends from every host queue behind it, so events commit in `seq` order. */
const APPEND_LOCK = 5_117;

/** A hosted database closes idle connections, and a paused serverless host finds them dead: drop them early, and let the next query open another. */
export function openPool(connectionString: string): pg.Pool {
  const pool = new pg.Pool({ connectionString, max: 5, idleTimeoutMillis: 10_000 });
  pool.on('error', () => undefined);
  return pool;
}

/** The event log in Postgres: one append-only table, created at boot when missing. Several hosts may write to it. */
export class PgEventLog implements EventLog {
  /** What was read so far. Events never change, so each read asks only for newer ones. */
  private known: StoredEvent[] = [];

  private constructor(
    private readonly pool: pg.Pool,
    private readonly table: string,
  ) {}

  /** `table` is a plain identifier; tests pass their own, so they never touch `events`. */
  static async connect(connectionString: string, table = 'events'): Promise<PgEventLog> {
    if (!/^[a-z_][a-z0-9_]*$/.test(table)) throw new Error(`Bad table name: ${table}`);
    const pool = openPool(connectionString);
    await pool.query(
      `create table if not exists ${table} (
        seq bigserial primary key,
        at timestamptz not null,
        type text not null,
        actor jsonb not null,
        payload jsonb not null
      )`,
    );
    return new PgEventLog(pool, table);
  }

  async append(events: NewEvent[], atMs: number, afterSeq?: number): Promise<StoredEvent[]> {
    if (events.length === 0) return [];
    // One statement, so the batch is stored whole or not at all.
    const values: unknown[] = [new Date(atMs).toISOString()];
    const rows = events.map((e) => {
      values.push(e.type, JSON.stringify(e.actor), JSON.stringify(e.payload));
      const n = values.length;
      return `($1, $${n - 2}, $${n - 1}::jsonb, $${n}::jsonb)`;
    });
    const client = await this.pool.connect();
    try {
      await client.query('begin');
      await client.query('select pg_advisory_xact_lock($1)', [APPEND_LOCK]);
      if (afterSeq !== undefined) {
        const newer = await client.query(`select 1 from ${this.table} where seq > $1 limit 1`, [afterSeq]);
        if (newer.rowCount) throw new LogMoved();
      }
      const result = await client.query<Row>(
        `insert into ${this.table} (at, type, actor, payload) values ${rows.join(', ')} returning seq, at, type, actor, payload`,
        values,
      );
      await client.query('commit');
      client.release();
      return result.rows.map(toStored).sort((a, b) => a.seq - b.seq);
    } catch (error) {
      // A refused write keeps its connection; a broken one is thrown away.
      const usable = await client.query('rollback').then(() => true, () => false);
      client.release(!usable);
      throw error;
    }
  }

  async all(): Promise<StoredEvent[]> {
    const result = await this.pool.query<Row>(`select seq, at, type, actor, payload from ${this.table} where seq > $1 order by seq`, [this.known.at(-1)?.seq ?? 0]);
    // Two reads at once may bring the same rows: keep what is newer than the last one known.
    const lastSeq = this.known.at(-1)?.seq ?? 0;
    this.known = [...this.known, ...result.rows.map(toStored).filter((e) => e.seq > lastSeq)];
    return this.known;
  }

  async close(): Promise<void> {
    await this.pool.end();
  }

  /** Tests only: removes this log's own table, then closes the pool. */
  async dropTableAndClose(): Promise<void> {
    await this.pool.query(`drop table if exists ${this.table}`);
    await this.pool.end();
  }
}
