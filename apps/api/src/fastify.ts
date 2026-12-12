import type { FastifyAdapter } from '@nestjs/platform-fastify';

// Fastify's types, taken from Nest's adapter, so the API does not depend on fastify directly.
export type FastifyInstance = ReturnType<FastifyAdapter['get']>;
