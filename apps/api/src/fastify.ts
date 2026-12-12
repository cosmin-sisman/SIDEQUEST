import type { FastifyAdapter } from '@nestjs/platform-fastify';

// Fastify's types, taken from Nest's adapter, so the API does not depend on fastify directly.
export type FastifyInstance = ReturnType<FastifyAdapter['getInstance']>;
type Handler = Parameters<FastifyInstance['get']>[1];
export type FastifyRequest = Parameters<Extract<Handler, (...args: never[]) => unknown>>[0];
export type FastifyReply = Parameters<Extract<Handler, (...args: never[]) => unknown>>[1];
