// Who the caller is: joining, the fan token, the fan's own profile. Owner: lane A.
// Both hosts authenticate the same way: `fanIdForToken` turns a bearer token into a fan id.
import { JoinRequest, type JoinResponse, type MeResponse, type StoredEvent } from '@sidequest/contracts';
import * as checkin from './checkin';
import * as fan from './fan';
import { DomainError, newEvent, payloadOf, type Command, type Query, type ReduceCtx } from './kernel';

export type SessionState = {
  /** fan_joined's tokenHash → fan id. */
  fanIdByTokenHash: Record<string, string>;
};

export const initial: SessionState = { fanIdByTokenHash: {} };

export function reduce(state: SessionState, event: StoredEvent, _ctx: ReduceCtx): SessionState {
  const joined = payloadOf(event, 'fan_joined');
  if (joined) return { fanIdByTokenHash: { ...state.fanIdByTokenHash, [joined.tokenHash]: joined.fanId } };
  return state;
}

/** SHA-256 of the token, as lowercase hex. Web Crypto: the same in the browser and in Node. */
export async function hashToken(token: string): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** POST /api/users. Anyone may join; the body is parsed here, so both hosts refuse the same input. */
const join: Command<unknown, JoinResponse> = async (_state, ctx, _actor, body) => {
  const parsed = JoinRequest.safeParse(body);
  if (!parsed.success) throw new DomainError('bad_request', 'A nickname needs 2 to 20 characters.');
  const { nickname, genres, artistIds, isAdult } = parsed.data;
  const fanId = ctx.newId();
  // Two random ids (newId is crypto.randomUUID in both hosts): 244 random bits.
  const token = `${ctx.newId()}${ctx.newId()}`.replaceAll('-', '');
  const actor = { kind: 'fan' as const, id: fanId };
  const events = [newEvent('fan_joined', actor, { fanId, nickname, tokenHash: await hashToken(token) })];
  if (genres || artistIds || isAdult !== undefined) {
    events.push(newEvent('fan_tastes_set', actor, { fanId, genres: genres ?? [], artistIds: artistIds ?? [], isAdult: isAdult ?? false }));
  }
  return { events, result: { fan: { id: fanId, nickname }, token } };
};

/** The fan behind a bearer token, or null. Hosts call it with the system actor. */
const fanIdForToken: Query<{ token: string }, string | null> = async (state, _ctx, _actor, { token }) =>
  state.session.fanIdByTokenHash[await hashToken(token)] ?? null;

/** GET /api/me. */
const me: Query<void, MeResponse> = (state, _ctx, actor) => {
  const profile = actor.kind === 'fan' && actor.id ? fan.profile(state, actor.id) : null;
  if (!actor.id || !profile) throw new DomainError('unauthorized', 'Join first.');
  return { id: actor.id, nickname: profile.nickname, points: checkin.points(state, actor.id) };
};

export const queries = { fanIdForToken, me };
export const commands = { join };
