// The same API as a Vercel Function. Nothing runs between two requests there, so the timed work
// (waves, expiries) runs when a request finds it due: the screens ask every few seconds anyway.
// Live updates do not stream either: an instance only hears its own writes. The web polls instead.
import 'reflect-metadata';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';
import { aurora } from '@sidequest/content';
import { LogMoved, newEvent } from '@sidequest/domain';
import { AppModule } from './app.module';
import { DomainHost } from './domain-host';
import { parseEnv } from './env';
import { configureHttp } from './http';
import { PgEventLog } from './pg-log';

const TICK_MS = 5_000;

async function boot() {
  const env = parseEnv(process.env);
  if (!env.DATABASE_URL) throw new Error('DATABASE_URL is missing: a function keeps nothing in memory.');
  const log = await PgEventLog.connect(env.DATABASE_URL);
  // A shared festival opens on Saturday 21:20 and stays there until the organizer moves the clock.
  if ((await log.all()).length === 0) {
    const opening = newEvent('clock_set', { kind: 'system' }, { festivalTime: aurora.demoOpensAt, speed: 0 });
    await log.append([opening], Date.now(), 0).catch((error: unknown) => {
      if (!(error instanceof LogMoved)) throw error; // another instance opened it first
    });
  }
  const nest = await NestFactory.create<NestFastifyApplication>(AppModule.with(env, aurora, log), new FastifyAdapter(), { logger: ['error', 'warn'] });
  configureHttp(nest);
  await nest.init();
  const fastify = nest.getHttpAdapter().getInstance();
  await fastify.ready();
  return { fastify, host: nest.get(DomainHost) };
}

let booted: ReturnType<typeof boot> | undefined;
let tickedAt = 0;

export default async function handler(request: IncomingMessage, response: ServerResponse): Promise<void> {
  if (request.url?.startsWith('/api/events')) {
    response.writeHead(204).end();
    return;
  }
  // A failed start is tried again by the next request.
  booted ??= boot().catch((error: unknown) => {
    booted = undefined;
    throw error;
  });
  const { fastify, host } = await booted;
  if (Date.now() - tickedAt > TICK_MS) {
    tickedAt = Date.now();
    await host.app.tick().catch((error: unknown) => console.error('Tick failed', error));
  }
  fastify.server.emit('request', request, response);
}
