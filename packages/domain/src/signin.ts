// Signing in (spec §5, §10.5): codes by email, passwords and social accounts for fans, codes for staff.
// The log holds only hashes: an address is recognised by its keyed hash, a password by its PBKDF2 hash,
// and a code lives for minutes. What to write to a person goes out through `Decision.mail`.
import type {
  Account,
  CodePurpose,
  EnterCodeRequest,
  FanAccount,
  JoinResponse,
  Mail,
  OpenRegisterRequest,
  OpenSaveRequest,
  PasswordSignInRequest,
  RegisterFanRequest,
  SaveFanRequest,
  SendCodeRequest,
  SendCodeResponse,
  SignInOptions,
  SignOutRequest,
  SocialProvider,
  SocialSignInRequest,
  SocialSignInResponse,
  StaffRegisterRequest,
  StaffSignedIn,
  StoredEvent,
} from '@sidequest/contracts';
import * as access from './access';
import * as fan from './fan';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type Decision, type NewEvent, type Query, type ReduceCtx } from './kernel';
import { emailHash, hashPassword, hashToken, maskEmail, newToken, passwordFits, same } from './secrets';
import { joinEvents } from './session';
import type { State } from './state';

const MINUTE = 60_000;
const CODE_MINUTES = 10;
/** Wrong tries before a code is dead. */
const MAX_WRONG_CODES = 5;
/** Codes one address can ask for in `WINDOW`. */
const MAX_CODES = 5;
/** §10.5: ten wrong passwords in 15 minutes close the door for 15 minutes. */
const MAX_WRONG_PASSWORDS = 10;
const WINDOW = 15 * MINUTE;

type Challenge = { purpose: CodePurpose; emailHash: string; emailMasked: string; codeHash: string; atMs: number; wrong: number; used: boolean };
type Ways = { email: string | null; passwordHash: string | null; social: SocialProvider[] };

export interface SigninState {
  challenges: Record<string, Challenge>;
  wrongPasswords: { emailHash: string; atMs: number }[];
  fanByEmail: Record<string, string>;
  /** `provider:subjectHash` → fan id. */
  fanBySocial: Record<string, string>;
  ways: Record<string, Ways>;
  /** Account id → password hash; only where the server cannot send codes. */
  staffPasswords: Record<string, string>;
}
export const initial: SigninState = { challenges: {}, wrongPasswords: [], fanByEmail: {}, fanBySocial: {}, ways: {}, staffPasswords: {} };

const GUEST: Ways = { email: null, passwordHash: null, social: [] };

export function reduce(state: SigninState, event: StoredEvent, _ctx: ReduceCtx): SigninState {
  const atMs = Date.parse(event.at);
  const sent = payloadOf(event, 'login_code_sent');
  if (sent) {
    const { challengeId, ...challenge } = sent;
    const recent = Object.fromEntries(Object.entries(state.challenges).filter(([, c]) => c.atMs > atMs - WINDOW));
    return { ...state, challenges: { ...recent, [challengeId]: { ...challenge, atMs, wrong: 0, used: false } } };
  }
  const touched = payloadOf(event, 'login_code_refused') ?? payloadOf(event, 'login_code_used');
  if (touched) {
    const challenge = state.challenges[touched.challengeId];
    if (!challenge) return state;
    const next = event.type === 'login_code_used' ? { ...challenge, used: true } : { ...challenge, wrong: challenge.wrong + 1 };
    return { ...state, challenges: { ...state.challenges, [touched.challengeId]: next } };
  }
  const wrong = payloadOf(event, 'password_refused');
  if (wrong) return { ...state, wrongPasswords: [...state.wrongPasswords.filter((w) => w.atMs > atMs - WINDOW), { emailHash: wrong.emailHash, atMs }] };
  const saved = payloadOf(event, 'fan_account_saved');
  if (saved) {
    const before = state.ways[saved.fanId] ?? GUEST;
    const ways = { ...before, email: saved.emailMasked, passwordHash: saved.passwordHash ?? before.passwordHash };
    return { ...state, fanByEmail: { ...state.fanByEmail, [saved.emailHash]: saved.fanId }, ways: { ...state.ways, [saved.fanId]: ways } };
  }
  const linked = payloadOf(event, 'fan_social_linked');
  if (linked) {
    const before = state.ways[linked.fanId] ?? GUEST;
    return {
      ...state,
      fanBySocial: { ...state.fanBySocial, [`${linked.provider}:${linked.subjectHash}`]: linked.fanId },
      ways: { ...state.ways, [linked.fanId]: { ...before, social: [...new Set([...before.social, linked.provider])] } },
    };
  }
  const staff = payloadOf(event, 'staff_password_set');
  if (staff) return { ...state, staffPasswords: { ...state.staffPasswords, [staff.accountId]: staff.passwordHash } };
  return state;
}

