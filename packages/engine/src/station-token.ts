/**
 * The rotating station token (specification §8, SQ-402).
 *
 * The QR link is `https://<host>/c/<token>`, with `token = <stationId>.<w>.<sig>`,
 * `w = floor(epoch seconds / 20)` and `sig` the first 12 base64url characters of
 * `HMAC-SHA256(station secret, "<stationId>|<w>")`. A 6-character code for typing in by hand
 * comes from the same HMAC. Both are accepted in their own window and the one after it,
 * so each is valid for 20–40 seconds.
 *
 * Web Crypto only (`globalThis.crypto.subtle`), so this runs in Node and in browsers.
 */

export const TOKEN_WINDOW_SECONDS = 20;
export const SIGNATURE_LENGTH = 12;
export const CODE_LENGTH = 6;
/** 32 characters, without 0, 1, I and O, which are easy to misread. */
export const CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

/** The 9 bytes the 12-character signature encodes. The code uses the bytes after them. */
const SIGNATURE_BYTES = 9;

export interface StationToken {
  /** `<stationId>.<w>.<sig>`: the path segment after `/c/`. */
  token: string;
  /** The 6-character code shown under the QR. */
  code: string;
  window: number;
  /** Seconds until the next window starts; the token stays valid one window longer. */
  expiresInSec: number;
}

export type TokenFailure = 'malformed' | 'bad_signature' | 'expired';

export type TokenCheck =
  | { ok: true; stationId: string; window: number }
  | { ok: false; reason: TokenFailure };

export interface StationSecret {
  stationId: string;
  secret: string;
}

export type CodeCheck = { ok: true; stationId: string; window: number } | { ok: false; reason: 'unknown_code' };

/** The window a moment falls in. */
export function tokenWindow(nowMs: number): number {
  return Math.floor(nowMs / 1000 / TOKEN_WINDOW_SECONDS);
}

async function hmac(secret: string, message: string): Promise<Uint8Array> {
  const encoder = new TextEncoder();
  const key = await globalThis.crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  return new Uint8Array(await globalThis.crypto.subtle.sign('HMAC', key, encoder.encode(message)));
}

const BASE64URL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

/** Base64url of a byte count divisible by 3, so there is no padding to strip. */
function base64url(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i + 2 < bytes.length; i += 3) {
    const n = (bytes[i]! << 16) | (bytes[i + 1]! << 8) | bytes[i + 2]!;
    out += BASE64URL[(n >> 18) & 63]! + BASE64URL[(n >> 12) & 63]! + BASE64URL[(n >> 6) & 63]! + BASE64URL[n & 63]!;
  }
  return out;
}

/** Signature and code for one station and one window. */
async function signWindow(stationId: string, secret: string, window: number) {
  const mac = await hmac(secret, `${stationId}|${window}`);
  const sig = base64url(mac.subarray(0, SIGNATURE_BYTES));
  let code = '';
  for (const byte of mac.subarray(SIGNATURE_BYTES, SIGNATURE_BYTES + CODE_LENGTH)) {
    code += CODE_ALPHABET[byte % CODE_ALPHABET.length]!;
  }
  return { sig, code };
}

/** Compares without stopping at the first difference. */
function sameText(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** The windows accepted at `nowMs`: the current one and the one before it. */
function acceptedWindows(nowMs: number): [number, number] {
  const current = tokenWindow(nowMs);
  return [current, current - 1];
}

/** The token and code a station shows at `nowMs`. */
export async function signStationToken(stationId: string, secret: string, nowMs: number): Promise<StationToken> {
  const window = tokenWindow(nowMs);
  const { sig, code } = await signWindow(stationId, secret, window);
  const nextWindowMs = (window + 1) * TOKEN_WINDOW_SECONDS * 1000;
  return {
    token: `${stationId}.${window}.${sig}`,
    code,
    window,
    expiresInSec: Math.ceil((nextWindowMs - nowMs) / 1000),
  };
}

/**
 * Splits a token into its parts, so the caller can look up the station's secret.
 * The station id may itself contain dots: the window and the signature are the last two parts.
 */
export function parseStationToken(token: string): { stationId: string; window: number; sig: string } | null {
  const parts = token.split('.');
  if (parts.length < 3) return null;
  const sig = parts.pop()!;
  const windowText = parts.pop()!;
  const stationId = parts.join('.');
  if (stationId === '' || !/^(0|[1-9]\d*)$/.test(windowText) || sig.length !== SIGNATURE_LENGTH) return null;
  return { stationId, window: Number(windowText), sig };
}

/** Checks a scanned token against the station's secret at `nowMs`. */
export async function verifyStationToken(token: string, secret: string, nowMs: number): Promise<TokenCheck> {
  const parsed = parseStationToken(token);
  if (!parsed) return { ok: false, reason: 'malformed' };
  const { sig } = await signWindow(parsed.stationId, secret, parsed.window);
  if (!sameText(sig, parsed.sig)) return { ok: false, reason: 'bad_signature' };
  if (!acceptedWindows(nowMs).includes(parsed.window)) return { ok: false, reason: 'expired' };
  return { ok: true, stationId: parsed.stationId, window: parsed.window };
}

/** Upper case, without spaces or dashes, as a fan may type it. */
export function normalizeStationCode(input: string): string {
  return input.toUpperCase().replace(/[\s-]/g, '');
}

/**
 * Finds the station whose code a fan typed at `nowMs`. The code alone does not name its
 * station, so the caller passes the stations the fan could be checking in at.
 */
export async function verifyStationCode(
  input: string,
  stations: readonly StationSecret[],
  nowMs: number,
): Promise<CodeCheck> {
  const code = normalizeStationCode(input);
  if (code.length !== CODE_LENGTH) return { ok: false, reason: 'unknown_code' };
  for (const window of acceptedWindows(nowMs)) {
    for (const { stationId, secret } of stations) {
      const expected = await signWindow(stationId, secret, window);
      if (sameText(expected.code, code)) return { ok: true, stationId, window };
    }
  }
  return { ok: false, reason: 'unknown_code' };
}
