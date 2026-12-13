// Accounts, roles and permissions (F19, F20): who is signed in, what their role allows, the festivals
// on the platform, and the audit log. The kernel calls `enter` before every query and command, so one
// place decides for both hosts; a screen that hides a button protects nothing by itself.
import type {
  Account,
  AccessMe,
  AcceptInvitationResponse,
  Actor,
  AuditRow,
  CreateFestivalRequest,
  DemoPerson,
  Festival,
  FestivalAdmin,
  FestivalModule,
  Grant,
  Invitation,
  InvitationPreview,
  InviteRequest,
  InviteResponse,
  Membership,
  PatchAccountRequest,
  PatchFestivalRequest,
  PatchSettingsRequest,
  Permission,
  PermissionAction,
  PermissionModule,
  PlatformOverview,
  PlatformSettings,
  PublicSettings,
  RoleId,
  RoleView,
  SetPermissionRequest,
  SetUpAccountRequest,
  StartSupportRequest,
  StoredEvent,
  SupportVisit,
} from '@sidequest/contracts';
import { BASE, CALL_MODULE, CALLS, fixedByRule, LEVEL, MODULE_ACTIONS, MODULES, ROLES } from './access-rules';
import { auditEntry, TEAM_CODE } from './audit';
import * as checkin from './checkin';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type NewEvent, type Query, type ReduceCtx } from './kernel';
import * as fan from './fan';
import * as fraud from './fraud';
import * as notify from './notify';
import * as partners from './partners';
import { FESTIVALS, LIVE_FESTIVAL, PEOPLE, PEOPLE_EMAILS, SETTINGS } from './platform-seed';
import { emailHash, hashPassword, hashToken, maskEmail, newToken } from './secrets';
import type { State } from './state';

type StoredInvitation = { invitation: Invitation; tokenHash: string; emailHash?: string | undefined };
/** A staff session ends by itself after this long (spec §10.5). */
const SESSION_HOURS = 12;
type AuditLine = Omit<AuditRow, 'who' | 'role'> & { actor: Actor };

export interface AccessState {
  accounts: Account[];
  invitations: StoredInvitation[];
  /** SHA-256 of each session's token → whose it is and until when. */
  sessions: Record<string, { accountId: string; untilMs: number }>;
  /** The keyed hash of an accepted invitation's address → account id. */
  idByEmail: Record<string, string>;
  /** What the super admin changed in the matrix, `role:module.action` → allowed. */
  changed: Record<string, boolean>;
  festivals: FestivalAdmin[];
  settings: PlatformSettings;
  /** Open support visits, by the visitor's account id. */
  support: Record<string, { accountId: string; reason: string; until: string }>;
  audit: AuditLine[];
  /** The latest audited value per thing, so a line can say what it was before. */
  latest: Record<string, string>;
}

export const initial: AccessState = {
  accounts: PEOPLE,
  invitations: [],
  sessions: {},
  idByEmail: {},
  changed: {},
  festivals: FESTIVALS,
  settings: SETTINGS,
  support: {},
  audit: [],
  latest: {},
};

const replace = <T extends { id: string }>(list: T[], id: string, change: (item: T) => T) => list.map((x) => (x.id === id ? change(x) : x));
const setInvitation = (list: StoredInvitation[], id: string, status: Invitation['status']) =>
  list.map((x) => (x.invitation.id === id ? { ...x, invitation: { ...x.invitation, status } } : x));

const sessionOf = (accountId: string, event: StoredEvent) => ({ accountId, untilMs: Date.parse(event.at) + SESSION_HOURS * 60 * 60_000 });

