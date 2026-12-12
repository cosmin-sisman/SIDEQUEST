#!/usr/bin/env node
// A public HTTPS link for phones to an API that is already running. For the whole stack in one
// command (db, API, web, tunnel) use `pnpm demo:live`.
//
//   pnpm --filter @sidequest/api start   # the API first (apps/api/.env sets PORT and DATABASE_URL)
//   pnpm tunnel                          # builds the web, serves it, prints the trycloudflare URL
//
// phone → https://<random>.trycloudflare.com → cloudflared → vite preview :4174 (apps/web/dist)
//                                                              └─ /api/* → the API (API_PROXY_TARGET)
// Live updates do not cross it: Cloudflare quick tunnels buffer text/event-stream, so
// /api/events opens but never delivers (measured, and in Cloudflare's quick tunnel limits).
// The web then polls every 5 s (apps/web/src/live/useLiveUpdates.ts).
// The link is public while this runs and dies with it (Ctrl+C). Needs cloudflared installed;
// CLOUDFLARED overrides its path, TUNNEL_PORT the local port. API_PROXY_TARGET defaults to http://localhost:3001.
import { buildWeb, openTunnel, processGroup, servePreview, waitForApi } from './lib/stack.mjs';

const api = process.env.API_PROXY_TARGET ?? 'http://localhost:3001';
// Its own port, so a dev server on 5174 can keep running.
const port = process.env.TUNNEL_PORT ?? '4174';

await waitForApi(api, 2_000).catch((error) => {
  console.error(`${error.message} Start it first: pnpm --filter @sidequest/api start`);
  process.exit(1);
});
buildWeb();
const group = processGroup();
group.add(servePreview(api, port));
const tunnel = openTunnel(port);
group.add(tunnel.child);
const url = await tunnel.url;
console.log(`\nPhones: ${url}\nConsole: ${url}/console\n`);
