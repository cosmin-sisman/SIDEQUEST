import 'reflect-metadata';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';
import { Test } from '@nestjs/testing';
import { aurora } from '@sidequest/content';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, test } from 'vitest';
import { AppModule } from './app.module';
import { memoryLog } from './domain-host';
import { parseEnv } from './env';
import { configureHttp } from './http';

const INDEX = '<!doctype html><title>SIDEQUEST</title>';

function build(files: Record<string, string>): string {
  const dir = mkdtempSync(join(tmpdir(), 'sq-web-'));
  mkdirSync(join(dir, 'assets'));
  for (const [name, body] of Object.entries(files)) writeFileSync(join(dir, name), body);
  return dir;
}

let nest: NestFastifyApplication | undefined;

async function start(webDir?: string): Promise<NestFastifyApplication> {
  const env = parseEnv({ APP_SECRET: 'test-secret-0123456789', WEB_DIR: webDir });
  const moduleRef = await Test.createTestingModule({ imports: [AppModule.with(env, aurora, memoryLog())] }).compile();
  nest = moduleRef.createNestApplication<NestFastifyApplication>(new FastifyAdapter());
  configureHttp(nest);
  await nest.init();
  await nest.getHttpAdapter().getInstance().ready();
  return nest;
}

afterEach(async () => {
  await nest?.close();
  nest = undefined;
});

describe('the built web on the API origin', () => {
  test('screens answer with index.html, files with their own type', async () => {
    const app = await start(build({ 'index.html': INDEX, 'assets/index-abc.js': 'export {}', 'icon.svg': '<svg/>' }));

    for (const url of ['/', '/join', '/station/st-pulse', '/c/some.token?x=1']) {
      const page = await app.inject({ method: 'GET', url });
      expect([url, page.statusCode, page.body]).toEqual([url, 200, INDEX]);
      expect(page.headers['content-type']).toContain('text/html');
      expect(page.headers['cache-control']).toBe('no-cache');
    }
    const script = await app.inject({ method: 'GET', url: '/assets/index-abc.js' });
    expect(script.headers['content-type']).toContain('text/javascript');
    expect(script.headers['cache-control']).toContain('immutable');
    expect((await app.inject({ method: 'GET', url: '/icon.svg' })).headers['content-type']).toBe('image/svg+xml');
  });

  test('the API keeps its own paths, and a missing path there or under assets is a 404', async () => {
    const app = await start(build({ 'index.html': INDEX }));

    expect((await app.inject({ method: 'GET', url: '/api/health' })).json()).toEqual({ ok: true });
    expect((await app.inject({ method: 'GET', url: '/api/me' })).statusCode).toBe(401);
    for (const url of ['/api/nope', '/assets/old-build.js']) {
      const missing = await app.inject({ method: 'GET', url });
      expect([url, missing.statusCode, missing.json().error.code]).toEqual([url, 404, 'not_found']);
    }
  });

  test('a path outside the build never reaches the disk', async () => {
    const app = await start(build({ 'index.html': INDEX }));

    for (const url of ['/../package.json', '/%2e%2e/%2e%2e/etc/passwd', '/..%2f..%2fetc%2fpasswd']) {
      expect((await app.inject({ method: 'GET', url })).body).toBe(INDEX);
    }
  });

  test('without WEB_DIR no page is served, and a folder with no build stops the boot', async () => {
    const app = await start();
    expect((await app.inject({ method: 'GET', url: '/join' })).statusCode).toBe(404);

    await expect(start(build({}))).rejects.toThrow('WEB_DIR has no index.html');
  });
});
