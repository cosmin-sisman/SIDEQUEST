/**
 * The fans' photos and clips for UGC missions (F18), on the API's own disk: no external storage.
 *
 * - `POST /api/media`: a fan token, the raw file as the body, `Content-Type: image/*` or `video/*`,
 *   at most 25 MB. Answers `{ mediaId }`.
 * - `GET /api/media/:mediaId`: the file with its type. Public, so an `<img>` or `<video>` can load it;
 *   the id is a random UUID that only the fan and the moderation queue know.
 *
 * Each file is `<id>` plus `<id>.type` holding its content type, under `MEDIA_DIR`.
 */
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { MediaUploaded } from '@sidequest/contracts';
import type { DomainHost } from './domain-host';
import { HttpError, toErrorResponse } from './errors';
import type { FastifyInstance } from './fastify';

export const MEDIA_MAX_BYTES = 25 * 1024 * 1024;
const MEDIA_TYPE = /^(image|video)\/[\w.+-]+$/;
const MEDIA_ID = /^[0-9a-f-]{36}$/;

export function registerMedia(fastify: FastifyInstance, host: DomainHost): void {
  const dir = resolve(host.env.MEDIA_DIR);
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
      await mkdir(dir, { recursive: true });
      await writeFile(resolve(dir, mediaId), body);
      await writeFile(resolve(dir, `${mediaId}.type`), type);
      return reply.code(200).send({ mediaId } satisfies MediaUploaded);
    } catch (error) {
      const { status, body } = toErrorResponse(error);
      return reply.code(status).send(body);
    }
  });

  fastify.get<{ Params: { mediaId: string } }>('/api/media/:mediaId', async (request, reply) => {
    const { mediaId } = request.params;
    try {
      if (!MEDIA_ID.test(mediaId)) throw new HttpError('not_found', 'No such file.');
      const [file, type] = await Promise.all([readFile(resolve(dir, mediaId)), readFile(resolve(dir, `${mediaId}.type`), 'utf8')]).catch(
        () => {
          throw new HttpError('not_found', 'No such file.');
        },
      );
      return reply.code(200).header('content-type', type).header('cache-control', 'private, max-age=86400').send(file);
    } catch (error) {
      const { status, body } = toErrorResponse(error);
      return reply.code(status).send(body);
    }
  });
}
