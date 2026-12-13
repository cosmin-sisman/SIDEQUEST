import type { Actor } from '@sidequest/contracts';
import type { DomainHost } from '../domain-host';
import type { FastifyInstance } from '../fastify';
import { HttpError, toErrorResponse } from '../errors';
import { accessRoutes } from './access';
import { artistRoutes } from './artist';
import { assistantRoutes } from './assistant';
import { brandRoutes } from './brand';
import { campaignRoutes } from './campaign';
import { checkinRoutes } from './checkin';
import { fanRoutes } from './fan';
import { fanRecapRoutes } from './fan-recap';
import { fraudRoutes } from './fraud';
import { journeyRoutes } from './journey';
import { notifyRoutes } from './notify';
import { orgRoutes } from './org';
import { partnerRoutes } from './partners';
import { questRoutes } from './quests';
import { recapRoutes } from './recap';
import { reportRoutes } from './reports';
import { domainFn, type DomainApp, type Route } from './route';
import { sessionRoutes } from './session';
import { signinRoutes } from './signin';
import { ugcRoutes } from './ugc';

/** Every route of the API. A slice's routes live in its own file. */
export const routes: Route[] = [...sessionRoutes, ...fanRoutes, ...checkinRoutes, ...orgRoutes, ...campaignRoutes, ...brandRoutes, ...fraudRoutes, ...recapRoutes, ...artistRoutes, ...questRoutes, ...assistantRoutes, ...ugcRoutes, ...fanRecapRoutes, ...journeyRoutes, ...accessRoutes, ...partnerRoutes, ...notifyRoutes, ...signinRoutes, ...reportRoutes];


function parse(schema: Route['body'], value: unknown, what: string): Record<string, unknown> {
  if (!schema) return (value ?? {}) as Record<string, unknown>;
  const parsed = schema.safeParse(value ?? {});
  if (!parsed.success) throw new HttpError('bad_request', `Invalid ${what}: ${parsed.error.issues.map((i) => i.message).join('; ')}`);
  return parsed.data as Record<string, unknown>;
}

async function authorize(host: DomainHost, route: Route, authorization: string | undefined): Promise<Actor> {
  const actor = await host.actorFor(authorization);
  if (route.auth === 'public') return actor ?? { kind: 'system' };
  if (!actor) throw new HttpError('unauthorized', 'A fan token or a role key is required.');
  const allowed = route.auth === 'fan' ? actor.kind === 'fan' : actor.kind === 'account' || (route.auth as readonly string[]).includes(actor.kind);
  if (!allowed) throw new HttpError('forbidden', 'This credential may not call this route.');
  return actor;
}

async function callNamed(app: DomainApp, route: Route, actor: Actor, input: Record<string, unknown>): Promise<unknown> {
  const name = typeof route.name === 'function' ? route.name(input) : route.name;
  return domainFn(app, route.slice, name)(actor, input);
}

export function registerRoutes(fastify: FastifyInstance, host: DomainHost): void {
  const app = host.app as unknown as DomainApp;
  for (const route of routes) {
    fastify.route({
      method: route.method,
      url: route.url,
      handler: async (request, reply) => {
        try {
          const actor = await authorize(host, route, request.headers.authorization);
          const input = {
            ...parse(route.query, request.query, 'query'),
            ...parse(route.body, request.body, 'body'),
            ...(request.params as Record<string, string>),
          };
          const result = route.call ? await route.call(app, actor, input, host.ai) : await callNamed(app, route, actor, input);
          return reply.code(200).send(result ?? null);
        } catch (error) {
          const { status, body } = toErrorResponse(error);
          if (status >= 500) request.log.error(error);
          return reply.code(status).send(body);
        }
      },
    });
  }
}
