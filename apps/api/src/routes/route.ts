import type { ActorKind } from '@sidequest/contracts';
import type { z } from 'zod';

/** Who may call a route: anyone, a fan token, or one of these role keys. */
export type Auth = 'public' | 'fan' | readonly Exclude<ActorKind, 'fan' | 'system'>[];

/**
 * One HTTP route = one domain function. The input is the path params, the parsed query and the
 * parsed body, merged into one object. A function the slice has not written yet answers 501.
 */
export type Route = {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  url: string;
  auth: Auth;
  slice: string;
  /** The function's name in `app.<slice>`, or a choice made from the parsed input. */
  name: string | ((input: Record<string, unknown>) => string);
  body?: z.ZodType;
  query?: z.ZodType;
};

const route =
  (method: Route['method']) =>
  (url: string, auth: Auth, slice: string, name: Route['name'], schemas: Pick<Route, 'body' | 'query'> = {}): Route => ({
    method,
    url,
    auth,
    slice,
    name,
    ...schemas,
  });

export const get = route('GET');
export const post = route('POST');
export const put = route('PUT');
export const patch = route('PATCH');
