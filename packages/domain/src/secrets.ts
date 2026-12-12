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
