import { z } from 'zod';
import { Genre, Id, IsoDateTime, PhotoSeen, Quest, TimeWindow, UgcKind } from './content';
import { IdeaAnswer } from './ideas';
import { JourneyPhase, MoodWord } from './journey';
import { AccountStatus, Boost, BrandPage, BrandPolicy, FestivalAdmin, Invitation, PatchFestivalRequest, PatchSettingsRequest, PermissionAction, PermissionModule, RoleId } from './access';
import { BroadcastDraft, BroadcastSender, NotifyTopic } from './notify';
import { ReportName } from './reports';
import { CodePurpose, SocialProvider } from './signin';
import { CampaignProposal, FraudDecision, FraudFlag, ZoneSource } from './api';

// ─── The stored event (fixed shape) ────────────────────────────────────────

export const ActorKind = z.enum(['fan', 'staff', 'organizer', 'brand', 'artist', 'account', 'system']);
export type ActorKind = z.infer<typeof ActorKind>;

/**
 * A signed-in account arrives as `{ kind: 'account', id }`; the kernel checks its role and hands the
 * slices the kind it acts as, with `accountId` set, so the log knows which person did it.
 */
export const Actor = z.object({ kind: ActorKind, id: Id.optional(), accountId: Id.optional() });
export type Actor = z.infer<typeof Actor>;

/**
 * One row of the append-only log. `at` is real time; festival time is derived
 * from it through the latest `clock_set` before it.
 */
export const StoredEvent = z.object({
  seq: z.number().int().nonnegative(),
  at: IsoDateTime,
  type: z.string().min(1),
  actor: Actor,
  payload: z.record(z.string(), z.unknown()),
});
export type StoredEvent = z.infer<typeof StoredEvent>;

// ─── Domain events: one discriminated union on `type` ─────────────────────

const event = <T extends string, P extends z.ZodRawShape>(type: T, payload: P) =>
  z.object({ type: z.literal(type), payload: z.object(payload) });

/** POST /api/users (fixed payload). */
export const FanJoined = event('fan_joined', { fanId: Id, nickname: z.string().min(1), tokenHash: z.string().min(1) });
/** POST /api/users: the tastes from onboarding; separate because `fan_joined` is fixed. */
export const FanTastesSet = event('fan_tastes_set', {
  fanId: Id,
  genres: z.array(Genre),
  artistIds: z.array(Id),
  isAdult: z.boolean(),
});
/** PUT /api/me/schedule: the full list replaces the previous one. */
export const ScheduleSet = event('schedule_set', { fanId: Id, concertIds: z.array(Id) });
/** PUT /api/me/zone */
export const FanZoneSet = event('fan_zone_set', { fanId: Id, zoneId: Id, source: ZoneSource });

/** POST /api/org/clock (fixed payload). */
export const ClockSet = event('clock_set', { festivalTime: IsoDateTime, speed: z.number().min(0).max(60) });

/** The planner or the quest list showed quests to a fan (brand funnel "shown"). */
export const QuestsShown = event('quests_shown', {
  fanId: Id,
  questIds: z.array(Id).min(1),
  surface: z.enum(['now', 'list', 'invite']),
});
/** POST /api/quests/{id}/start: holds a place (funnel "accepted"). */
export const QuestStarted = event('quest_started', {
  fanId: Id,
  questId: Id,
  holdUntil: IsoDateTime,
  pointsShown: z.number().int().nonnegative(),
  /** The fan's zone at start; the funnel counts "from another zone" with it. `null` if unknown or older than 60 min. */
  fromZoneId: Id.nullable(),
  /** Set when the start answers a notification. */
  waveId: Id.nullable(),
});
/** The place is released: by the fan, by expiry, or by starting another quest. */
export const QuestCancelled = event('quest_cancelled', {
  fanId: Id,
  questId: Id,
  reason: z.enum(['fan', 'expired', 'replaced']),
});
/** A verified visit (funnel "checked in" and "completed"). */
export const CheckinRecorded = event('checkin_recorded', {
  fanId: Id,
  questId: Id,
  stationId: Id,
  /** `null` at a station in the city (no festival zone). */
  zoneId: Id.nullable(),
  method: z.enum(['qr', 'code']),
  pointsAwarded: z.number().int().nonnegative(),
  multiplier: z.number().positive(),
  fraudFlag: FraudFlag.nullable(),
});
/** A quest done without a station: the fan's "done" (`self`) or a schedule that reached its target (`schedule`). */
export const QuestCompleted = event('quest_completed', {
  fanId: Id,
  questId: Id,
  method: z.enum(['self', 'schedule', 'ugc']),
  pointsAwarded: z.number().int().nonnegative(),
});
/** A refused check-in (overview "rejected"). `reason` is an `ErrorCode`. */
export const CheckinRejected = event('checkin_rejected', {
  fanId: Id,
  stationId: Id.nullable(),
  questId: Id.nullable(),
  reason: z.string().min(1),
});
export const RewardClaimed = event('reward_claimed', { fanId: Id, rewardId: Id, code: z.string().length(6) });
export const RewardRedeemed = event('reward_redeemed', { rewardId: Id, code: z.string().length(6), stationId: Id.nullable() });

