// The typed API client. Every call names the Zod schema of its response; the client parses
// the body with it and turns any failure into one ApiError.
//
//   const now = await api.get('/api/now', NowSchema)
//   await api.post('/api/checkins', { code }, CheckinResultSchema)
//   await api.get('/api/org/density', DensitySchema, { as: 'organizer' })
//
// VITE_API_MODE picks the adapter: `mock` (the default) answers in the browser, `http`
// calls the API at VITE_API_URL.

import type { z } from 'zod'
import { clearFan, getFan, getStaffKey, type StaffRole } from '@/session'
import { httpTransport } from './http'
import { mockTransport } from './mock'
import { ApiError, type Method, type Transport } from './transport'

export { ApiError } from './transport'

export type ApiMode = 'mock' | 'http'

export const apiMode: ApiMode = import.meta.env.VITE_API_MODE === 'http' ? 'http' : 'mock'

const transport: Transport = apiMode === 'http' ? httpTransport : mockTransport

export interface RequestOptions {
  /** Send this staff role's key instead of the fan token. */
  as?: StaffRole
}

/**
 * The server does not know this fan any more (its event log was emptied). The browser would keep
 * the dead session for good, so drop it and join again, then come back to the same screen.
 */
function rejoin(): void {
  if (!getFan()) return // another request of this screen already did
  clearFan()
  const here = window.location.pathname + window.location.search
  window.location.replace(`/join?next=${encodeURIComponent(here)}`)
}

async function request<T>(
  method: Method,
  path: string,
  schema: z.ZodType<T>,
  body: unknown,
  options: RequestOptions = {},
): Promise<T> {
  const token = (options.as ? getStaffKey(options.as) : getFan()?.token) ?? undefined
  const json = await transport({ method, path, body, token, role: options.as ?? 'fan' }).catch((error: unknown) => {
    if (apiMode === 'http' && !options.as && token && error instanceof ApiError && error.code === 'unauthorized') rejoin()
    throw error
  })
  const parsed = schema.safeParse(json)
  if (!parsed.success) {
    console.error(`Response of ${method} ${path} does not match its schema`, parsed.error)
    throw new ApiError('bad_response', `The response of ${method} ${path} has an unexpected shape`, 200)
  }
  return parsed.data
}

export const api = {
  get: <T>(path: string, schema: z.ZodType<T>, options?: RequestOptions) =>
    request('GET', path, schema, undefined, options),
  post: <T>(path: string, body: unknown, schema: z.ZodType<T>, options?: RequestOptions) =>
    request('POST', path, schema, body, options),
  put: <T>(path: string, body: unknown, schema: z.ZodType<T>, options?: RequestOptions) =>
    request('PUT', path, schema, body, options),
  patch: <T>(path: string, body: unknown, schema: z.ZodType<T>, options?: RequestOptions) =>
    request('PATCH', path, schema, body, options),
  delete: <T>(path: string, schema: z.ZodType<T>, options?: RequestOptions) =>
    request('DELETE', path, schema, undefined, options),
}