/** How a fan gets back in; everybody who only gave a nickname is a guest. */
export const waysOf = (state: State, fanId: string): Ways => state.signin.ways[fanId] ?? GUEST;

// ─── Codes ───────────────────────────────────────────────────────────────────

const codeHash = (ctx: Ctx, challengeId: string, code: string) => hashToken(`${ctx.secret}:code:${challengeId}:${code}`);
/** Six digits out of a random id. */
const newCode = async (ctx: Ctx) => String(Number.parseInt((await hashToken(newToken(ctx))).slice(0, 12), 16) % 1_000_000).padStart(6, '0');

const codeMail = (to: string, code: string): Mail => ({
  to,
  subject: `${code} is your SIDEQUEST code`,
  text: `Enter it in the app to sign in. It works once, for ${CODE_MINUTES} minutes. If it was not you, ignore this message.`,
  code,
});

/** POST /api/auth/code */
const sendCode: Command<SendCodeRequest, SendCodeResponse> = async (state, ctx, _actor, { email, purpose }) => {
  if (!ctx.canMail) throw new DomainError('not_connected', 'This server cannot send email yet.');
  const hash = await emailHash(ctx.secret, email);
  const recent = Object.values(state.signin.challenges).filter((c) => c.emailHash === hash && c.atMs > ctx.nowMs - WINDOW);
  if (recent.length >= MAX_CODES) throw new DomainError('rate_limited', 'Too many codes for this address. Try again in 15 minutes.');
  const known = purpose === 'fan_sign_up' || (purpose === 'staff' ? (await access.accountByEmail(state.access, ctx.secret, hash))?.status === 'active' : state.signin.fanByEmail[hash] !== undefined);
  const challengeId = `code-${ctx.newId()}`;
  const code = await newCode(ctx);
  const event = newEvent('login_code_sent', { kind: 'system' }, { challengeId, purpose, emailHash: hash, emailMasked: maskEmail(email), codeHash: await codeHash(ctx, challengeId, code) });
  return { events: [event], result: { challengeId, minutes: CODE_MINUTES }, mail: known ? [codeMail(email, code)] : [] };
};

type Proof = { challenge: Challenge; used: NewEvent } | { refused: Decision<never> };
/** Checks a code. A wrong one is recorded, so guessing ends after a few tries. */
async function prove(state: State, ctx: Ctx, purposes: CodePurpose[], { challengeId, code }: EnterCodeRequest): Promise<Proof> {
  const challenge = state.signin.challenges[challengeId];
  if (!challenge || !purposes.includes(challenge.purpose) || challenge.used || challenge.wrong >= MAX_WRONG_CODES || challenge.atMs + CODE_MINUTES * MINUTE <= ctx.nowMs) {
    throw new DomainError('invalid_token', 'This code is no longer valid. Ask for a new one.');
  }
  if (!same(await codeHash(ctx, challengeId, code), challenge.codeHash)) {
    return { refused: { events: [newEvent('login_code_refused', { kind: 'system' }, { challengeId })], error: new DomainError('invalid_token', 'That is not the code we sent. Check it and try again.') } };
  }
  return { challenge, used: newEvent('login_code_used', { kind: 'system' }, { challengeId }) };
}

// ─── Fans ────────────────────────────────────────────────────────────────────

async function signFanIn(state: State, ctx: Ctx, fanId: string, how: 'password' | 'code' | 'social', before: NewEvent[] = []): Promise<Decision<JoinResponse>> {
  const token = newToken(ctx);
  const { nickname } = fan.profile(state, fanId)!;
  return { events: [...before, newEvent('fan_signed_in', { kind: 'fan', id: fanId }, { fanId, tokenHash: await hashToken(token), how })], result: { fan: { id: fanId, nickname }, token } };
}

/** POST /api/auth/fan/register */
const register: Command<RegisterFanRequest, JoinResponse> = async (state, ctx, _actor, { password, join, ...entered }) => {
  const proof = await prove(state, ctx, ['fan_sign_up'], entered);
  if ('refused' in proof) return proof.refused;
  const { emailHash: hash, emailMasked } = proof.challenge;
  const known = state.signin.fanByEmail[hash];
  if (known) return signFanIn(state, ctx, known, 'code', [proof.used]);
  const { events, result } = await joinEvents(ctx, join);
  const fanId = result.fan.id;
  return { events: [proof.used, ...events, newEvent('fan_account_saved', { kind: 'fan', id: fanId }, { fanId, emailHash: hash, emailMasked, passwordHash: await hashPassword(ctx, password) })], result };
};

