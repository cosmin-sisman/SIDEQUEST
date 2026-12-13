import { z } from 'zod';
import { Id, IsoDateTime } from './content';

// Who may do what (spec §10.4, §10.5): accounts, roles, permissions, invitations, the festivals on
// the platform and the audit log. The server checks every call; the screens only hide what is refused.

/** §10.5: twelve roles on three levels. A role says what; `scopeIds` says on which brand, artist or station. */
export const RoleId = z.enum([
  'super_admin',
  'platform_support',
  'finance',
  'festival_owner',
  'festival_editor',
  'moderator',
  'station_staff',
  'analyst',
  'brand_owner',
  'brand_editor',
  'artist',
  'artist_manager',
]);
export type RoleId = z.infer<typeof RoleId>;
export const RoleLevel = z.enum(['platform', 'festival', 'station', 'brand', 'artist']);
export type RoleLevel = z.infer<typeof RoleLevel>;

export const PermissionModule = z.enum([
  'festivals',
  'accounts',
  'roles',
  'defaults',
  'support',
  'program',
  'crowd',
  'quests',
  'stations',
  'notifications',
  'moderation',
  'fraud',
  'partners',
  'team',
  'stats',
  'audit',
  'brand_stats',
  'brand_quests',
  'brand_boosts',
  'brand_page',
  'brand_messages',
  'brand_notifications',
  'brand_team',
  'artist_panel',
  'artist_notifications',
  'report_fans',
  'report_behaviour',
  'report_festival',
  'report_people',
]);
export type PermissionModule = z.infer<typeof PermissionModule>;
export const PermissionAction = z.enum(['view', 'create', 'edit', 'approve', 'delete', 'export']);
export type PermissionAction = z.infer<typeof PermissionAction>;
export type Permission = `${PermissionModule}.${PermissionAction}`;

/** `scopeIds`: the brands, artists or stations it covers; empty on the platform and for a whole festival. */
export const Membership = z.object({ role: RoleId, festivalId: Id.nullable(), scopeIds: z.array(Id) });
export type Membership = z.infer<typeof Membership>;
export const AccountStatus = z.enum(['active', 'suspended']);
export type AccountStatus = z.infer<typeof AccountStatus>;

/** §13.12. The full email never leaves the person who typed it: only the masked form is stored. */
export const Account = z.object({
  id: Id,
  name: z.string().min(1),
  emailMasked: z.string(),
  status: AccountStatus,
  membership: Membership,
  /** Real time of the last thing this account changed; `null` before the first. */
  lastActionAt: IsoDateTime.nullable(),
});
export type Account = z.infer<typeof Account>;

export const Invitation = z.object({
  id: Id,
  name: z.string(),
  emailMasked: z.string(),
  membership: Membership,
  status: z.enum(['open', 'accepted', 'revoked', 'expired']),
  expiresAt: IsoDateTime,
  invitedBy: z.string(),
});
export type Invitation = z.infer<typeof Invitation>;

/** A support visit: a platform person sees what another account sees, read only, for a short time. */
export const SupportVisit = z.object({ accountId: Id, name: z.string(), role: RoleId, reason: z.string(), until: IsoDateTime });
export type SupportVisit = z.infer<typeof SupportVisit>;

/** GET /api/auth/me. `permissions` are those of the visited account during a support visit. */
export const AccessMe = z.object({
  account: Account,
  level: RoleLevel,
  permissions: z.array(z.string()),
  support: SupportVisit.nullable(),
});
export type AccessMe = z.infer<typeof AccessMe>;

export const InviteRequest = z.object({
  name: z.string().trim().min(2).max(40),
  email: z.email(),
  role: RoleId,
  festivalId: Id.nullable().optional(),
  scopeIds: z.array(Id).optional(),
});
export type InviteRequest = z.infer<typeof InviteRequest>;
/** The link's token is shown once; only its hash is kept. */
export const InviteResponse = z.object({ invitation: Invitation, token: z.string().min(32), mailed: z.boolean() });
export type InviteResponse = z.infer<typeof InviteResponse>;
/** GET /api/auth/invitations/{token}: what the invited person sees before accepting. */
export const InvitationPreview = z.object({ invitation: Invitation, festivalName: z.string().nullable(), scopeName: z.string().nullable() });
export type InvitationPreview = z.infer<typeof InvitationPreview>;
export const AcceptInvitationRequest = z.object({ token: z.string().min(32) });
export type AcceptInvitationRequest = z.infer<typeof AcceptInvitationRequest>;
/** POST /api/auth/accept: the name is the person's to correct. */
/** `password`: needed where the server cannot send codes. */
export const SetUpAccountRequest = AcceptInvitationRequest.extend({ name: z.string().trim().min(2).max(40).optional(), password: z.string().min(10, 'A password needs at least 10 characters.').max(200).optional() });
export type SetUpAccountRequest = z.infer<typeof SetUpAccountRequest>;
export const AcceptInvitationResponse = z.object({ account: Account, token: z.string().min(32) });
export type AcceptInvitationResponse = z.infer<typeof AcceptInvitationResponse>;