/** PATCH /api/admin/zones/{id}: the demo console's density; `null` clears it. */
export const ZoneDensityOverridden = event('zone_density_overridden', { zoneId: Id, rho: z.number().nonnegative().nullable() });
/** PATCH /api/admin/zones/{id}: the zone's place limit; `null` removes it. */
export const ZonePlacesSet = event('zone_places_set', { zoneId: Id, maxPeople: z.number().int().nonnegative().nullable() });
/** PATCH /api/admin/quests/{id}: the quest's place limit; `null` removes it. */
export const QuestPlacesSet = event('quest_places_set', { questId: Id, maxPeople: z.number().int().nonnegative().nullable() });
/** POST /api/admin/editor/quests: the organizer adds a quest (B5); the whole quest is stored. */
export const QuestCreated = event('quest_created', { quest: Quest });
/** The brand's campaign assistant (F17) proposed quests; they wait for the organizer. */
export const CampaignProposed = event('campaign_proposed', { proposals: z.array(CampaignProposal).min(1) });
/** The organizer approved a proposal (it became `questId`) or dismissed it. */
export const CampaignProposalDecided = event('campaign_proposal_decided', {
  proposalId: Id,
  decision: z.enum(['approved', 'dismissed']),
  questId: Id.nullable(),
});
/** PATCH /api/admin/editor/quests/{id}: the organizer changes what the quest editor can change (B5). */
export const QuestUpdated = event('quest_updated', {
  questId: Id,
  title: z.string().min(1).optional(),
  points: z.number().int().positive().optional(),
  window: TimeWindow.nullable().optional(),
  paused: z.boolean().optional(),
});
/** PATCH /api/org/sets/{id} */
export const ConcertMoved = event('concert_moved', { concertId: Id, start: IsoDateTime, end: IsoDateTime });
/** POST /api/admin/quests/{id}/campaign: waves start (`active`) or stop. */
export const CampaignSet = event('campaign_set', { questId: Id, active: z.boolean() });
/** One wave of notifications for a quest (§10.7). */
export const NotificationWaveSent = event('notification_wave_sent', {
  waveId: Id,
  questId: Id,
  /** 1 for the first wave. */
  wave: z.number().int().positive(),
  fanIds: z.array(Id),
  channels: z.array(z.enum(['in_app', 'push'])),
  /** Festival time an unanswered notification disappears (10 min). */
  expiresAt: IsoDateTime,
});
export const NotificationOpened = event('notification_opened', { waveId: Id, questId: Id, fanId: Id });
/** The fan answered "not now"; the invite closes and the place stays free. */
export const NotificationDismissed = event('notification_dismissed', { waveId: Id, questId: Id, fanId: Id });
/** POST /api/admin/fraud/{flagId}/decide: a person's call on a flag; `cancel` takes `pointsCancelled` back. */
export const FraudDecided = event('fraud_decided', {
  flagId: Id,
  fanId: Id,
  action: FraudDecision,
  reason: z.string().nullable(),
  pointsCancelled: z.number().int().nonnegative(),
});

/** POST /api/me/notices/{concertId}/dismiss: the fan closed the "moved" banner of this concert at this new start (B15). */
export const NoticeDismissed = event('notice_dismissed', { fanId: Id, concertId: Id, start: IsoDateTime });

// ─── UGC missions (F18, §9.4) ───────────────────────────────────────────────

/**
 * POST /api/quests/{id}/ugc: a fan's photo or clip for a UGC quest, with what they agreed to at upload.
 * `anchor` is the check-in that proves where it was made (`null`s for a quest without a station).
 */