function reduceOwn(state: AccessState, event: StoredEvent): AccessState {
  const invited = payloadOf(event, 'account_invited');
  if (invited) return { ...state, invitations: [...state.invitations, invited] };
  const revoked = payloadOf(event, 'invitation_revoked');
  if (revoked) return { ...state, invitations: setInvitation(state.invitations, revoked.invitationId, 'revoked') };
  const accepted = payloadOf(event, 'invitation_accepted');
  if (accepted) {
    const { invitation, emailHash: hash } = state.invitations.find((x) => x.invitation.id === accepted.invitationId)!;
    const { name, emailMasked, membership } = invitation;
    const account: Account = { id: accepted.accountId, name: accepted.name ?? name, emailMasked, membership, status: 'active', lastActionAt: null };
    return {
      ...state,
      accounts: [...state.accounts, account],
      invitations: setInvitation(state.invitations, accepted.invitationId, 'accepted'),
      sessions: { ...state.sessions, [accepted.sessionHash]: sessionOf(account.id, event) },
      idByEmail: hash ? { ...state.idByEmail, [hash]: account.id } : state.idByEmail,
    };
  }
  const signedIn = payloadOf(event, 'staff_signed_in');
  if (signedIn) return { ...state, sessions: { ...state.sessions, [signedIn.sessionHash]: sessionOf(signedIn.accountId, event) } };
  const ended = payloadOf(event, 'signed_out');
  if (ended) {
    const { [ended.tokenHash]: _gone, ...sessions } = state.sessions;
    return { ...state, sessions };
  }
  const account = payloadOf(event, 'account_updated');
  if (account) {
    const { accountId, status, role } = account;
    return {
      ...state,
      accounts: replace(state.accounts, accountId, (a) => ({ ...a, status: status ?? a.status, membership: role ? { ...a.membership, role } : a.membership })),
    };
  }
  const cell = payloadOf(event, 'permission_set');
  if (cell) return { ...state, changed: { ...state.changed, [`${cell.role}:${cell.module}.${cell.action}`]: cell.allowed } };
  const added = payloadOf(event, 'festival_added');
  if (added) return { ...state, festivals: [...state.festivals, added.festival] };
  const festival = payloadOf(event, 'festival_updated');
  if (festival) {
    const { status, modules, limits } = festival.patch;
    return {
      ...state,
      festivals: replace(state.festivals, festival.festivalId, (f) => ({
        ...f,
        status: status ?? f.status,
        modules: { ...f.modules, ...modules },
        limits: { ...f.limits, ...limits },
      })),
    };
  }
  const settings = payloadOf(event, 'settings_updated');
  if (settings) return { ...state, settings: { ...state.settings, ...settings.patch } };
  const visit = payloadOf(event, 'support_started');
  if (visit && event.actor.accountId) return { ...state, support: { ...state.support, [event.actor.accountId]: visit } };
  if (event.type === 'support_ended' && event.actor.accountId) {
    const { [event.actor.accountId]: _ended, ...support } = state.support;
    return { ...state, support };
  }
  return state;
}

export function reduce(state: AccessState, event: StoredEvent, ctx: ReduceCtx): AccessState {
  const entry = auditEntry(event, state, ctx.content);
  const next = reduceOwn(state, event);
  if (!entry) return next;
  const { key, module, text, after = null, start = null } = entry;
  const before = key ? (state.latest[key] ?? start) : null;
  const { accountId } = event.actor;
  return {
    ...next,
    accounts: accountId ? replace(next.accounts, accountId, (a) => ({ ...a, lastActionAt: event.at })) : next.accounts,
    audit: [...next.audit, { seq: event.seq, at: event.at, actor: event.actor, module, text, before, after }],
    latest: key && after !== null ? { ...next.latest, [key]: after } : next.latest,
  };
}

// ─── What a role allows ──────────────────────────────────────────────────────

function allowed(access: AccessState, role: RoleId, module: PermissionModule, action: PermissionAction): boolean {
  if (!MODULE_ACTIONS[module].includes(action)) return false;
  return fixedByRule(role, module, action) ?? access.changed[`${role}:${module}.${action}`] ?? BASE[role][module]?.includes(action) ?? false;
}

const permissionsOf = (access: AccessState, role: RoleId): Permission[] =>
  MODULES.flatMap((module) => MODULE_ACTIONS[module].filter((a) => allowed(access, role, module, a)).map((a): Permission => `${module}.${a}`));

/**
 * The membership a caller acts with. A key without an account (the demo's fallback, spec §5) acts as
 * the festival's owner, or as the owner of the brand or artist it names.
 */
export function membershipOf(access: AccessState, actor: Actor): Membership | null {
  if (actor.accountId) return access.accounts.find((a) => a.id === actor.accountId)?.membership ?? null;
  if (actor.kind === 'organizer') return { role: 'festival_owner', festivalId: LIVE_FESTIVAL, scopeIds: [] };
  if ((actor.kind === 'brand' || actor.kind === 'artist') && actor.id) {
    return { role: actor.kind === 'brand' ? 'brand_owner' : 'artist', festivalId: LIVE_FESTIVAL, scopeIds: [actor.id] };
  }
  return null;
}