export const PatchAccountRequest = z.object({ status: AccountStatus.optional(), role: RoleId.optional() });
export type PatchAccountRequest = z.infer<typeof PatchAccountRequest>;

/** One cell of a role's matrix. `locked`: fixed by a rule of the product, nobody can change it. */
export const Grant = z.object({ module: PermissionModule, action: PermissionAction, allowed: z.boolean(), locked: z.boolean() });
export type Grant = z.infer<typeof Grant>;
export const RoleView = z.object({ role: RoleId, level: RoleLevel, accounts: z.number().int(), grants: z.array(Grant) });
export type RoleView = z.infer<typeof RoleView>;
export const SetPermissionRequest = z.object({ module: PermissionModule, action: PermissionAction, allowed: z.boolean() });
export type SetPermissionRequest = z.infer<typeof SetPermissionRequest>;

// ─── Festivals on the platform (§13.11) ─────────────────────────────────────

/** Parts of the product a festival can turn off. Each one changes the fan's phone at once. */
export const FestivalModule = z.enum(['city_quests', 'crowd_quests', 'ugc', 'photo_ai', 'copilot', 'people', 'moments', 'push']);
export type FestivalModule = z.infer<typeof FestivalModule>;
export const FestivalStatus = z.enum(['request', 'preparing', 'live', 'ended', 'archived']);
export type FestivalStatus = z.infer<typeof FestivalStatus>;
export const FestivalLimits = z.object({
  attendees: z.number().int().positive(),
  brands: z.number().int().nonnegative(),
  questsPerBrand: z.number().int().nonnegative(),
  boostsPerBrand: z.number().int().nonnegative(),
});
export type FestivalLimits = z.infer<typeof FestivalLimits>;
export const FestivalAdmin = z.object({
  id: Id,
  name: z.string().min(1),
  city: z.string().min(1),
  status: FestivalStatus,
  days: z.array(z.iso.date()),
  modules: z.record(FestivalModule, z.boolean()),
  limits: FestivalLimits,
  /** An example row: nobody uses this festival, it shows what the list looks like with more than one. */
  sample: z.boolean(),
});
export type FestivalAdmin = z.infer<typeof FestivalAdmin>;
export const CreateFestivalRequest = z.object({
  name: z.string().trim().min(2).max(40),
  city: z.string().trim().min(2).max(40),
  startsOn: z.iso.date(),
  attendees: z.number().int().positive().max(1_000_000),
});
export type CreateFestivalRequest = z.infer<typeof CreateFestivalRequest>;
export const PatchFestivalRequest = z.object({
  status: FestivalStatus.optional(),
  modules: z.partialRecord(FestivalModule, z.boolean()).optional(),
  limits: FestivalLimits.partial().optional(),
});
export type PatchFestivalRequest = z.infer<typeof PatchFestivalRequest>;

/** A07: the platform's defaults. Locked ones are rules of the product and only shown. */
export const PlatformSettings = z.object({
  /** How sure the photo AI must be to give the points without a person. */
  photoSureFrom: z.number().min(0.3).max(0.95),
  boostMultiplier: z.number().int().min(2).max(3),
  invitationDays: z.number().int().min(1).max(30),
  supportMinutes: z.number().int().min(5).max(60),
  /** Notifications a fan gets in one festival day, and the hours with none. Safety messages pass. */
  pushPerDay: z.number().int().min(1).max(10),
  quietFromHour: z.number().int().min(0).max(23),
  quietToHour: z.number().int().min(0).max(23),
});
export type PlatformSettings = z.infer<typeof PlatformSettings>;
export const PatchSettingsRequest = PlatformSettings.partial();
export type PatchSettingsRequest = z.infer<typeof PatchSettingsRequest>;
/** GET /api/settings: what the fan's phone needs to know. */
export const PublicSettings = z.object({ photoSureFrom: z.number(), modules: z.record(FestivalModule, z.boolean()) });
export type PublicSettings = z.infer<typeof PublicSettings>;

/** GET /api/platform/overview (A01). Counts come from the log; sample festivals are not counted. */
export const PlatformOverview = z.object({
  festivals: z.object({ live: z.number().int(), preparing: z.number().int(), requests: z.number().int(), sample: z.number().int() }),
  accounts: z.object({ active: z.number().int(), suspended: z.number().int(), openInvitations: z.number().int() }),
  fans: z.object({ total: z.number().int(), simulated: z.number().int() }),
  checkins: z.number().int(),
  /** What waits for a person, with where to go. */
  todo: z.array(z.object({ kind: z.enum(['festival_request', 'brand_quest', 'boost', 'brand_page', 'broadcast', 'moment', 'fraud']), count: z.number().int().positive() })),
});
export type PlatformOverview = z.infer<typeof PlatformOverview>;