/** POST /api/auth/fan/code */
const fanCode: Command<EnterCodeRequest, JoinResponse> = async (state, ctx, _actor, entered) => {
  const proof = await prove(state, ctx, ['fan_sign_in'], entered);
  if ('refused' in proof) return proof.refused;
  return signFanIn(state, ctx, state.signin.fanByEmail[proof.challenge.emailHash]!, 'code', [proof.used]);
};

/** A server that sends email confirms the address with a code instead. */
function requireNoMail(ctx: Ctx) {
  if (ctx.canMail) throw new DomainError('not_connected', 'This server confirms the address with a code.');
}

/** POST /api/auth/fan/register-open */
const registerOpen: Command<OpenRegisterRequest, JoinResponse> = async (state, ctx, _actor, { email, password, join }) => {
  requireNoMail(ctx);
  const hash = await emailHash(ctx.secret, email);
  if (state.signin.fanByEmail[hash]) throw new DomainError('already_done', 'This email already has an account. Sign in with it.');
  const { events, result } = await joinEvents(ctx, join);
  const fanId = result.fan.id;
  return { events: [...events, newEvent('fan_account_saved', { kind: 'fan', id: fanId }, { fanId, emailHash: hash, emailMasked: maskEmail(email), passwordHash: await hashPassword(ctx, password) })], result };
};

function requireTriesLeft(state: State, ctx: Ctx, hash: string) {
  if (state.signin.wrongPasswords.filter((w) => w.emailHash === hash && w.atMs > ctx.nowMs - WINDOW).length >= MAX_WRONG_PASSWORDS) {
    throw new DomainError('rate_limited', ctx.canMail ? 'Too many wrong passwords. Wait 15 minutes, or sign in with a code.' : 'Too many wrong passwords. Wait 15 minutes.');
  }
}

/** POST /api/auth/fan/password */
const fanPassword: Command<PasswordSignInRequest, JoinResponse> = async (state, ctx, _actor, { email, password }) => {
  const hash = await emailHash(ctx.secret, email);
  requireTriesLeft(state, ctx, hash);
  const fanId = state.signin.fanByEmail[hash];
  if (!(await passwordFits(password, fanId ? waysOf(state, fanId).passwordHash : null)) || !fanId) {
    return { events: [newEvent('password_refused', { kind: 'system' }, { emailHash: hash })], error: new DomainError('unauthorized', 'The email or the password is not right.') };
  }
  return signFanIn(state, ctx, fanId, 'password');
};

/** POST /api/auth/fan/social: the host asks the provider who it is. A known address opens the account it belongs to. */
const fanSocial: Command<SocialSignInRequest, SocialSignInResponse> = async (state, ctx, _actor, { provider, credential, join }) => {
  if (!ctx.social?.providers.includes(provider)) throw new DomainError('not_connected', 'This way in is not connected here.');
  const person = await ctx.social.identify(provider, credential);
  if (!person) throw new DomainError('unauthorized', 'We could not confirm that account. Try again.');
  const subjectHash = await hashToken(`${ctx.secret}:${provider}:${person.subject}`);
  const hash = await emailHash(ctx.secret, person.email);
  const linked = state.signin.fanBySocial[`${provider}:${subjectHash}`];
  const known = linked ?? state.signin.fanByEmail[hash];
  const link = (fanId: string) => newEvent('fan_social_linked', { kind: 'fan', id: fanId }, { fanId, provider, subjectHash });
  if (known) {
    const { events, result } = await signFanIn(state, ctx, known, 'social', linked ? [] : [link(known)]);
    return { events, result: { status: 'in', ...result! } };
  }
  if (!join) return { events: [], result: { status: 'new', name: person.name } };
  const { events, result } = await joinEvents(ctx, join);
  const fanId = result.fan.id;
  return {
    events: [...events, newEvent('fan_account_saved', { kind: 'fan', id: fanId }, { fanId, emailHash: hash, emailMasked: maskEmail(person.email) }), link(fanId)],
    result: { status: 'in', ...result },
  };
};

const requireFan = (state: State, actor: { kind: string; id?: string | undefined }): string => {
  if (actor.kind !== 'fan' || !actor.id || !fan.profile(state, actor.id)) throw new DomainError('unauthorized', 'Join first.');
  return actor.id;
};
const publicWays = ({ email, passwordHash, social }: Ways): FanAccount => ({ email, password: passwordHash !== null, social });

/** GET /api/me/account */
const mine: Query<void, FanAccount> = (state, _ctx, actor) => publicWays(waysOf(state, requireFan(state, actor)));

/** POST /api/me/account: a guest gets an email and a password; somebody with an account, a new password. */
const save: Command<SaveFanRequest, FanAccount> = async (state, ctx, actor, { password, ...entered }) => {
  const fanId = requireFan(state, actor);
  const proof = await prove(state, ctx, ['fan_sign_up'], entered);
  if ('refused' in proof) return proof.refused;
  const { events, result } = await saved(state, ctx, fanId, proof.challenge, password);
  return { events: [proof.used, ...events], ...(result ? { result } : {}) };
};

