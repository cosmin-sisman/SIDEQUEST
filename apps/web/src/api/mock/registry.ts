// The mock API: answers requests in the browser, with no network, by calling the domain app of
// this tab (./host). Each slice writes its own file in ./handlers/ that exports `handlers`, made
// with defineHandlers; files there are picked up by name, so adding one never touches a shared
// file. A handler is one line: `(c) => mockApp().<slice>.<name>(actorOf(c), input)`.

import type { Actor } from '@sidequest/contracts';
import { DomainError } from '@sidequest/domain';
import { ApiError, type Method, type Transport, type TransportRequest } from '../transport';

export interface MockContext {
  /** Values of the `:name` segments of the route. */
  params: Record<string, string>;
  query: URLSearchParams;
  body: unknown;
  /** Who calls: the tab's fan, or the staff role the request was sent as. Use actorOf(c). */
  actor: Actor;
}

/** Returns the response body (or its promise); a DomainError becomes the error response. */
export type MockHandler = (context: MockContext) => unknown;

/** Keys are `METHOD /api/path/:param`, such as `GET /api/quests/:id`. */
export type MockHandlers = Partial<Record<`${Method} /api/${string}`, MockHandler>>;

export const defineHandlers = (handlers: MockHandlers) => handlers;

interface Route {
  method: string;
  pattern: RegExp;
  names: string[];
  handler: MockHandler;
}

export function compileRoutes(modules: Record<string, { handlers?: MockHandlers }>): Route[] {
  const routes: Route[] = [];
  const seen = new Map<string, string>();
  for (const [source, module] of Object.entries(modules)) {
    for (const [key, handler] of Object.entries(module.handlers ?? {})) {
      if (!handler) continue;
      const earlier = seen.get(key);
      if (earlier) throw new Error(`Mock route "${key}" is defined in both ${earlier} and ${source}`);
      seen.set(key, source);
      const [method, path] = key.split(' ') as [string, string];
      const names: string[] = [];
      const pattern = new RegExp(
        '^' +
          path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/:(\w+)/g, (_, name: string) => {
            names.push(name);
            return '([^/]+)';
          }) +
          '$',
      );
      routes.push({ method, pattern, names, handler });
    }
  }
  return routes;
}

/** The API's status per error code (apps/api/src/errors.ts); every other refusal is a 409. */
const STATUS: Record<string, number> = {
  bad_request: 400,
  unauthorized: 401,
  forbidden: 403,
  not_found: 404,
  rate_limited: 429,
  internal: 500,
  not_implemented: 501,
};

function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  if (error instanceof DomainError) return new ApiError(error.code, error.message, STATUS[error.code] ?? 409);
  console.error('Mock handler failed', error);
  return new ApiError('internal', 'Something went wrong.', 500);
}

/** Pretend network time, so loading states show in mock mode too. */
const LATENCY_MS = 120;

export function createMockTransport(
  routes: Route[],
  resolveActor: (request: TransportRequest) => Promise<Actor>,
  latencyMs = LATENCY_MS,
): Transport {
  return async (request) => {
    const { method, path, body } = request;
    if (latencyMs > 0) await new Promise((resolve) => setTimeout(resolve, latencyMs));
    const url = new URL(path, 'http://mock.invalid');
    for (const route of routes) {
      if (route.method !== method) continue;
      const match = route.pattern.exec(url.pathname);
      if (!match) continue;
      const params = Object.fromEntries(route.names.map((name, i) => [name, decodeURIComponent(match[i + 1]!)]));
      try {
        const actor = await resolveActor(request);
        const result = await route.handler({
          params,
          query: url.searchParams,
          // A copy, so a handler can never keep a reference to the caller's object.
          body: body === undefined ? undefined : structuredClone(body),
          actor,
        });
        // JSON round trip, as the network would do.
        return result === undefined ? null : JSON.parse(JSON.stringify(result));
      } catch (error) {
        throw toApiError(error);
      }
    }
    throw new ApiError('not_found', `No mock handler for ${method} ${url.pathname}`, 404);
  };
}
