import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';
import { aurora } from '@sidequest/content';
import { AppModule } from './app.module';
import { memoryLog } from './domain-host';
import { parseEnv } from './env';
import { configureHttp } from './http';

async function bootstrap() {
  const env = parseEnv(process.env);
  const nest = await NestFactory.create<NestFastifyApplication>(AppModule.with(env, aurora, memoryLog()), new FastifyAdapter());
  configureHttp(nest);
  nest.enableShutdownHooks();
  await nest.listen(env.PORT, '0.0.0.0');
}

void bootstrap();
