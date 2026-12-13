#!/usr/bin/env node
// Publishes the live app to Vercel: one server with its database, and two addresses over it.
//
//   pnpm deploy:live            # both
//   pnpm deploy:live --build    # only builds, into .vercel/live/{fan,admin}
//
// - fan:   the fans' app and the API, as one function (apps/api/src/vercel.ts).
// - admin: the team's app. Its /api goes to the fan address, so there is one server.
//
// The public demo (`pnpm deploy:web`) is another project and stays as it is. Set up once, as
// docs/live.md says: two projects linked in .vercel/live/<name>, a Postgres on the fan project, and
// APP_SECRET and TEAM_CODE in its environment. Nothing secret is read or printed here.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const live = join(root, '.vercel', 'live');
const urls = JSON.parse(readFileSync(join(root, 'apps', 'web', 'live.json'), 'utf8'));
const run = (cmd, args, cwd = root, env = {}) => execFileSync(cmd, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32', env: { ...process.env, ...env } });

// The same rule as the demo: the page talks to its own origin only. No other site may frame it.
const headers = { 'content-security-policy': "connect-src 'self' blob: data:; frame-ancestors 'self'", 'x-content-type-options': 'nosniff', 'referrer-policy': 'same-origin' };

run('pnpm', ['--filter', '@sidequest/api', 'build']);
for (const surface of ['fan', 'admin']) {
  const output = join(live, surface, '.vercel', 'output');
  rmSync(output, { recursive: true, force: true });
  mkdirSync(output, { recursive: true });
  run('pnpm', ['--filter', '@sidequest/web', 'build'], root, { VITE_API_MODE: 'http', VITE_API_URL: '', VITE_SURFACE: surface, VITE_FAN_URL: urls.fan, VITE_ADMIN_URL: urls.admin });
  cpSync(join(root, 'apps', 'web', 'dist'), join(output, 'static'), { recursive: true });
  const api = surface === 'fan' ? { src: '/api/(.*)', dest: '/api' } : { src: '/api/(.*)', dest: `${urls.fan}/api/$1` };
  const routes = [{ src: '/(.*)', headers, continue: true }, api, { handle: 'filesystem' }, { src: '/(.*)', dest: '/index.html' }];
  writeFileSync(join(output, 'config.json'), JSON.stringify({ version: 3, routes }, null, 2));
  if (surface === 'admin') continue;
  const fn = join(output, 'functions', 'api.func');
  mkdirSync(fn, { recursive: true });
  cpSync(join(root, 'apps', 'api', 'dist', 'vercel', 'index.cjs'), join(fn, 'index.cjs'));
  // Next to the database, so a read is a few milliseconds.
  writeFileSync(join(fn, '.vc-config.json'), JSON.stringify({ runtime: 'nodejs24.x', handler: 'index.cjs', launcherType: 'Nodejs', shouldAddHelpers: false, regions: ['fra1'], maxDuration: 30 }, null, 2));
}
if (!process.argv.includes('--build')) for (const surface of ['fan', 'admin']) run('vercel', ['deploy', '--prebuilt', '--prod', '--yes'], join(live, surface));
