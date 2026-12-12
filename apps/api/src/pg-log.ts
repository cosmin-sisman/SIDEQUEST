import type { StoredEvent } from '@sidequest/contracts';
import type { EventLog, NewEvent } from '@sidequest/domain';
import pg from 'pg';

type Row = { seq: string; at: Date; type: string; actor: StoredEvent['actor']; payload: StoredEvent['payload'] };

const toStored = (row: Row): StoredEvent => ({
  seq: Number(row.seq),
  at: row.at.toISOString(),
  type: row.type,
  actor: row.actor,
  payload: row.payload,
});

/** The event log in Postgres: one append-only table, created at boot when missing. */
export class PgEventLog implements EventLog {
  private constructor(
    private readonly pool: pg.Pool,
    private readonly table: string,
  ) {}

  /** `table` is a plain identifier; tests pass their own, so they never touch `events`. */
  static async connect(connectionString: string, table = 'events'): Promise<PgEventLog> {
    if (!/^[a-z_][a-z0-9_]*$/.test(table)) throw new Error(`Bad table name: ${table}`);
    const pool = new pg.Pool({ connectionString, max: 5 });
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

  async append(events: NewEvent[], atMs: number): Promise<StoredEvent[]> {
    if (events.length === 0) return [];
    // One statement, so the batch is stored whole or not at all.
    const values: unknown[] = [new Date(atMs).toISOString()];
    const rows = events.map((e) => {
      values.push(e.type, JSON.stringify(e.actor), JSON.stringify(e.payload));
      const n = values.length;
      return `($1, $${n - 2}, $${n - 1}::jsonb, $${n}::jsonb)`;
    });
    const result = await this.pool.query<Row>(
      `insert into ${this.table} (at, type, actor, payload) values ${rows.join(', ')} returning seq, at, type, actor, payload`,
      values,
    );
    return result.rows.map(toStored).sort((a, b) => a.seq - b.seq);
  }

  async all(): Promise<StoredEvent[]> {
    const result = await this.pool.query<Row>(`select seq, at, type, actor, payload from ${this.table} order by seq`);
    return result.rows.map(toStored);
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