/** For calls marked `own:*`: the slice asks for the permission that fits whose account or brand it is. */
export function can(access: AccessState, actor: Actor, permission: Permission): boolean {
  const membership = membershipOf(access, actor);
  const [module, action] = permission.split('.') as [PermissionModule, PermissionAction];
  return membership !== null && allowed(access, membership.role, module, action);
}

const KIND = { platform: 'organizer', festival: 'organizer', station: 'staff', brand: 'brand', artist: 'artist' } as const;

/** The kind a membership acts as in the slices. An artist's manager acts for the artist the call names, if it is theirs. */
function actingAs(account: Account, input: unknown): Actor {
  const kind = KIND[LEVEL[account.membership.role]];
  if (kind === 'organizer') return { kind, accountId: account.id };
  const { scopeIds } = account.membership;
  const named = (input as { artistId?: unknown } | undefined)?.artistId;
  const id = kind === 'artist' && typeof named === 'string' && scopeIds.includes(named) ? named : scopeIds[0];
  return { kind, accountId: account.id, ...(id ? { id } : {}) };
}

function visitOf(access: AccessState, accountId: string, nowMs: number): { account: Account; reason: string; until: string } | null {
  const visit = access.support[accountId];
  if (!visit || Date.parse(visit.until) <= nowMs) return null;
  const account = access.accounts.find((a) => a.id === visit.accountId);
  return account ? { account, reason: visit.reason, until: visit.until } : null;
}

/** Calls a visitor still makes as themselves during a support visit. */
const AS_SELF = new Set(['access.me', 'access.startSupport', 'access.endSupport']);

/**
 * Checks one call before it runs, and returns who it runs as. Throws `unauthorized` for an unknown or
 * suspended account and `forbidden` when the role, the festival or a module that is off refuses it.
 */
export function enter(access: AccessState, nowMs: number, actor: Actor, call: string, input: unknown): Actor {
  const module = CALL_MODULE[call];
  if (module && !modulesOf(access)[module] && (input as { active?: boolean } | undefined)?.active !== false) {
    throw new DomainError('forbidden', 'The festival turned this off for now.');
  }
  if (actor.kind !== 'account') return actor;

  const self = access.accounts.find((a) => a.id === actor.id);
  if (!self) throw new DomainError('unauthorized', 'Sign in first.');
  if (self.status === 'suspended') throw new DomainError('unauthorized', 'This account is suspended.');
  const visit = AS_SELF.has(call) ? null : visitOf(access, self.id, nowMs);
  const account = visit?.account ?? self;

  const need = CALLS[call];
  if (!need) throw new DomainError('forbidden', 'A staff account cannot do this.');
  if (visit && need !== 'open' && !need.endsWith(':view') && !need.endsWith('.view')) {
    throw new DomainError('forbidden', 'A support visit only looks: end it to change something.');
  }
  if (need !== 'open' && !need.startsWith('own:')) {
    const [m, a] = need.split('.') as [PermissionModule, PermissionAction];
    if (!allowed(access, account.membership.role, m, a)) throw new DomainError('forbidden', 'Your role does not allow this.');
    // Everything outside the platform's own modules is this festival's data.
    const { festivalId } = account.membership;
    if (festivalId !== null && festivalId !== LIVE_FESTIVAL && m !== 'festivals') throw new DomainError('forbidden', 'This belongs to another festival.');
  }
  // A station account opens its own screen, not the one next door.
  const { stationId } = (input ?? {}) as { stationId?: unknown };
  if (LEVEL[account.membership.role] === 'station' && typeof stationId === 'string' && !account.membership.scopeIds.includes(stationId)) {
    throw new DomainError('forbidden', 'This screen belongs to another stand.');
  }
  return actingAs(account, input);
}

// ─── Selectors ───────────────────────────────────────────────────────────────

const festivalOf = (access: AccessState, id: string) => access.festivals.find((f) => f.id === id);
export const modulesOf = (access: AccessState): Record<FestivalModule, boolean> => festivalOf(access, LIVE_FESTIVAL)!.modules;
export const limitsOf = (access: AccessState) => festivalOf(access, LIVE_FESTIVAL)!.limits;

