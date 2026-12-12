import { Module, type DynamicModule } from '@nestjs/common';
import type { Festival } from '@sidequest/contracts';
import type { EventLog } from '@sidequest/domain';
import { CONTENT, DomainHost, ENV, EVENT_LOG } from './domain-host';
import type { Env } from './env';
import { HealthController } from './health.controller';

@Module({})
export class AppModule {
  /** The host's three inputs: env, content and the event log (memory now, Postgres with #13). */
  static with(env: Env, content: Festival, log: EventLog): DynamicModule {
    return {
      module: AppModule,
      controllers: [HealthController],
      providers: [
        { provide: ENV, useValue: env },
        { provide: CONTENT, useValue: content },
        { provide: EVENT_LOG, useValue: log },
        DomainHost,
      ],
    };
  }
}