export const UgcSubmitted = event('ugc_submitted', {
  submissionId: Id,
  fanId: Id,
  questId: Id,
  kind: UgcKind,
  mediaId: Id,
  durationSec: z.number().nonnegative().nullable(),
  consent: z.object({ artist: z.boolean(), festival: z.boolean(), brand: z.boolean().optional() }),
  anchor: z.object({ stationId: z.string().nullable(), checkinSeq: z.number().int().nonnegative().nullable() }),
  /** What the recogniser on the fan's phone saw (`photo_ai` quests); absent on other quests, `null` when it saw nothing it asked for. */
  seen: PhotoSeen.nullable().optional(),
});

/** POST /api/org/ugc/{submissionId}/moderate: the organizer approves (points) or rejects (with a reason) a moment. */
export const UgcModerated = event('ugc_moderated', {
  submissionId: Id,
  decision: z.enum(['approved', 'rejected']),
  reason: z.string().nullable(),
});

/** POST /api/me/ugc/{submissionId}/withdraw: the fan takes back their consent; the moment leaves every recap. */
export const UgcWithdrawn = event('ugc_withdrawn', { submissionId: Id, fanId: Id });

// ─── The journey: before, live and after ────────────────────────────────────

/** A blind listen: the fan liked (or not) an artist before seeing the name. */
export const BlindRated = event('blind_rated', { fanId: Id, artistId: Id, liked: z.boolean() });
export const CrewCreated = event('crew_created', { crewId: Id, code: z.string().length(4), name: z.string().min(1), fanId: Id });
export const CrewJoined = event('crew_joined', { crewId: Id, fanId: Id });
/** The fan agreed to meet somebody new. */
export const MateWanted = event('mate_wanted', { fanId: Id });
/** Two fans paired. A simulated mate (one person demoing) has no fan id, only a nickname. */
export const MatesPaired = event('mates_paired', {
  pairId: Id,
  a: z.object({ fanId: Id, code: z.string().length(3) }),
  b: z.object({ fanId: Id.nullable(), nickname: z.string(), code: z.string().length(3) }),
  shared: z.array(Genre),
  zoneId: Id,
  icebreaker: z.string(),
});
/** One of the two typed the other's code: they stood next to each other. */
export const MatesMet = event('mates_met', { pairId: Id });
/** The fan wants to keep this person on the road; it counts when both say so. */
export const MateKept = event('mate_kept', { pairId: Id, fanId: Id });
export const MomentLaunched = event('moment_launched', { momentId: Id, title: z.string().min(1), startsAt: IsoDateTime, endsAt: IsoDateTime });
export const MomentJoined = event('moment_joined', { momentId: Id, fanIds: z.array(Id).min(1) });
export const MoodShared = event('mood_shared', { fanId: Id, words: z.array(MoodWord).min(1).max(3) });
/** What the fan said about an idea for after the festival; `null` takes it back. */
export const IdeaAnswered = event('idea_answered', { fanId: Id, ideaId: Id, answer: IdeaAnswer.nullable() });
export const ChapterPicked = event('chapter_picked', { fanId: Id, chapterId: Id });
/**
 * Demo crowd: these fans are simulated, and they just lived this part of the road. Every screen that counts them says so.
 * `times`: the festival time each of them started it, so the reports can spread them over the days; the log's own time is one instant.
 */
export const CrowdSimulated = event('crowd_simulated', { fanIds: z.array(Id).min(1), part: JourneyPhase, times: z.record(Id, IsoDateTime).optional() });

// ─── Accounts, roles, festivals and brands (F19, F20) ───────────────────────