/** The festival's quests with what its modules turn off put on pause; the kernel merges it into every reader's content. */
export function applyModules(access: AccessState, quests: Festival['quests']): Festival['quests'] {
  const on = modulesOf(access);
  if (on.city_quests && on.crowd_quests && on.ugc && on.photo_ai) return quests;
  return quests.map((q) => {
    const off =
      (!on.city_quests && q.location.kind === 'city') ||
      (!on.crowd_quests && q.whenCrowded === true) ||
      (!on.ugc && q.verification === 'ugc_review') ||
      (!on.photo_ai && q.verification === 'photo_ai');
    return off ? { ...q, paused: true } : q;
  });
}

/** Who did it, for the audit log and the messages. */
export function nameOf(access: AccessState, content: Festival, actor: Actor): string {
  if (actor.accountId) return access.accounts.find((a) => a.id === actor.accountId)?.name ?? actor.accountId;
  if (actor.kind === 'system') return 'SIDEQUEST';
  if (actor.kind === 'organizer') return 'Festival key';
  const named = [...content.brands, ...content.artists, ...content.stations].find((x) => x.id === actor.id)?.name;
  return `${named ?? actor.kind} key`;
}

const invitationNow = (invitation: Invitation, nowMs: number): Invitation =>
  invitation.status === 'open' && Date.parse(invitation.expiresAt) <= nowMs ? { ...invitation, status: 'expired' } : invitation;

/** The account an address belongs to. The demo's invented people have theirs in the seed. */
export async function accountByEmail(access: AccessState, secret: string, hash: string): Promise<Account | null> {
  let id = access.idByEmail[hash];
  for (const [seeded, email] of Object.entries(PEOPLE_EMAILS)) if (!id && (await emailHash(secret, email)) === hash) id = seeded;
  return access.accounts.find((a) => a.id === id) ?? null;
}

// ─── Whose accounts a person manages ─────────────────────────────────────────

/**
 * Where the caller may manage accounts: everywhere, in their festival, or in their brand.
 * The platform uses `accounts`, a festival `team`, a brand `brand_team`.
 */
function reach(state: State, actor: Actor, action: 'view' | 'create' | 'edit'): (m: Membership) => boolean {
  const mine = membershipOf(state.access, actor);
  if (!mine) throw new DomainError('unauthorized', 'Sign in first.');
  const level = LEVEL[mine.role];
  if (level === 'platform' && can(state.access, actor, `accounts.${action}`)) return () => true;
  if (level === 'festival' && can(state.access, actor, `team.${action}`)) {
    return (m) => m.festivalId === mine.festivalId && LEVEL[m.role] !== 'platform';
  }
  if (level === 'brand' && can(state.access, actor, `brand_team.${action}`)) {
    return (m) => m.festivalId === mine.festivalId && LEVEL[m.role] === 'brand' && m.scopeIds.every((id) => mine.scopeIds.includes(id));
  }
  throw new DomainError('forbidden', 'Your role does not manage people.');
}

/** Only a super admin makes another one, and nobody hands out a level they are not on or above. */
function requireGrantable(state: State, actor: Actor, role: RoleId): void {
  if (role === 'super_admin' && membershipOf(state.access, actor)?.role !== 'super_admin') {
    throw new DomainError('forbidden', 'Only a super admin can give this role.');
  }
}

function checkedMembership(content: Festival, access: AccessState, input: InviteRequest): Membership {
  const level = LEVEL[input.role];
  if (level === 'platform') return { role: input.role, festivalId: null, scopeIds: [] };
  const festivalId = input.festivalId ?? LIVE_FESTIVAL;
  if (!festivalOf(access, festivalId)) throw new DomainError('bad_request', `No festival ${festivalId}`);
  if (level === 'festival') return { role: input.role, festivalId, scopeIds: [] };
  const scopeIds = input.scopeIds ?? [];
  const known: { id: string }[] = { brand: content.brands, artist: content.artists, station: content.stations }[level];
  if (scopeIds.length === 0 || scopeIds.some((id) => !known.some((x) => x.id === id))) {
    throw new DomainError('bad_request', `Choose which ${level} this person works for.`);
  }
  if (input.role !== 'artist_manager' && scopeIds.length > 1) throw new DomainError('bad_request', `This role covers one ${level}.`);
  return { role: input.role, festivalId, scopeIds };
}