/** One line of the audit log: who, what, when, and the value before and after. It cannot be edited. */
export const AuditRow = z.object({
  seq: z.number().int(),
  at: IsoDateTime,
  who: z.string(),
  role: RoleId.nullable(),
  module: PermissionModule,
  text: z.string(),
  before: z.string().nullable(),
  after: z.string().nullable(),
});
export type AuditRow = z.infer<typeof AuditRow>;

export const StartSupportRequest = z.object({ accountId: Id, reason: z.string().trim().min(5).max(200) });
export type StartSupportRequest = z.infer<typeof StartSupportRequest>;

// ─── Brands inside a festival (§10.4, Brand 01–11) ──────────────────────────

/** The parts of the brand's numbers the festival lets the brand see. */
export const BrandStatPart = z.enum(['funnel', 'hours', 'segments', 'rewards', 'boosts']);
export type BrandStatPart = z.infer<typeof BrandStatPart>;
export const BrandPolicy = z.object({
  questsMax: z.number().int().nonnegative(),
  boostsMax: z.number().int().nonnegative(),
  stats: z.array(BrandStatPart),
});
export type BrandPolicy = z.infer<typeof BrandPolicy>;
export const PatchBrandPolicyRequest = BrandPolicy.partial();
export type PatchBrandPolicyRequest = z.infer<typeof PatchBrandPolicyRequest>;

export const Decision = z.enum(['waiting', 'approved', 'rejected']);
export type Decision = z.infer<typeof Decision>;
export const DecideRequest = z.object({ approved: z.boolean(), reason: z.string().trim().max(200).optional() });
export type DecideRequest = z.infer<typeof DecideRequest>;

export const Boost = z.object({
  id: Id,
  brandId: Id,
  start: IsoDateTime,
  end: IsoDateTime,
  multiplier: z.number(),
  note: z.string(),
  status: Decision,
  reason: z.string().nullable(),
});
export type Boost = z.infer<typeof Boost>;
export const RequestBoostRequest = z.object({ start: IsoDateTime, hours: z.number().int().min(1).max(4), note: z.string().trim().max(140) });
export type RequestBoostRequest = z.infer<typeof RequestBoostRequest>;

/** What fans read about the brand on its quests, once the festival approved it. */
export const BrandPage = z.object({ headline: z.string().trim().min(3).max(60), story: z.string().trim().min(3).max(200) });
export type BrandPage = z.infer<typeof BrandPage>;
export const BrandPageState = z.object({ live: BrandPage.nullable(), draft: BrandPage.nullable(), status: Decision.nullable(), reason: z.string().nullable() });
export type BrandPageState = z.infer<typeof BrandPageState>;
/** GET /api/brand-pages: the approved ones, for the fan app. */
export const PublicBrandPages = z.array(BrandPage.extend({ brandId: Id }));
export type PublicBrandPages = z.infer<typeof PublicBrandPages>;

export const BrandMessage = z.object({ id: Id, from: z.enum(['brand', 'festival']), who: z.string(), text: z.string(), at: IsoDateTime });
export type BrandMessage = z.infer<typeof BrandMessage>;
export const SendMessageRequest = z.object({ text: z.string().trim().min(1).max(500) });
export type SendMessageRequest = z.infer<typeof SendMessageRequest>;

/** GET /api/brands/{id}/admin: everything around the numbers that the brand's people work with. */
export const BrandAdmin = z.object({
  brandId: Id,
  name: z.string(),
  policy: BrandPolicy,
  /** Live festival quests against the limit, and what waits for the festival. */
  quests: z.object({ live: z.number().int(), waiting: z.number().int() }),
  boosts: z.array(Boost),
  /** What a boost asked for now multiplies the points by (a platform setting). */
  boostMultiplier: z.number(),
  page: BrandPageState,
  messages: z.array(BrandMessage),
  /** The crowd at each of the brand's stands now. */
  stands: z.array(z.object({ stationId: Id, name: z.string(), zoneId: Id, rho: z.number() })),
  /** Approved moments the fans agreed to share with the brand. */
  moments: z.array(
    z.object({ submissionId: Id, mediaId: Id, kind: z.enum(['photo', 'clip']), questTitle: z.string(), nickname: z.string().nullable(), stationName: z.string().nullable(), at: IsoDateTime }),
  ),
});
export type BrandAdmin = z.infer<typeof BrandAdmin>;
/** GET /api/org/brands: every partner with its limits and what waits. */
export const PartnerRow = z.object({
  brandId: Id,
  name: z.string(),
  category: z.string(),
  policy: BrandPolicy,
  questsLive: z.number().int(),
  checkins: z.number().int(),
  people: z.number().int(),
  waiting: z.object({ quests: z.number().int(), boosts: z.number().int(), page: z.number().int(), unanswered: z.number().int() }),
});
export type PartnerRow = z.infer<typeof PartnerRow>;
