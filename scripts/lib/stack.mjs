// The pieces `pnpm tunnel` and `pnpm demo:live` share: build the web in http mode, serve it on one
// origin with /api proxied to the API, open a Cloudflare quick tunnel, and stop it all together.
// Every child runs without a shell, so killing it stops the real process (on Windows too).
import { execFileSync, spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const root = join(import.meta.dirname, '..', '..');
const web = join(root, 'apps', 'web');
const windowsCloudflared = 'C:\\Program Files (x86)\\cloudflared\\cloudflared.exe';
const cloudflared = process.env.CLOUDFLARED ?? (existsSync(windowsCloudflared) ? windowsCloudflared : 'cloudflared');
export const shell = process.platform === 'win32';

/** Resolves once GET /api/health answers, or rejects after `ms`. */
export async function waitForApi(api, ms = 60_000) {
  const until = Date.now() + ms;
  while (Date.now() < until) {
    const ok = await fetch(`${api}/api/health`).then((r) => r.ok, () => false);
    if (ok) return;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`No API at ${api} after ${ms / 1000} s (GET /api/health).`);
}

/** Builds apps/web for the same origin: the client calls /api/... on the page's own host. */
export function buildWeb() {
  execFileSync('pnpm', ['build'], { cwd: web, stdio: 'inherit', shell, env: { ...process.env, VITE_API_MODE: 'http', VITE_API_URL: '' } });
}

/** vite preview of apps/web/dist on 127.0.0.1:<port>, with /api proxied to `api`. */
export function servePreview(api, port) {
  const vite = join(web, 'node_modules', 'vite', 'bin', 'vite.js');
  return spawn(process.execPath, [vite, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
    cwd: web,
    stdio: 'inherit',
    env: { ...process.env, API_PROXY_TARGET: api },
  });
}

/** A quick tunnel to 127.0.0.1:<port>; `url` resolves with its trycloudflare.com address. */
export function openTunnel(port) {
  const child = spawn(cloudflared, ['tunnel', '--no-autoupdate', '--url', `http://127.0.0.1:${port}`], { stdio: ['ignore', 'ignore', 'pipe'] });
  const url = new Promise((resolve, reject) => {
    child.stderr.on('data', (chunk) => {
      const found = String(chunk).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/)?.[0];
      if (found) resolve(found);
    });
    child.on('exit', (code) => reject(new Error(`cloudflared exited (${code}) before it printed a URL.`)));
  });
  return { child, url };
}

/** A group of children: Ctrl+C, or any of them exiting, stops all of them and this process. */
export function processGroup() {
  const children = [];
  let stopping = false;
  const stop = (code = 0) => {
    if (stopping) return;
    stopping = true;
    for (const child of children) child.kill();
    process.exit(code);
  };
  process.on('SIGINT', () => stop());
  process.on('SIGTERM', () => stop());
  const add = (child) => {
    children.push(child);
    child.on('exit', () => stop());
    return child;
  };
  return { add, stop };
}