// ─── Queries ─────────────────────────────────────────────────────────────────

/** The account behind a session token, or null. Hosts call it with the system actor. */
const accountIdForToken: Query<{ token: string }, string | null> = async (state, ctx, _actor, { token }) => {
  const session = state.access.sessions[await hashToken(token)];
  return session && session.untilMs > ctx.nowMs ? session.accountId : null;
};

/** GET /api/auth/me */
const me: Query<void, AccessMe> = (state, ctx, actor) => {
  const self = state.access.accounts.find((a) => a.id === actor.accountId);
  if (!self) throw new DomainError('unauthorized', 'Sign in first.');
  const visit = visitOf(state.access, self.id, ctx.nowMs);
  const seen = visit?.account ?? self;
  // Only one festival runs here: another one's people reach its settings and nothing of this one.
  const { role, festivalId } = seen.membership;
  const elsewhere = festivalId !== null && festivalId !== LIVE_FESTIVAL;
  const permissions = permissionsOf(state.access, role).filter((p) => (!visit || p.endsWith('.view')) && (!elsewhere || p.startsWith('festivals.')));
  const support: SupportVisit | null = visit
    ? { accountId: visit.account.id, name: visit.account.name, role: visit.account.membership.role, reason: visit.reason, until: visit.until }
    : null;
  return { account: visit ? { ...visit.account } : self, level: LEVEL[seen.membership.role], permissions, support };
};

/** GET /api/team: the people the caller manages, and the invitations that wait for an answer. */
const team: Query<void, { accounts: Account[]; invitations: Invitation[] }> = (state, ctx, actor) => {
  const inReach = reach(state, actor, 'view');
  return {
    accounts: state.access.accounts.filter((a) => inReach(a.membership)),
    invitations: state.access.invitations.map((x) => invitationNow(x.invitation, ctx.nowMs)).filter((i) => inReach(i.membership) && i.status !== 'accepted').toReversed(),
  };
};

/** GET /api/platform/roles: the matrix, with the cells a rule fixes marked. */
const roles: Query<void, RoleView[]> = (state) =>
  ROLES.map((role) => ({
    role,
    level: LEVEL[role],
    accounts: state.access.accounts.filter((a) => a.membership.role === role).length,
    grants: MODULES.flatMap((module) =>
      MODULE_ACTIONS[module].map(
        (action): Grant => ({ module, action, allowed: allowed(state.access, role, module, action), locked: fixedByRule(role, module, action) !== undefined }),
      ),
    ),
  }));

/** GET /api/platform/festivals: all of them for the platform, one's own for a festival. */
const festivals: Query<void, FestivalAdmin[]> = (state, _ctx, actor) => {
  const mine = membershipOf(state.access, actor)?.festivalId ?? null;
  return state.access.festivals.filter((f) => mine === null || f.id === mine);
};

const settings: Query<void, PlatformSettings> = (state) => state.access.settings;

/** GET /api/settings (public): what the fan's phone needs. */
const publicSettings: Query<void, PublicSettings> = (state) => ({ photoSureFrom: state.access.settings.photoSureFrom, modules: modulesOf(state.access) });

/** GET /api/platform/overview */
const overview: Query<void, PlatformOverview> = (state, ctx) => {
  const { access } = state;
  const real = access.festivals.filter((f) => !f.sample);
  const waiting = partners.waiting(state);
  const todo = [
    { kind: 'festival_request' as const, count: access.festivals.filter((f) => f.status === 'request').length },
    { kind: 'brand_quest' as const, count: waiting.quests },
    { kind: 'boost' as const, count: waiting.boosts },
    { kind: 'brand_page' as const, count: waiting.pages },
    { kind: 'broadcast' as const, count: notify.waiting(state) },
    { kind: 'moment' as const, count: state.ugc.submissions.filter((s) => s.status === 'pending').length },
    { kind: 'fraud' as const, count: fraud.openFlags(state) },
  ];
  return {
    festivals: {
      live: real.filter((f) => f.status === 'live').length,
      preparing: real.filter((f) => f.status === 'preparing').length,
      requests: access.festivals.filter((f) => f.status === 'request').length,
      sample: access.festivals.length - real.length,
    },
    accounts: {
      active: access.accounts.filter((a) => a.status === 'active').length,
      suspended: access.accounts.filter((a) => a.status === 'suspended').length,
      openInvitations: access.invitations.filter((x) => invitationNow(x.invitation, ctx.nowMs).status === 'open').length,
    },
    fans: { total: fan.ids(state).length, simulated: state.journey.simulated.length },
    checkins: state.checkin.completions.filter((c) => c.stationId !== null).length,
    todo: todo.filter((t) => t.count > 0),
  };
};

