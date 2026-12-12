import type { ErrorBody } from '@sidequest/contracts';
import { DomainError } from '@sidequest/domain';

/** HTTP status per error code; every other domain refusal is a 409. */
const STATUS: Record<string, number> = {
  bad_request: 400,
  unauthorized: 401,
  forbidden: 403,
  not_found: 404,
  rate_limited: 429,
  internal: 500,
  not_implemented: 501,
};

export class HttpError extends Error {
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

/** Any thrown value → the status and the fixed error body. */
export function toErrorResponse(error: unknown): { status: number; body: ErrorBody } {
  if (error instanceof DomainError || error instanceof HttpError) {
    return { status: STATUS[error.code] ?? 409, body: { error: { code: error.code, message: error.message } } };
  }
  const fastifyCode = (error as { statusCode?: number })?.statusCode;
  if (fastifyCode && fastifyCode >= 400 && fastifyCode < 500) {
    return { status: 400, body: { error: { code: 'bad_request', message: (error as Error).message } } };
  }
  return { status: 500, body: { error: { code: 'internal', message: 'Something went wrong.' } } };
}
