#!/usr/bin/env node
// The live demo on phones in one command: the local db, the API on it, the web in http mode on the
// same origin, and a public tunnel. Prints the URLs per role. Ctrl+C stops the API, the web and the
// tunnel; the db keeps running (and keeps the events) until `supabase stop`.
//
//   pnpm demo:live            # resume the events already in the db
//   pnpm demo:live --reset    # start from an empty event log (the demo reset in http mode)
//
// Reads apps/api/.env (copy it from .env.example). DATABASE_URL defaults to the local Supabase db.
// Needs Docker, the Supabase CLI and cloudflared.
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseEnv } from 'node:util';
import { buildWeb, openTunnel, processGroup, root, servePreview, shell, waitForApi } from './lib/stack.mjs';

const reset = process.argv.includes('--reset');
const apiDir = join(root, 'apps', 'api');
const envFile = join(apiDir, '.env');
if (!existsSync(envFile)) {
  console.error('apps/api/.env is missing: copy apps/api/.env.example and fill in APP_SECRET and ACCESS_KEYS.');
  process.exit(1);
}
const env = parseEnv(readFileSync(envFile, 'utf8'));
const port = env.PORT || '3001';
const api = `http://127.0.0.1:${port}`;
const webPort = process.env.TUNNEL_PORT ?? '4174';
// The local Supabase db (supabase/config.jsonc); its default credentials are local-only.
const databaseUrl = env.DATABASE_URL || 'postgresql://postgres:postgres@127.0.0.1:56322/postgres';
const dbContainer = 'supabase_db_sidequest';

const run = (cmd, args, options = {}) => execFileSync(cmd, args, { cwd: root, stdio: 'inherit', shell, ...options });

// 1. The db: start the local Supabase stack (db only) unless it already runs.
const running = execFileSync('docker', ['ps', '--filter', `name=^${dbContainer}$`, '--format', '{{.Names}}'], { encoding: 'utf8' }).trim();
if (!running) run('supabase', ['start']);

// 2. --reset empties the event log; the API creates the table again if it is missing.
if (reset) {
  const sql = "do $$ begin if to_regclass('public.events') is not null then truncate table events restart identity; end if; end $$;";
  run('docker', ['exec', dbContainer, 'psql', '-U', 'postgres', '-d', 'postgres', '-q', '-c', sql], { shell: false });
  console.log('Event log emptied.');
}

// 3. Warn about role keys the demo screens need.
const keys = (env.ACCESS_KEYS ?? '').split(',').map((e) => e.split('=')[0].trim());
const missing = ['organizer', 'staff:st-pulse', 'brand:pulse'].filter((role) => !keys.includes(role));
if (missing.length) console.warn(`ACCESS_KEYS in apps/api/.env has no key for: ${missing.join(', ')}. Those screens will refuse.`);

// 4. The API on the db, then the web and the tunnel.
run('pnpm', ['--filter', '@sidequest/api', 'build']);
const group = processGroup();
group.add(
  spawn(process.execPath, ['--env-file=.env', '--enable-source-maps', 'dist/main.cjs'], {
    cwd: apiDir,
    stdio: 'inherit',
    // A variable already set wins over the file, so the db URL above applies.
    env: { ...process.env, DATABASE_URL: databaseUrl },
  }),
);
await waitForApi(api).catch((error) => {
  console.error(error.message);
  group.stop(1);
});

buildWeb();
group.add(servePreview(api, webPort));
const tunnel = openTunnel(webPort);
group.add(tunnel.child);
const url = await tunnel.url.catch((error) => {
  console.error(error.message);
  group.stop(1);
});

console.log(`
SideQuest live demo${reset ? ' (fresh event log)' : ''}
  Fans (phones):    ${url}
  Console:          ${url}/console
  Tablet st-pulse:  ${url}/station/st-pulse
  Big screen:       ${url}/screen
  Brand pulse:      ${url}/brand/pulse
Staff screens ask for their key: apps/api/.env → ACCESS_KEYS.
Live updates poll every 5 s through the tunnel. Ctrl+C stops it all; the db keeps running.
`);