/** The modules whose audit lines stay with the platform. */
const PLATFORM_LINES: PermissionModule[] = ['accounts', 'roles', 'defaults', 'support'];
const MAX_AUDIT = 200;
/** GET /api/audit: newest first; a festival sees its own lines. */
const audit: Query<void, AuditRow[]> = (state, ctx, actor) => {
  const platform = membershipOf(state.access, actor)?.festivalId === null;
  return state.access.audit
    .filter((line) => platform || !PLATFORM_LINES.includes(line.module))
    .slice(-MAX_AUDIT)
    .toReversed()
    .map(({ actor: by, ...line }) => ({ ...line, who: nameOf(state.access, ctx.content, by), role: membershipOf(state.access, by)?.role ?? null }));
};

async function openInvitation(state: State, ctx: Ctx, token: string): Promise<Invitation> {
  const hash = await hashToken(token);
  const found = state.access.invitations.find((x) => x.tokenHash === hash);
  if (!found) throw new DomainError('not_found', 'This invitation link is not valid.');
  return invitationNow(found.invitation, ctx.nowMs);
}

/** GET /api/auth/invitations/{token} (public) */
const invitation: Query<{ token: string }, InvitationPreview> = async (state, ctx, _actor, { token }) => {
  const found = await openInvitation(state, ctx, token);
  const { festivalId, scopeIds } = found.membership;
  const named = [...ctx.content.brands, ...ctx.content.artists, ...ctx.content.stations];
  return {
    invitation: found,
    festivalName: festivalId ? (festivalOf(state.access, festivalId)?.name ?? null) : null,
    scopeName: scopeIds.length > 0 ? scopeIds.map((id) => named.find((x) => x.id === id)?.name ?? id).join(', ') : null,
  };
};

/** The accounts the demo's sign-in page offers. Only the mock host serves it: the API has no such route. */
const demoAccounts: Query<void, DemoPerson[]> = (state) =>
  state.access.accounts.flatMap((a) => (PEOPLE_EMAILS[a.id] ? [{ ...a, email: PEOPLE_EMAILS[a.id]! }] : []));

export const queries = { accountIdForToken, me, team, accounts: team, roles, festivals, settings, publicSettings, overview, audit, invitation, demoAccounts } satisfies Record<string, Query<any, any>>;

// ─── Commands ────────────────────────────────────────────────────────────────

const HOUR = 60 * 60_000;
const iso = (ms: number) => new Date(ms).toISOString();

/** POST /api/team/invitations: the link goes to the person's email, and comes back once to copy; only its hash is recorded. */
const invite: Command<InviteRequest, InviteResponse> = async (state, ctx, actor, input) => {
  const membership = checkedMembership(ctx.content, state.access, input);
  if (!reach(state, actor, 'create')(membership)) throw new DomainError('forbidden', 'You cannot invite someone there.');
  requireGrantable(state, actor, input.role);
  const hash = await emailHash(ctx.secret, input.email);
  if (await accountByEmail(state.access, ctx.secret, hash)) throw new DomainError('already_done', 'This email already has an account.');
  const token = newToken(ctx);
  const created: Invitation = {
    id: `inv-${ctx.newId()}`,
    name: input.name,
    emailMasked: maskEmail(input.email),
    membership,
    status: 'open',
    expiresAt: iso(ctx.nowMs + state.access.settings.invitationDays * 24 * HOUR),
    invitedBy: nameOf(state.access, ctx.content, actor),
  };
  return {
    events: [newEvent('account_invited', actor, { invitation: created, tokenHash: await hashToken(token), emailHash: hash })],
    result: { invitation: created, token, mailed: ctx.canMail },
    mail: [
      {
        to: input.email,
        subject: `${created.invitedBy} invited you to SIDEQUEST`,
        text: `Hi, ${input.name}. Open the link to set up your account. It works once, for ${state.access.settings.invitationDays} days. After that you sign in with a code we send to this address.`,
        link: `/invite/${token}`,
      },
    ],
  };
};

