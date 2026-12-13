// Hashes and tokens: how the log recognises a secret without holding it.
import type { Ctx } from './kernel';

/** SHA-256 as lowercase hex. Web Crypto: the same in the browser and in Node. */
export async function hashToken(token: string): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Two random ids (crypto.randomUUID in both hosts): 244 random bits. */
export const newToken = (ctx: Pick<Ctx, 'newId'>): string => `${ctx.newId()}${ctx.newId()}`.replaceAll('-', '');

/** What an address is recognised by. Keyed with the server's secret, so the log alone cannot be matched to a list of addresses. */
export const emailHash = (secret: string, email: string): Promise<string> => hashToken(`${secret}:email:${email}`);

/** `ana@aurora.test` → `a•••@•••.test`: enough to recognise it, not enough to write to it. */
export function maskEmail(email: string): string {
  const [local = '', domain = ''] = email.split('@');
  return `${local.slice(0, 1)}•••@•••.${domain.split('.').at(-1)}`;
}

// ─── Passwords ───────────────────────────────────────────────────────────────

const ROUNDS = 600_000;
async function stretch(password: string, salt: string, rounds: number): Promise<string> {
  const { subtle } = globalThis.crypto;
  const key = await subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: rounds }, key, 256);
  return Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, '0')).join('');
}
export const hashPassword = async (ctx: Pick<Ctx, 'newId'>, password: string) => {
  const salt = newToken(ctx);
  return `pbkdf2$${ROUNDS}$${salt}$${await stretch(password, salt, ROUNDS)}`;
};
/** Compares every character, so the time says nothing about how close a guess was. */
export const same = (a: string, b: string) => a.length === b.length && [...a].reduce((diff, c, i) => diff | (c.charCodeAt(0) ^ b.charCodeAt(i)), 0) === 0;
/** Without a stored hash the same work is done, so an unknown address answers as slowly as a known one. */
export async function passwordFits(password: string, stored: string | null): Promise<boolean> {
  const [, rounds = String(ROUNDS), salt = 'nobody', hash = ''] = stored?.split('$') ?? [];
  return same(await stretch(password, salt, Number(rounds)), hash);
}
