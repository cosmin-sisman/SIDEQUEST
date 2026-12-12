// What every adapter implements: send one request, return the parsed JSON body or throw ApiError.
// `http` talks to the NestJS API; `mock` answers in the browser (see ./mock).

import type { StaffRole } from '@/session'

export type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export interface TransportRequest {
  method: Method
  /** The full API path, with `/api`, such as `/api/now`. */
  path: string
  body?: unknown
  /** The bearer token: the fan token or a staff key. */
  token?: string
  /** Who the token belongs to: the fan, or the staff role the request is sent as. */
  role: 'fan' | StaffRole
}

export type Transport = (request: TransportRequest) => Promise<unknown>

/** The one error a caller sees, from the `{ error: { code, message } }` body or from the client itself. */
export class ApiError extends Error {
  readonly code: string
  readonly status: number

  constructor(code: string, message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
  }
}

/** Reads an error body of any shape into an ApiError. */
export function toApiError(status: number, body: unknown): ApiError {
  const error = (body as { error?: { code?: unknown; message?: unknown } } | null)?.error
  const code = typeof error?.code === 'string' ? error.code : `http_${status}`
  const message = typeof error?.message === 'string' ? error.message : `Request failed with status ${status}`
  return new ApiError(code, message, status)
}