/** POST /api/team/invitations/{id}/revoke */
const revokeInvitation: Command<{ invitationId: string }, null> = (state, ctx, actor, { invitationId }) => {
  const found = state.access.invitations.find((x) => x.invitation.id === invitationId)?.invitation;
  if (!found || !reach(state, actor, 'create')(found.membership)) throw new DomainError('not_found', 'No such invitation.');
  if (invitationNow(found, ctx.nowMs).status !== 'open') throw new DomainError('already_done', 'This invitation is already closed.');
  return { events: [newEvent('invitation_revoked', actor, { invitationId })], result: null };
};

/** POST /api/auth/accept (public): the link works once, makes the account and signs it in on this device. */
const accept: Command<SetUpAccountRequest, AcceptInvitationResponse> = async (state, ctx, _actor, input) => {
  const found = await openInvitation(state, ctx, input.token);
  if (found.status !== 'open') throw new DomainError('already_done', `This invitation is ${found.status}.`);
  const hash = state.access.invitations.find((x) => x.invitation.id === found.id)?.emailHash;
  if (hash && (await accountByEmail(state.access, ctx.secret, hash))) throw new DomainError('already_done', 'This email already has an account. Sign in with a code.');
  const token = newToken(ctx);
  const accountId = `a-${ctx.newId()}`;
  const event = newEvent('invitation_accepted', { kind: 'account', id: accountId, accountId }, { invitationId: found.id, accountId, sessionHash: await hashToken(token), ...(input.name ? { name: input.name } : {}) });
  const account: Account = { id: accountId, name: input.name ?? found.name, emailMasked: found.emailMasked, membership: found.membership, status: 'active', lastActionAt: null };
  if (!ctx.canMail && !input.password) throw new DomainError('bad_request', 'Choose a password: this server cannot send codes.');
  const password = input.password && !ctx.canMail ? [newEvent('staff_password_set', { kind: 'system' }, { accountId, passwordHash: await hashPassword(ctx, input.password) })] : [];
  return { events: [event, ...password], result: { account, token } };
};

/** An account made in one step, for somebody who proved they belong here (signin: the team code). The log keeps it as an invitation and its acceptance. */
export async function openAccount(state: State, ctx: Ctx, input: InviteRequest): Promise<{ events: NewEvent[]; result: AcceptInvitationResponse }> {
  const membership = checkedMembership(ctx.content, state.access, input);
  const hash = await emailHash(ctx.secret, input.email);
  if (await accountByEmail(state.access, ctx.secret, hash)) throw new DomainError('already_done', 'This email already has an account. Sign in with it.');
  const token = newToken(ctx);
  const accountId = `a-${ctx.newId()}`;
  const emailMasked = maskEmail(input.email);
  const opened: Invitation = { id: `inv-${ctx.newId()}`, name: input.name, emailMasked, membership, status: 'open', expiresAt: iso(ctx.nowMs + HOUR), invitedBy: TEAM_CODE };
  return {
    events: [
      newEvent('account_invited', { kind: 'system' }, { invitation: opened, tokenHash: await hashToken(newToken(ctx)), emailHash: hash }),
      newEvent('invitation_accepted', { kind: 'account', id: accountId, accountId }, { invitationId: opened.id, accountId, sessionHash: await hashToken(token) }),
    ],
    result: { account: { id: accountId, name: input.name, emailMasked, membership, status: 'active', lastActionAt: null }, token },
  };
}

/** PATCH /api/team/accounts/{id}: suspend, restore, or change the role within the same level. */
const patchAccount: Command<PatchAccountRequest & { accountId: string }, Account> = (state, _ctx, actor, { accountId, status, role }) => {
  const account = state.access.accounts.find((a) => a.id === accountId);
  if (!account || !reach(state, actor, 'edit')(account.membership)) throw new DomainError('not_found', 'No such account here.');
  if (accountId === actor.accountId) throw new DomainError('bad_request', 'You cannot change your own access.');
  if (account.membership.role === 'super_admin') requireGrantable(state, actor, 'super_admin');
  if (role) {
    requireGrantable(state, actor, role);
    if (LEVEL[role] !== LEVEL[account.membership.role]) throw new DomainError('bad_request', 'For another kind of role, send a new invitation.');
  }
  const changes = { ...(status && status !== account.status ? { status } : {}), ...(role && role !== account.membership.role ? { role } : {}) };
  const result: Account = { ...account, status: status ?? account.status, membership: { ...account.membership, role: role ?? account.membership.role } };
  return { events: Object.keys(changes).length > 0 ? [newEvent('account_updated', actor, { accountId, ...changes })] : [], result };
};

