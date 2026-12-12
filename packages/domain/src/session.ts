// Who the caller is: joining, the fan token, the fan's own profile. Owner: lane A.
// Both hosts authenticate the same way: `fanIdForToken` turns a bearer token into a fan id.
import { JoinRequest, type JoinResponse, type MeResponse, type StoredEvent } from '@sidequest/contracts';
import * as checkin from './checkin';
import * as fan from './fan';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type NewEvent, type Query, type ReduceCtx } from './kernel';
import { hashToken, newToken } from './secrets';

export type SessionState = {
  /** The hash of each open session's token → fan id. */
  fanIdByTokenHash: Record<string, string>;
};

export const initial: SessionState = { fanIdByTokenHash: {} };

export function reduce(state: SessionState, event: StoredEvent, _ctx: ReduceCtx): SessionState {
  const joined = payloadOf(event, 'fan_joined');
  const signedIn = joined ?? payloadOf(event, 'fan_signed_in');
  if (signedIn) return { fanIdByTokenHash: { ...state.fanIdByTokenHash, [signedIn.tokenHash]: signedIn.fanId } };
  const ended = payloadOf(event, 'signed_out');
  if (ended) {
    const { [ended.tokenHash]: _gone, ...fanIdByTokenHash } = state.fanIdByTokenHash;
    return { fanIdByTokenHash };
  }
  return state;
}

/** A new fan: what is recorded, and the token their phone keeps. */
export async function joinEvents(ctx: Ctx, { nickname, genres, artistIds, isAdult }: JoinRequest): Promise<{ events: NewEvent[]; result: JoinResponse }> {
  const fanId = ctx.newId();
  const token = newToken(ctx);
  const actor = { kind: 'fan' as const, id: fanId };
  const events = [newEvent('fan_joined', actor, { fanId, nickname, tokenHash: await hashToken(token) })];
  if (genres || artistIds || isAdult !== undefined) {
    events.push(newEvent('fan_tastes_set', actor, { fanId, genres: genres ?? [], artistIds: artistIds ?? [], isAdult: isAdult ?? false }));
  }
  return { events, result: { fan: { id: fanId, nickname }, token } };
}

/** POST /api/users. Anyone may join with a nickname; the body is parsed here, so both hosts refuse the same input. */
const join: Command<unknown, JoinResponse> = async (_state, ctx, _actor, body) => {
  const parsed = JoinRequest.safeParse(body);
  if (!parsed.success) throw new DomainError('bad_request', 'A nickname needs 2 to 20 characters.');
  return joinEvents(ctx, parsed.data);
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