/** `emailHash`: what the person's email is recognised by later; the address itself is not kept. */
export const AccountInvited = event('account_invited', { invitation: Invitation, tokenHash: z.string().min(1), emailHash: z.string().optional() });
export const InvitationRevoked = event('invitation_revoked', { invitationId: Id });
export const InvitationAccepted = event('invitation_accepted', { invitationId: Id, accountId: Id, sessionHash: z.string().min(1), name: z.string().min(1).optional() });
export const AccountUpdated = event('account_updated', { accountId: Id, status: AccountStatus.optional(), role: RoleId.optional() });
export const PermissionSet = event('permission_set', { role: RoleId, module: PermissionModule, action: PermissionAction, allowed: z.boolean() });
export const FestivalAdded = event('festival_added', { festival: FestivalAdmin });
export const FestivalUpdated = event('festival_updated', { festivalId: Id, patch: PatchFestivalRequest });
export const SettingsUpdated = event('settings_updated', { patch: PatchSettingsRequest });
export const SupportStarted = event('support_started', { accountId: Id, reason: z.string().min(1), until: IsoDateTime });
export const SupportEnded = event('support_ended', {});
export const BrandPolicySet = event('brand_policy_set', { brandId: Id, patch: BrandPolicy.partial() });
export const BoostRequested = event('boost_requested', { boost: Boost });
export const BoostDecided = event('boost_decided', { boostId: Id, approved: z.boolean(), reason: z.string().nullable(), start: IsoDateTime });
export const BrandPageSent = event('brand_page_sent', { brandId: Id, page: BrandPage });
export const BrandPageDecided = event('brand_page_decided', { brandId: Id, approved: z.boolean(), reason: z.string().nullable() });
export const BrandMessageSent = event('brand_message_sent', { messageId: Id, brandId: Id, from: z.enum(['brand', 'festival']), text: z.string().min(1) });

// ─── Messages to fans (F21). `at` is festival time ──────────────────────────

/** A message the festival sends (`fanIds`: who gets it), or one a partner asks for (`waiting`, nobody yet). */
export const BroadcastCreated = event('broadcast_created', {
  broadcastId: Id,
  draft: BroadcastDraft,
  from: BroadcastSender,
  waiting: z.boolean(),
  fanIds: z.array(Id),
  at: IsoDateTime,
});
export const BroadcastDecided = event('broadcast_decided', { broadcastId: Id, approved: z.boolean(), reason: z.string().nullable(), fanIds: z.array(Id), at: IsoDateTime });
/** One step of the sending: these fans have it now; `phones`: of them, with notifications on the phone. */
export const BroadcastDelivered = event('broadcast_delivered', { broadcastId: Id, fanIds: z.array(Id).min(1), phones: z.number().int().nonnegative(), at: IsoDateTime });
export const BroadcastStopped = event('broadcast_stopped', { broadcastId: Id });
export const BroadcastOpened = event('broadcast_opened', { broadcastId: Id, fanId: Id });
export const NotificationsRead = event('notifications_read', { fanId: Id, itemIds: z.array(Id) });
export const NotificationPrefsSet = event('notification_prefs_set', { fanId: Id, off: z.array(NotifyTopic), push: z.boolean() });

// ─── Reports: who looked at one person, and who took data out ───────────────

export const FanFileOpened = event('fan_file_opened', { fanId: Id });
export const ReportExported = event('report_exported', { report: ReportName, block: z.string(), rows: z.number().int().nonnegative() });

// ─── Signing in: only hashes are recorded, never an address, a password or a code ───

/** A code was sent (or would have been: an unknown address leaves the same trace). Valid for a few minutes from the event's time. */
export const LoginCodeSent = event('login_code_sent', { challengeId: Id, purpose: CodePurpose, emailHash: z.string().min(1), emailMasked: z.string(), codeHash: z.string().min(1) });
export const LoginCodeRefused = event('login_code_refused', { challengeId: Id });
export const LoginCodeUsed = event('login_code_used', { challengeId: Id });
export const PasswordRefused = event('password_refused', { emailHash: z.string().min(1) });
export const FanAccountSaved = event('fan_account_saved', { fanId: Id, emailHash: z.string().min(1), emailMasked: z.string(), passwordHash: z.string().optional() });
export const FanSocialLinked = event('fan_social_linked', { fanId: Id, provider: SocialProvider, subjectHash: z.string().min(1) });
export const FanSignedIn = event('fan_signed_in', { fanId: Id, tokenHash: z.string().min(1), how: z.enum(['password', 'code', 'social']) });
export const StaffSessionStarted = event('staff_signed_in', { accountId: Id, sessionHash: z.string().min(1) });
export const StaffPasswordSet = event('staff_password_set', { accountId: Id, passwordHash: z.string().min(1) });
export const SignedOut = event('signed_out', { tokenHash: z.string().min(1) });