/** POST /api/me/account/open */
const saveOpen: Command<OpenSaveRequest, FanAccount> = async (state, ctx, actor, { email, password }) => {
  requireNoMail(ctx);
  return saved(state, ctx, requireFan(state, actor), { emailHash: await emailHash(ctx.secret, email), emailMasked: maskEmail(email) }, password);
};

async function saved(state: State, ctx: Ctx, fanId: string, { emailHash: hash, emailMasked }: Pick<Challenge, 'emailHash' | 'emailMasked'>, password: string): Promise<Decision<FanAccount>> {
  const owner = state.signin.fanByEmail[hash];
  if (owner && owner !== fanId) throw new DomainError('already_done', 'This email already has an account. Sign out and sign in with it.');
  const before = waysOf(state, fanId);
  if (before.email && !owner) throw new DomainError('bad_request', 'Use the email this account already has.');
  const passwordHash = await hashPassword(ctx, password);
  return { events: [newEvent('fan_account_saved', { kind: 'fan', id: fanId }, { fanId, emailHash: hash, emailMasked, passwordHash })], result: publicWays({ ...before, email: emailMasked, passwordHash }) };
}

// ─── Staff ───────────────────────────────────────────────────────────────────

/** POST /api/auth/staff/code */
const staffCode: Command<EnterCodeRequest, StaffSignedIn> = async (state, ctx, _actor, entered) => {
  const proof = await prove(state, ctx, ['staff'], entered);
  if ('refused' in proof) return proof.refused;
  const account = await access.accountByEmail(state.access, ctx.secret, proof.challenge.emailHash);
  if (!account || account.status === 'suspended') throw new DomainError('unauthorized', 'This account is suspended.');
  const { events, result } = await signStaffIn(ctx, account);
  return { events: [proof.used, ...events], result };
};

async function signStaffIn(ctx: Ctx, account: Account): Promise<{ events: NewEvent[]; result: StaffSignedIn }> {
  const token = newToken(ctx);
  const signedIn = newEvent('staff_signed_in', { kind: 'account', id: account.id, accountId: account.id }, { accountId: account.id, sessionHash: await hashToken(token) });
  return { events: [signedIn], result: { account, token } };
}

/** POST /api/auth/staff/password */
const staffPassword: Command<PasswordSignInRequest, StaffSignedIn> = async (state, ctx, _actor, { email, password }) => {
  requireNoMail(ctx);
  const hash = await emailHash(ctx.secret, email);
  requireTriesLeft(state, ctx, hash);
  const account = await access.accountByEmail(state.access, ctx.secret, hash);
  const stored = account ? (state.signin.staffPasswords[account.id] ?? null) : null;
  if (!(await passwordFits(password, stored)) || !account || !stored) {
    return { events: [newEvent('password_refused', { kind: 'system' }, { emailHash: hash })], error: new DomainError('unauthorized', 'The email or the password is not right.') };
  }
  if (account.status === 'suspended') throw new DomainError('unauthorized', 'This account is suspended.');
  return signStaffIn(ctx, account);
};

/** POST /api/auth/staff/register: an invitation the team code gives, accepted in the same step. */
const staffRegister: Command<StaffRegisterRequest, StaffSignedIn> = async (state, ctx, _actor, { teamCode, password, ...asked }) => {
  requireNoMail(ctx);
  if (!ctx.teamCode) throw new DomainError('not_connected', 'Accounts here open with an invitation.');
  if (!same(await hashToken(teamCode), await hashToken(ctx.teamCode))) throw new DomainError('forbidden', 'This is not the team code.');
  const { events, result } = await access.openAccount(state, ctx, asked);
  return { events: [...events, newEvent('staff_password_set', { kind: 'system' }, { accountId: result.account.id, passwordHash: await hashPassword(ctx, password) })], result };
};

/** POST /api/auth/sign-out: whoever holds the token ends it. */
const signOut: Command<SignOutRequest, null> = async (_state, _ctx, _actor, { token }) => ({
  events: [newEvent('signed_out', { kind: 'system' }, { tokenHash: await hashToken(token) })],
  result: null,
});

/** GET /api/auth/options */
const options: Query<void, SignInOptions> = (_state, ctx) => ({ mail: ctx.canMail, social: ctx.social?.providers ?? [], teamCode: !ctx.canMail && Boolean(ctx.teamCode) });

export const queries = { options, mine } satisfies Record<string, Query<any, any>>;
export const commands = { sendCode, register, registerOpen, fanCode, fanPassword, fanSocial, save, saveOpen, staffCode, staffPassword, staffRegister, signOut } satisfies Record<string, Command<any, any>>;
