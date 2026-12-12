import { ApiError, toApiError, type Transport } from './transport'

/** Empty means the same origin; in dev, Vite proxies `/api` to the API. */
export const apiBaseUrl = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

export const httpTransport: Transport = async ({ method, path, body, token }) => {
  const headers: Record<string, string> = { accept: 'application/json' }
  if (body !== undefined) headers['content-type'] = 'application/json'
  if (token) headers.authorization = `Bearer ${token}`

  let response: Response
  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError('network', 'The server could not be reached', 0)
  }

  const text = await response.text()
  let json: unknown = null
  let parsed = true
  if (text) {
    try {
      json = JSON.parse(text)
    } catch {
      parsed = false
    }
  }
  // An error page from a proxy (an HTML 502) still reads as its status.
  if (!response.ok) throw toApiError(response.status, json)
  if (!parsed) throw new ApiError('bad_response', 'The server sent a response that is not JSON', response.status)
  return json
}