export const DomainEvent = z.discriminatedUnion('type', [
  FanJoined,
  FanTastesSet,
  ScheduleSet,
  FanZoneSet,
  ClockSet,
  QuestsShown,
  QuestStarted,
  QuestCancelled,
  CheckinRecorded,
  QuestCompleted,
  CheckinRejected,
  RewardClaimed,
  RewardRedeemed,
  ZoneDensityOverridden,
  ZonePlacesSet,
  QuestPlacesSet,
  QuestCreated,
  QuestUpdated,
  CampaignProposed,
  CampaignProposalDecided,
  ConcertMoved,
  CampaignSet,
  NotificationWaveSent,
  NotificationOpened,
  NotificationDismissed,
  FraudDecided,
  NoticeDismissed,
  UgcSubmitted,
  UgcModerated,
  UgcWithdrawn,
  BlindRated,
  CrewCreated,
  CrewJoined,
  MateWanted,
  MatesPaired,
  MatesMet,
  MateKept,
  MomentLaunched,
  MomentJoined,
  MoodShared,
  ChapterPicked,
  IdeaAnswered,
  CrowdSimulated,
  FanFileOpened,
  ReportExported,
  AccountInvited,
  InvitationRevoked,
  InvitationAccepted,
  AccountUpdated,
  PermissionSet,
  FestivalAdded,
  FestivalUpdated,
  SettingsUpdated,
  SupportStarted,
  SupportEnded,
  BrandPolicySet,
  BoostRequested,
  BoostDecided,
  BrandPageSent,
  BrandPageDecided,
  BrandMessageSent,
  BroadcastCreated,
  BroadcastDecided,
  BroadcastDelivered,
  BroadcastStopped,
  BroadcastOpened,
  NotificationsRead,
  NotificationPrefsSet,
  LoginCodeSent,
  LoginCodeRefused,
  LoginCodeUsed,
  PasswordRefused,
  FanAccountSaved,
  FanSocialLinked,
  FanSignedIn,
  StaffSessionStarted,
  StaffPasswordSet,
  SignedOut,
]);
export type DomainEvent = z.infer<typeof DomainEvent>;
export type FanJoined = z.infer<typeof FanJoined>;
export type FanTastesSet = z.infer<typeof FanTastesSet>;
export type ScheduleSet = z.infer<typeof ScheduleSet>;
export type FanZoneSet = z.infer<typeof FanZoneSet>;
export type ClockSet = z.infer<typeof ClockSet>;
export type QuestsShown = z.infer<typeof QuestsShown>;
export type QuestStarted = z.infer<typeof QuestStarted>;
export type QuestCancelled = z.infer<typeof QuestCancelled>;
export type CheckinRecorded = z.infer<typeof CheckinRecorded>;
export type QuestCompleted = z.infer<typeof QuestCompleted>;
export type CheckinRejected = z.infer<typeof CheckinRejected>;
export type NotificationDismissed = z.infer<typeof NotificationDismissed>;
export type RewardClaimed = z.infer<typeof RewardClaimed>;
export type RewardRedeemed = z.infer<typeof RewardRedeemed>;
export type ZoneDensityOverridden = z.infer<typeof ZoneDensityOverridden>;
export type ZonePlacesSet = z.infer<typeof ZonePlacesSet>;
export type QuestPlacesSet = z.infer<typeof QuestPlacesSet>;
export type QuestCreated = z.infer<typeof QuestCreated>;
export type QuestUpdated = z.infer<typeof QuestUpdated>;
export type CampaignProposed = z.infer<typeof CampaignProposed>;
export type CampaignProposalDecided = z.infer<typeof CampaignProposalDecided>;
export type ConcertMoved = z.infer<typeof ConcertMoved>;
export type CampaignSet = z.infer<typeof CampaignSet>;
export type NotificationWaveSent = z.infer<typeof NotificationWaveSent>;
export type NotificationOpened = z.infer<typeof NotificationOpened>;
export type FraudDecided = z.infer<typeof FraudDecided>;
export type NoticeDismissed = z.infer<typeof NoticeDismissed>;
export type UgcSubmitted = z.infer<typeof UgcSubmitted>;
export type UgcModerated = z.infer<typeof UgcModerated>;
export type UgcWithdrawn = z.infer<typeof UgcWithdrawn>;
export type EventType = DomainEvent['type'];
/** The payload of one event type, e.g. `EventPayload<'clock_set'>`. */
export type EventPayload<T extends EventType> = Extract<DomainEvent, { type: T }>['payload'];

/** A stored event whose type and payload are checked against the union. */
export const AppEvent = z.intersection(StoredEvent.omit({ type: true, payload: true }), DomainEvent);
export type AppEvent = z.infer<typeof AppEvent>;