/** PATCH /api/platform/roles/{role} */
const setPermission: Command<SetPermissionRequest & { role: RoleId }, null> = (state, _ctx, actor, { role, module, action, allowed: next }) => {
  if (!LEVEL[role] || !MODULE_ACTIONS[module].includes(action)) throw new DomainError('bad_request', 'No such permission.');
  if (fixedByRule(role, module, action) !== undefined) throw new DomainError('forbidden', 'A rule of the product fixes this permission.');
  if (allowed(state.access, role, module, action) === next) return { events: [], result: null };
  return { events: [newEvent('permission_set', actor, { role, module, action, allowed: next })], result: null };
};

/** POST /api/platform/festivals */
const createFestival: Command<CreateFestivalRequest, FestivalAdmin> = (state, _ctx, actor, input) => {
  const id = input.name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!id) throw new DomainError('bad_request', 'The name needs letters or digits.');
  if (festivalOf(state.access, id)) throw new DomainError('already_done', `${input.name} is already on the platform.`);
  const model = festivalOf(state.access, LIVE_FESTIVAL)!;
  const festival: FestivalAdmin = {
    id,
    name: input.name,
    city: input.city,
    status: 'preparing',
    days: [input.startsOn],
    modules: Object.fromEntries(Object.keys(model.modules).map((m) => [m, true])) as FestivalAdmin['modules'],
    limits: { ...model.limits, attendees: input.attendees },
    sample: false,
  };
  return { events: [newEvent('festival_added', actor, { festival })], result: festival };
};

/** PATCH /api/platform/festivals/{id}: a festival turns its own modules on and off; its status and limits are the platform's. */
const patchFestival: Command<PatchFestivalRequest & { festivalId: string }, FestivalAdmin> = (state, _ctx, actor, { festivalId, ...patch }) => {
  const festival = festivalOf(state.access, festivalId);
  const mine = membershipOf(state.access, actor)?.festivalId ?? null;
  if (!festival || (mine !== null && mine !== festivalId)) throw new DomainError('not_found', `No festival ${festivalId}`);
  if (mine !== null && (patch.status || patch.limits)) throw new DomainError('forbidden', 'The status and the limits are in the contract: the platform changes them.');
  const result = { ...festival, status: patch.status ?? festival.status, modules: { ...festival.modules, ...patch.modules }, limits: { ...festival.limits, ...patch.limits } };
  return { events: [newEvent('festival_updated', actor, { festivalId, patch })], result };
};

/** PATCH /api/platform/settings */
const patchSettings: Command<PatchSettingsRequest, PlatformSettings> = (state, _ctx, actor, patch) => ({
  events: Object.keys(patch).length > 0 ? [newEvent('settings_updated', actor, { patch })] : [],
  result: { ...state.access.settings, ...patch },
});

/** POST /api/platform/support: look at what another account sees, read only, with a reason that stays in the log. */
const startSupport: Command<StartSupportRequest, SupportVisit> = (state, ctx, actor, { accountId, reason }) => {
  if (!actor.accountId) throw new DomainError('unauthorized', 'Sign in with an account first.');
  const target = state.access.accounts.find((a) => a.id === accountId);
  if (!target) throw new DomainError('not_found', 'No such account.');
  if (LEVEL[target.membership.role] === 'platform') throw new DomainError('forbidden', 'Platform accounts cannot be visited.');
  const until = iso(ctx.nowMs + state.access.settings.supportMinutes * 60_000);
  return {
    events: [newEvent('support_started', actor, { accountId, reason, until })],
    result: { accountId, name: target.name, role: target.membership.role, reason, until },
  };
};

const endSupport: Command<void, null> = (state, _ctx, actor) => ({
  events: actor.accountId && state.access.support[actor.accountId] ? [newEvent('support_ended', actor, {})] : [],
  result: null,
});

export const commands = { invite, revokeInvitation, accept, patchAccount, setPermission, createFestival, patchFestival, patchSettings, startSupport, endSupport } satisfies Record<string, Command<any, any>>;
