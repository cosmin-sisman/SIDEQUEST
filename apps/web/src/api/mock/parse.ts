// Request bodies are checked at the edge, as the API does: a body that breaks its contract is a bad_request.
import { DomainError } from '@sidequest/domain'
import type { z } from 'zod'

export function parseBody<T>(schema: z.ZodType<T>, body: unknown): T {
  const parsed = schema.safeParse(body)
  if (!parsed.success) throw new DomainError('bad_request', parsed.error.issues[0]?.message ?? 'Invalid request body')
  return parsed.data
}
