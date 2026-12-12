#!/usr/bin/env node
// A public HTTPS link for phones: the web, built in http mode, and the API on one origin.
//
//   pnpm --filter @sidequest/api start   # the API first (apps/api/.env sets PORT and DATABASE_URL)
//   pnpm tunnel                          # builds the web, serves it, prints the trycloudflare URL
//
// phone → https://<random>.trycloudflare.com → cloudflared → vite preview :4174 (apps/web/dist)
//                                                              └─ /api/* → the API (API_PROXY_TARGET)
// Live updates do not cross it: Cloudflare quick tunnels buffer text/event-stream, so
// /api/events opens but never delivers (measured, and in Cloudflare's quick tunnel limits).
// Screens refresh on their own reads; live pushes need a named tunnel or the same network.
// The link is public while this runs and dies with it (Ctrl+C). Needs cloudflared installed;
// CLOUDFLARED overrides its path, TUNNEL_PORT the local port. API_PROXY_TARGET defaults to http://localhost:3001.
import { execFileSync, spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const web = join(import.meta.dirname, '..', 'apps', 'web');
const api = process.env.API_PROXY_TARGET ?? 'http://localhost:3001';
const windowsCloudflared = 'C:\\Program Files (x86)\\cloudflared\\cloudflared.exe';
const cloudflared = process.env.CLOUDFLARED ?? (existsSync(windowsCloudflared) ? windowsCloudflared : 'cloudflared');
const shell = process.platform === 'win32';
// Its own port, so a dev server on 5174 can keep running.
const port = process.env.TUNNEL_PORT ?? '4174';

const health = await fetch(`${api}/api/health`).catch(() => null);
if (!health?.ok) {
  console.error(`No API at ${api} (GET /api/health failed). Start it first: pnpm --filter @sidequest/api start`);
  process.exit(1);
}

// Same origin: the client calls /api/... on the page's own host, so VITE_API_URL stays empty.
execFileSync('pnpm', ['build'], { cwd: web, stdio: 'inherit', shell, env: { ...process.env, VITE_API_MODE: 'http', VITE_API_URL: '' } });

// Both run without a shell, so killing them stops the real processes (on Windows too).
const vite = join(web, 'node_modules', 'vite', 'bin', 'vite.js');
const children = [
  spawn(process.execPath, [vite, 'preview', '--host', '127.0.0.1', '--port', port, '--strictPort'], { cwd: web, stdio: 'inherit', env: { ...process.env, API_PROXY_TARGET: api } }),
  spawn(cloudflared, ['tunnel', '--no-autoupdate', '--url', `http://127.0.0.1:${port}`], { stdio: ['ignore', 'inherit', 'pipe'] }),
];

// cloudflared prints the URL in its log (stderr); show it once.
let shown = false;
children[1].stderr.on('data', (chunk) => {
  const url = String(chunk).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/)?.[0];
  if (url && !shown) {
    shown = true;
    console.log(`\nPhones: ${url}\nConsole: ${url}/console\n`);
  }
});

const stop = () => {
  for (const child of children) child.kill();
  process.exit(0);
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
for (const child of children) child.on('exit', stop);
