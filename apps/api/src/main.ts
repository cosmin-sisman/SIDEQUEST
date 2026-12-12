import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';
import { aurora } from '@sidequest/content';
import { AppModule } from './app.module';
import { memoryLog } from './domain-host';
import { parseEnv } from './env';
import { PgEventLog } from './pg-log';
import { configureHttp } from './http';

async function bootstrap() {
  const env = parseEnv(process.env);
  // Postgres when DATABASE_URL is set, else memory (a restart forgets everything).
  const log = env.DATABASE_URL ? await PgEventLog.connect(env.DATABASE_URL) : memoryLog();
  const nest = await NestFactory.create<NestFastifyApplication>(AppModule.with(env, aurora, log), new FastifyAdapter());
  configureHttp(nest);
  nest.enableShutdownHooks();
  await nest.listen(env.PORT, '0.0.0.0');
}

void bootstrap();
