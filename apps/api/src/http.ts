import type { NestFastifyApplication } from '@nestjs/platform-fastify';
import { DomainHost } from './domain-host';
import { toErrorResponse } from './errors';
import { registerMedia } from './media';
import { registerRoutes } from './routes';
import { registerStream } from './stream';
import { registerWeb } from './web';

/** Everything HTTP beyond Nest's controllers: CORS, the domain routes, the stream, the built web, the error body. */
export function configureHttp(nest: NestFastifyApplication): void {
  const host = nest.get(DomainHost);
  const fastify = nest.getHttpAdapter().getInstance();
  nest.enableCors({
    origin: host.env.WEB_ORIGINS,
    methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Last-Event-ID'],
  });
  // Errors before a handler runs (a malformed JSON body) get the same body as the rest.
  fastify.setErrorHandler((error, request, reply) => {
    const { status, body } = toErrorResponse(error);
    if (status >= 500) request.log.error(error);
    return reply.code(status).send(body);
  });
  registerRoutes(fastify, host);
  registerMedia(fastify, host);
  registerStream(fastify, host);
  registerWeb(fastify, host.env.WEB_DIR);
}
