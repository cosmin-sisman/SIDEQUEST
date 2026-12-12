/**
 * The built web app, served by the API itself so phones reach both on one origin (`WEB_DIR`).
 * Unset, nothing is registered: in development Vite serves the web.
 *
 * The files are read once at boot and answered from memory by exact path, so a request never
 * touches the disk and cannot name a file outside the build.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join, relative, resolve, sep } from 'node:path';
import { HttpError, toErrorResponse } from './errors';
import type { FastifyInstance } from './fastify';

const TYPES: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

type WebFile = { body: Buffer; type: string; cache: string };

function readBuild(dir: string): Map<string, WebFile> {
  const files = new Map<string, WebFile>();
  for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const file = join(entry.parentPath, entry.name);
    const url = `/${relative(dir, file).split(sep).join('/')}`;
    files.set(url, {
      body: readFileSync(file),
      type: TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream',
      // Vite puts a content hash in the names under /assets; anything else may change in place.
      cache: url.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    });
  }
  return files;
}

export function registerWeb(fastify: FastifyInstance, webDir: string | undefined): void {
  if (!webDir) return;
  const files = readBuild(resolve(webDir));
  const index = files.get('/index.html');
  if (!index) throw new Error(`WEB_DIR has no index.html: ${webDir}. Build apps/web first.`);

  fastify.get('/*', (request, reply) => {
    const path = request.url.split('?')[0]!;
    // An unknown API path or a missing asset stays a 404; every other path is a screen of the app.
    const file = files.get(path) ?? (/^\/(api|assets)(\/|$)/.test(path) ? undefined : index);
    if (!file) {
      const { status, body } = toErrorResponse(new HttpError('not_found', 'No such path.'));
      return reply.code(status).send(body);
    }
    return reply.header('content-type', file.type).header('cache-control', file.cache).send(file.body);
  });
}
