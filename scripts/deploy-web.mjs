#!/usr/bin/env node
// Publishes apps/web to Vercel production, in mock mode (the API answers in the browser).
//
//   pnpm deploy:web
//
// Needs `vercel login` and apps/web linked once (`cd apps/web && vercel link --project sidequest`).
// `vercel build` cannot run here on Windows (its builder cache needs symlinks), so this builds with
// Vite and writes the Build Output API folder itself: .vercel/output/{config.json, static/}.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const web = join(import.meta.dirname, '..', 'apps', 'web');
const output = join(web, '.vercel', 'output');
const run = (cmd, args, env = {}) =>
  execFileSync(cmd, args, { cwd: web, stdio: 'inherit', shell: process.platform === 'win32', env: { ...process.env, ...env } });

run('pnpm', ['build'], { VITE_API_MODE: 'mock' });

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
cpSync(join(web, 'dist'), join(output, 'static'), { recursive: true });
// What the photo and search quests read stays on the phone: the page may only talk to its own
// origin, so the AI library's usage metrics (sent to Google by default) never leave the browser.
const headers = { 'content-security-policy': "connect-src 'self' blob: data:" };
// Files first, then every other path is the single-page app (the same as apps/web/vercel.json).
writeFileSync(join(output, 'config.json'), JSON.stringify({ version: 3, routes: [{ src: '/(.*)', headers, continue: true }, { handle: 'filesystem' }, { src: '/(.*)', dest: '/index.html' }] }, null, 2));

run('vercel', ['deploy', '--prebuilt', '--prod']);
