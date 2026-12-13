import { randomUUID } from 'node:crypto';
import { Inject, Injectable, Logger, type OnApplicationBootstrap, type OnModuleDestroy } from '@nestjs/common';
import type { Actor, Festival } from '@sidequest/contracts';
import { createApp, createMemoryLog, type App, type EventLog } from '@sidequest/domain';
import { Ai, higgsfieldTitleCards, modelsFromEnv } from './ai';
import type { Env } from './env';
import { mailToFiles } from './mail';

export const ENV = Symbol('ENV');
export const CONTENT = Symbol('CONTENT');
export const EVENT_LOG = Symbol('EVENT_LOG');

/** Every 5 s the slices do their time-driven work (waves, expiries). */
const TICK_MS = 5_000;

/** The one domain app of this process, over the swappable event log. */
@Injectable()
export class DomainHost implements OnApplicationBootstrap, OnModuleDestroy {
  readonly app: App;
  private ticker: ReturnType<typeof setInterval> | undefined;
  private readonly logger = new Logger('DomainHost');

  constructor(
    @Inject(ENV) readonly env: Env,
    @Inject(CONTENT) readonly content: Festival,
    @Inject(EVENT_LOG) readonly log: EventLog,
  ) {
    this.app = createApp({ log, content, secret: env.APP_SECRET, now: Date.now, newId: randomUUID, ...(env.TEAM_CODE ? { teamCode: env.TEAM_CODE } : {}), ...(env.MAIL_DIR ? { mail: mailToFiles(env.MAIL_DIR, env.WEB_ORIGINS[0] ?? '') } : {}) });
    const warn = (message: string) => this.logger.warn(message);
    this.ai = new Ai(modelsFromEnv(env), warn, higgsfieldTitleCards({ key: env.HIGGSFIELD_API_KEY, log: warn }));
  }

  /** The AI functions (#20): models from the keys in env, else each function's stub. */
  readonly ai: Ai;

  onApplicationBootstrap() {
    this.ticker = setInterval(() => {
      this.app.tick().catch((error: unknown) => this.logger.error(error));
    }, TICK_MS);
    this.ticker.unref();
  }

  onModuleDestroy() {
    clearInterval(this.ticker);
  }

  /** The caller behind `Authorization: Bearer <credential>`: a role key, a fan token, the session of an accepted invitation, else null. */
  async actorFor(authorization: string | undefined): Promise<Actor | null> {
    const credential = /^Bearer\s+(.+)$/i.exec(authorization ?? '')?.[1]?.trim();
    if (!credential) return null;
    const role = this.env.ACCESS_KEYS.find((k) => k.key === credential);
    if (role) return role.id ? { kind: role.kind, id: role.id } : { kind: role.kind };
    const fanId = await this.app.session.fanIdForToken({ kind: 'system' }, { token: credential });
    if (fanId) return { kind: 'fan', id: fanId };
    const accountId = await this.app.access.accountIdForToken({ kind: 'system' }, { token: credential });
    return accountId ? { kind: 'account', id: accountId } : null;
  }
}

export const memoryLog = (): EventLog => createMemoryLog();
