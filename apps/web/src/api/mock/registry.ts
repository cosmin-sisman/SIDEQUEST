// The mock API: answers requests in the browser, with no network.
//
// Each slice writes its own file in ./handlers/ that exports `handlers`, made with
// defineHandlers. Files there are picked up by name, so adding one never touches a shared
// file. State lives in localStorage under `sq-mock:*`, so it survives a reload and every tab
// of the browser sees the same data.

import { publish, type LiveMessage } from '@/live/bus'
import { ApiError, type Method, type Transport } from '../transport'

export interface MockDb {
  /** Reads a stored value, or `initial` when the key was never written. */
  get<T>(key: string, initial: T): T
  set<T>(key: string, value: T): void
}

export interface MockContext {
  /** Values of the `:name` segments of the route. */
  params: Record<string, string>
  query: URLSearchParams
  body: unknown
  /** The bearer token of the request, if any. */
  token: string | undefined
  db: MockDb
  /** Tell every tab that data changed, as the SSE stream will. */
  emit(message: LiveMessage): void
}

/** Return the response body, or throw mockError for an error response. */
export type MockHandler = (context: MockContext) => unknown

/** Keys are `METHOD /api/path/:param`, such as `GET /api/quests/:id`. */
export type MockHandlers = Partial<Record<`${Method} /api/${string}`, MockHandler>>

export const defineHandlers = (handlers: MockHandlers) => handlers

export function mockError(code: string, message: string, status = 400): ApiError {
  return new ApiError(code, message, status)
}

const PREFIX = 'sq-mock:'

export const mockDb: MockDb = {
  get<T>(key: string, initial: T): T {
    const raw = localStorage.getItem(PREFIX + key)
    return raw === null ? initial : (JSON.parse(raw) as T)
  },
  set<T>(key: string, value: T) {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  },
}

/** Forget every mock value, as a fresh browser would. */
export function resetMockDb(): void {
  for (const key of Object.keys(localStorage)) if (key.startsWith(PREFIX)) localStorage.removeItem(key)
}

interface Route {
  method: string
  pattern: RegExp
  names: string[]
  handler: MockHandler
  source: string
}

export function compileRoutes(modules: Record<string, { handlers?: MockHandlers }>): Route[] {
  const routes: Route[] = []
  const seen = new Map<string, string>()
  for (const [source, module] of Object.entries(modules)) {
    for (const [key, handler] of Object.entries(module.handlers ?? {})) {
      if (!handler) continue
      const earlier = seen.get(key)
      if (earlier) throw new Error(`Mock route "${key}" is defined in both ${earlier} and ${source}`)
      seen.set(key, source)
      const [method, path] = key.split(' ') as [string, string]
      const names: string[] = []
      const pattern = new RegExp(
        '^' +
          path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/:(\w+)/g, (_, name: string) => {
            names.push(name)
            return '([^/]+)'
          }) +
          '$',
      )
      routes.push({ method, pattern, names, handler, source })
    }
  }
  return routes
}

/** Pretend network time, so loading states show in mock mode too. */
const LATENCY_MS = 120

export function createMockTransport(routes: Route[], latencyMs = LATENCY_MS): Transport {
  return async ({ method, path, body, token }) => {
    if (latencyMs > 0) await new Promise((resolve) => setTimeout(resolve, latencyMs))
    const url = new URL(path, 'http://mock.invalid')
    for (const route of routes) {
      if (route.method !== method) continue
      const match = route.pattern.exec(url.pathname)
      if (!match) continue
      const params = Object.fromEntries(route.names.map((name, i) => [name, decodeURIComponent(match[i + 1]!)]))
      const result = await route.handler({
        params,
        query: url.searchParams,
        // A copy, so a handler can never keep a reference to the caller's object.
        body: body === undefined ? undefined : structuredClone(body),
        token,
        db: mockDb,
        emit: (message) => publish(message),
      })
      // JSON round trip, as the network would do.
      return result === undefined ? null : JSON.parse(JSON.stringify(result))
    }
    throw new ApiError('not_found', `No mock handler for ${method} ${url.pathname}`, 404)
  }
}
