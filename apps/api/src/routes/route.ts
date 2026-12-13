import type { Actor, ActorKind } from '@sidequest/contracts';
import type { Ai } from '../ai';
import { HttpError } from '../errors';
import type { z } from 'zod';

/** Who may call a route: anyone, a fan token, or one of these role keys. An account passes every staff route: the domain checks its role. */
export type Auth = 'public' | 'fan' | readonly Exclude<ActorKind, 'fan' | 'system' | 'account'>[];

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
  /** For the rare route that spans two functions: called instead of `app.<slice>.<name>`. */
  call?: (app: DomainApp, actor: Actor, input: Record<string, unknown>, ai: Ai) => Promise<unknown>;
};

/** The domain app as the router sees it: functions a slice has not written yet are undefined. */
export type DomainApp = Record<string, Record<string, ((actor: Actor, input: unknown) => Promise<unknown>) | undefined>>;

const route =
  (method: Route['method']) =>
  (url: string, auth: Auth, slice: string, name: Route['name'], schemas: Pick<Route, 'body' | 'query' | 'call'> = {}): Route => ({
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

/** A slice function by name; one the slice has not written yet answers 501. */
export function domainFn(app: DomainApp, slice: string, name: string): (actor: Actor, input: unknown) => Promise<unknown> {
  const fn = app[slice]?.[name];
  if (!fn) throw new HttpError('not_implemented', `${slice}.${name} is not built yet.`);
  return fn;
}
