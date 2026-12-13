/**
 * The fans' photos and clips for UGC missions (F18).
 *
 * - `POST /api/media`: a fan token, the raw file as the body, `Content-Type: image/*` or `video/*`,
 *   at most 25 MB (a host in front may allow less). Answers `{ mediaId }`.
 * - `GET /api/media/:mediaId`: the file with its type. Public, so an `<img>` or `<video>` can load it;
 *   the id is a random UUID that only the fan and the moderation queue know.
 *
 * They live next to the event log: in Postgres when there is one (a serverless host has no disk of
 * its own), else on disk under `MEDIA_DIR`.
 */
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { MediaUploaded } from '@sidequest/contracts';
import type { DomainHost } from './domain-host';
import type { Env } from './env';
import { HttpError, toErrorResponse } from './errors';
import type { FastifyInstance } from './fastify';
import { openPool } from './pg-log';

export const MEDIA_MAX_BYTES = 25 * 1024 * 1024;
const MEDIA_TYPE = /^(image|video)\/[\w.+-]+$/;
const MEDIA_ID = /^[0-9a-f-]{36}$/;

type StoredFile = { type: string; body: Buffer };
interface MediaStore {
  save(id: string, file: StoredFile): Promise<void>;
  find(id: string): Promise<StoredFile | null>;
}

/** Each file is `<id>` plus `<id>.type` holding its content type. */
function diskStore(dir: string): MediaStore {
  return {
    async save(id, { type, body }) {
      await mkdir(dir, { recursive: true });
      await writeFile(resolve(dir, id), body);
      await writeFile(resolve(dir, `${id}.type`), type);
    },
    async find(id) {
      try {
        const [body, type] = await Promise.all([readFile(resolve(dir, id)), readFile(resolve(dir, `${id}.type`), 'utf8')]);
        return { type, body };
      } catch {
        return null;
      }
    },
  };
}

function pgStore(connectionString: string): MediaStore {
  const pool = openPool(connectionString);
  let ready: Promise<unknown> | undefined;
  const table = () => (ready ??= pool.query('create table if not exists media (id uuid primary key, type text not null, body bytea not null, at timestamptz not null default now())'));
  return {
    async save(id, { type, body }) {
      await table();
      await pool.query('insert into media (id, type, body) values ($1, $2, $3)', [id, type, body]);
    },
    async find(id) {
      await table();
      return (await pool.query<StoredFile>('select type, body from media where id = $1', [id])).rows[0] ?? null;
    },
  };
}

const storeFor = ({ MEDIA_DIR, DATABASE_URL }: Env): MediaStore => (DATABASE_URL && !MEDIA_DIR ? pgStore(DATABASE_URL) : diskStore(resolve(MEDIA_DIR ?? '.data/media')));

export function registerMedia(fastify: FastifyInstance, host: DomainHost): void {
  const store = storeFor(host.env);
  // Images and videos arrive as raw bytes; JSON keeps Fastify's own parser.
  fastify.addContentTypeParser(/^(image|video)\//, { parseAs: 'buffer', bodyLimit: MEDIA_MAX_BYTES }, (_request, body, done) =>
    done(null, body),
  );

  fastify.post('/api/media', { bodyLimit: MEDIA_MAX_BYTES }, async (request, reply) => {
    try {
      const actor = await host.actorFor(request.headers.authorization);
      if (!actor) throw new HttpError('unauthorized', 'A fan token is required.');
      if (actor.kind !== 'fan') throw new HttpError('forbidden', 'Only fans upload moments.');
      const type = (request.headers['content-type'] ?? '').split(';')[0]!.trim().toLowerCase();
      if (!MEDIA_TYPE.test(type)) throw new HttpError('bad_request', 'Send an image or a video.');
      const body = request.body;
      if (!Buffer.isBuffer(body) || body.length === 0) throw new HttpError('bad_request', 'The file is empty.');

      const mediaId = randomUUID();
      await store.save(mediaId, { type, body });
      return reply.code(200).send({ mediaId } satisfies MediaUploaded);
    } catch (error) {
      const { status, body } = toErrorResponse(error);
      return reply.code(status).send(body);
    }
  });

  fastify.get<{ Params: { mediaId: string } }>('/api/media/:mediaId', async (request, reply) => {
    const { mediaId } = request.params;
    try {
      const file = MEDIA_ID.test(mediaId) ? await store.find(mediaId) : null;
      if (!file) throw new HttpError('not_found', 'No such file.');
      // `nosniff`: what a fan uploaded is shown as the photo or clip it says it is, never run.
      return reply.code(200).header('content-type', file.type).header('x-content-type-options', 'nosniff').header('cache-control', 'private, max-age=86400').send(file.body);
    } catch (error) {
      const { status, body } = toErrorResponse(error);
      return reply.code(status).send(body);
    }
  });
}
