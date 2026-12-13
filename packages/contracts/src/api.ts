import { z } from 'zod';
import { BrandStatPart } from './access';
import {
  Concert,
  Festival,
  Genre,
  Id,
  IsoDateTime,
  Minutes,
  PhotoSeen,
  Quest,
  QuestPhase,
  Reward,
  TimeWindow,
  UgcKind,
} from './content';

// ─── Errors ────────────────────────────────────────────────────────────────

export const ErrorCode = z.enum([
  'bad_request', // 400: the body or query fails its schema
  'unauthorized', // 401: missing or unknown token or key
  'forbidden', // 403: the role or scope does not allow it
  'not_found', // 404
  'outside_window', // 409: the quest is not open at this festival time
  'out_of_stock', // 409: quest or reward stock is gone
  'too_young', // 409: below the quest's minimum age
  'quest_paused', // 409: the zone is over 85% or the organizer paused it
  'no_places', // 409: the quest's places are taken (§7.5)
  'zone_full', // 409: the zone's "max sent" is reached: holds plus check-ins of the last 30 min (§7.5)
  'already_done', // 409: the fan already checked in on this quest
  'invalid_token', // 409: the QR token or 6-character code is wrong or expired
  'no_active_quest', // 409: the station has no quest open for this fan
  'reward_locked', // 409: the chain behind the reward is not complete
  'already_claimed', // 409: the fan already claimed this reward
  'code_used', // 409: the reward code was already redeemed
  'rate_limited', // 429: more than 10 check-in attempts a minute
  'no_anchor', // 409: a UGC quest needs a check-in at its station in the last 30 min
  'bad_media', // 409: a photo where a clip is asked (or the reverse), or a clip outside its length
  'limit_reached', // 409: the contract's number of quests, boosts or stats is used up
  'not_connected', // 409: this server has no email or social sign-in connected
  'internal', // 500
]);
export type ErrorCode = z.infer<typeof ErrorCode>;

/** The error body of every route (fixed shape). `code` is a string so new codes never break a client. */
export const ErrorBody = z.object({
  error: z.object({ code: z.string().min(1), message: z.string() }),
});
export type ErrorBody = z.infer<typeof ErrorBody>;

// ─── Shared views ──────────────────────────────────────────────────────────

/** `GET /api/now` and `POST /api/org/clock`. */
export const Clock = z.object({
  festivalTime: IsoDateTime,
  /** 1× to 60× (§12.3); 0 pauses festival time, so the demo can hold a moment for the jury. */
  speed: z.number().min(0).max(60),
});
export type Clock = z.infer<typeof Clock>;

export const DensitySource = z.enum(['sensors', 'app', 'sim']);
export type DensitySource = z.infer<typeof DensitySource>;

export const ZoneDensity = z.object({
  zoneId: Id,
  count: z.number().int().nonnegative(),
  capacity: z.number().int().positive(),
  /** count / capacity; may pass 1. */
  rho: z.number().nonnegative(),
  source: DensitySource,
  /** Assumption: true while the organizer's override (demo console) sets this zone's density. */
  overridden: z.boolean(),
});
export type ZoneDensity = z.infer<typeof ZoneDensity>;

export const PauseReason = z.enum(['zone_full', 'organizer', 'no_places']);
export type PauseReason = z.infer<typeof PauseReason>;

// ─── Fan profile ───────────────────────────────────────────────────────────

/** PUT /api/me/schedule */
export const PutScheduleRequest = z.object({ concertIds: z.array(Id) });
export type PutScheduleRequest = z.infer<typeof PutScheduleRequest>;
export const PutScheduleResponse = z.object({ concertIds: z.array(Id) });
export type PutScheduleResponse = z.infer<typeof PutScheduleResponse>;

export const ZoneSource = z.enum(['manual', 'gps']);
export type ZoneSource = z.infer<typeof ZoneSource>;

/** PUT /api/me/zone. Never coordinates (§7.4). */
export const PutZoneRequest = z.object({
  zoneId: Id,
  source: ZoneSource,
  accuracyM: z.number().nonnegative().optional(),
});
export type PutZoneRequest = z.infer<typeof PutZoneRequest>;
export const PutZoneResponse = z.object({ zoneId: Id, source: ZoneSource });
export type PutZoneResponse = z.infer<typeof PutZoneResponse>;

// ─── Festival and quests ───────────────────────────────────────────────────

/** GET /api/festival: the content with concerts at their current (possibly moved) times. */
export const GetFestivalResponse = Festival;
export type GetFestivalResponse = z.infer<typeof GetFestivalResponse>;

/** GET /api/quests?phase=pre|festival (phase optional: all). */
export const GetQuestsQuery = z.object({ phase: QuestPhase.optional() });
export type GetQuestsQuery = z.infer<typeof GetQuestsQuery>;

/** The fan's state on one quest (SQ-401: shown → accepted(started) → checked_in/completed). */
export const QuestStatus = z.enum(['available', 'started', 'completed']);
export type QuestStatus = z.infer<typeof QuestStatus>;

export const UnavailableReason = z.enum([
  'outside_window',
  'out_of_stock',
  'too_young',
  'zone_full',
  'organizer',
  'no_places',
]);
export type UnavailableReason = z.infer<typeof UnavailableReason>;

/** A quest as one fan sees it now. */
export const QuestView = Quest.extend({
  status: QuestStatus,
  /** `null` when the fan can start or check in now. */
  unavailableReason: UnavailableReason.nullable(),
  /** 2 below 40% density, 1 otherwise, at least 1.5 in a boost hour (§6.3). */
  multiplier: z.number().positive(),
  pointsShown: z.number().int().nonnegative(),
  /** Places left under the quest's or zone's limit; `null` without a limit. */
  placesLeft: z.number().int().nonnegative().nullable(),
  /** Festival time the fan's held place expires; set only when `status` is `started`. */
  holdUntil: IsoDateTime.nullable(),
});
export type QuestView = z.infer<typeof QuestView>;

export const GetQuestsResponse = z.array(QuestView);
export type GetQuestsResponse = z.infer<typeof GetQuestsResponse>;

/** GET /api/now (§13.4). */
export const NextConcert = z.object({
  concertId: Id,
  artistName: z.string(),
  stageId: Id,
  stageName: z.string(),
  start: IsoDateTime,
  walkMin: Minutes,
});
export type NextConcert = z.infer<typeof NextConcert>;

export const NowItem = z.object({
  questId: Id,
  title: z.string(),
  zoneId: Id,
  brandId: Id.nullable(),
  points: z.number().int().positive(),
  multiplier: z.number().positive(),
  pointsShown: z.number().int().nonnegative(),
  walkMin: Minutes,
  /** Minutes to spare before the next concert; `null` with no concert in the next 120 min. */
  slackMin: z.number().int().nullable(),
  score: z.number(),
  /** Template reasons, e.g. "2× points: quiet zone right now" (§6.4). */
  reasons: z.array(z.string()),
});
export type NowItem = z.infer<typeof NowItem>;

export const PausedQuest = z.object({ questId: Id, reason: PauseReason, zoneId: Id });
export type PausedQuest = z.infer<typeof PausedQuest>;

/** Assumption: the open notification inviting this fan to a quest (§10.7), so the app shows the "Start quest" pop-up. */
export const QuestInvite = z.object({
  waveId: Id,
  questId: Id,
  expiresAt: IsoDateTime,
});
export type QuestInvite = z.infer<typeof QuestInvite>;

/** A concert the fan cares about (in the schedule, or a followed artist) that the festival moved (B15). */
export const ConcertNotice = z.object({
  concertId: Id,
  artistName: z.string(),
  stageName: z.string(),
  /** The start in the programme. */
  from: IsoDateTime,
  /** The start now. */
  to: IsoDateTime,
});
export type ConcertNotice = z.infer<typeof ConcertNotice>;

// ─── Copilot (F16, §11.1, §13.8) ─────────────────────────────────────────────

/** What a fan can ask the copilot for: a brand's category (food, drink, merch), an artist's quest, or a quiet zone. */
export const CopilotWant = z.enum(['food', 'drink', 'merch', 'artist', 'quiet']);
export type CopilotWant = z.infer<typeof CopilotWant>;

/**
 * The fan's sentence as constraints for the planner (§13.8). The planner still picks the quests,
 * computes the times and writes the reasons; this only filters. `null` = no constraint.
 */
export const CopilotIntent = z.object({
  /** Minutes the fan has. */
  minutes: z.number().int().positive().max(600).nullable(),
  wants: z.array(CopilotWant),
  /** A concert the fan wants to make: the plan must leave time to reach it. */
  mustAttendSetId: Id.nullable(),
  maxWalkMin: z.number().int().positive().max(60).nullable(),
});
export type CopilotIntent = z.infer<typeof CopilotIntent>;

/** POST /api/copilot: the fan's sentence; the answer is a CopilotIntent. */
export const CopilotRequest = z.object({ text: z.string().trim().min(1).max(300) });
export type CopilotRequest = z.infer<typeof CopilotRequest>;

/**
 * GET /api/now's optional query: a CopilotIntent, flat (`?minutes=40&wants=food,quiet&set=s-08&maxWalk=5`).
 * Parsed to `{ intent }`, or `{}` when it holds none of them.
 */
export const NowQuery = z
  .object({
    minutes: z.coerce.number().int().positive().max(600).optional(),
    wants: z
      .string()
      .optional()
      .transform((s) => (s ? s.split(',').filter(Boolean) : []))
      .pipe(z.array(CopilotWant)),
    set: Id.optional(),
    maxWalk: z.coerce.number().int().positive().max(60).optional(),
  })
  .transform(({ minutes, wants, set, maxWalk }): { intent?: CopilotIntent } =>
    minutes === undefined && wants.length === 0 && set === undefined && maxWalk === undefined
      ? {}
      : { intent: { minutes: minutes ?? null, wants, mustAttendSetId: set ?? null, maxWalkMin: maxWalk ?? null } },
  );

/** The query string GET /api/now takes for an intent; empty without one. */
export function nowQueryOf(intent: CopilotIntent | null): string {
  if (!intent) return '';
  const params = new URLSearchParams();
  if (intent.minutes !== null) params.set('minutes', String(intent.minutes));
  if (intent.wants.length > 0) params.set('wants', intent.wants.join(','));
  if (intent.mustAttendSetId !== null) params.set('set', intent.mustAttendSetId);
  if (intent.maxWalkMin !== null) params.set('maxWalk', String(intent.maxWalkMin));
  const query = params.toString();
  return query ? `?${query}` : '';
}

export const NowResponse = z.object({
  generatedAt: IsoDateTime,
  festivalTime: IsoDateTime,
  speed: z.number().min(0).max(60),
  zoneId: Id.nullable(),
  nextConcert: NextConcert.nullable(),
  /** Top 3, at most one per brand. */
  items: z.array(NowItem),
  paused: z.array(PausedQuest),
  /** Assumption: the quest whose place the fan holds now (§7.5: one at a time). */
  activeQuest: z.object({ questId: Id, holdUntil: IsoDateTime }).nullable(),
  invite: QuestInvite.nullable(),
  /** false = fallback list sorted by points (§6.5). */
  personalized: z.boolean(),
  /** Moved concerts the fan cares about and has not dismissed; absent from older servers. */
  notices: z.array(ConcertNotice).optional(),
  /** The zones that are full now and the crowd quests that opened elsewhere because of it; absent when no zone is full. */
  crowd: z.object({ fullZoneIds: z.array(Id), questIds: z.array(Id) }).optional(),
  /** The intent this plan follows, and its "Understood" line ("40 min · food · Nova Kairo 22:00"); absent without one. */
  copilot: z.object({ intent: CopilotIntent, understood: z.string() }).optional(),
});
export type NowResponse = z.infer<typeof NowResponse>;

/** POST /api/quests/{id}/start (§7.5). No body. Refusals use ErrorBody (`no_places`, `quest_paused`, …). */
export const StartQuestResponse = z.object({
  questId: Id,
  /** Festival time the place is held until (20 min). */
  holdUntil: IsoDateTime,
  /** The points promised at start, kept even if the zone fills up (§7.5). */
  pointsShown: z.number().int().nonnegative(),
  /** The quest whose place this start replaced, if any. */
  replacedQuestId: Id.nullable(),
});
export type StartQuestResponse = z.infer<typeof StartQuestResponse>;

/** POST /api/quests/{id}/cancel. No body. */
export const CancelQuestResponse = z.object({ questId: Id, released: z.boolean() });
export type CancelQuestResponse = z.infer<typeof CancelQuestResponse>;

/** POST /api/invites/{waveId} (§13.1 `/api/invites/{id}`): the fan opens the invite or answers "not now". */
export const InviteActionRequest = z.object({ action: z.enum(['open', 'dismiss']) });
export type InviteActionRequest = z.infer<typeof InviteActionRequest>;
export const InviteActionResponse = z.object({ waveId: Id, questId: Id, action: z.enum(['open', 'dismiss']) });
export type InviteActionResponse = z.infer<typeof InviteActionResponse>;

// ─── Check-in and rewards ──────────────────────────────────────────────────

/** POST /api/checkins: the token from the QR link, or the 6-character code under it. */
export const CheckinRequest = z.union([
  z.object({ token: z.string().min(1) }),
  z.object({ code: z.string().length(6) }),
]);
export type CheckinRequest = z.infer<typeof CheckinRequest>;

export const FraudFlag = z.enum(['impossible_travel', 'multi_account']);
export type FraudFlag = z.infer<typeof FraudFlag>;

/**
 * §13.5. A repeat scan is refused with `already_done`. Also the response of
 * `POST /api/quests/{id}/complete` (a `self` quest: "done"), where `stationId` is `null`.
 */
export const CheckinResult = z.object({
  questId: Id,
  stationId: Id.nullable(),
  pointsAwarded: z.number().int().nonnegative(),
  multiplier: z.number().positive(),
  /** The fan's total points after this check-in. Assumption. */
  totalPoints: z.number().int().nonnegative(),
  chainProgress: z
    .object({ chainId: Id, done: z.number().int().nonnegative(), total: z.number().int().positive() })
    .nullable(),
  rewardUnlocked: z.object({ rewardId: Id, name: z.string() }).nullable(),
  /** Flags never block (§8). */
  fraudFlag: FraudFlag.nullable(),
});
export type CheckinResult = z.infer<typeof CheckinResult>;

/** POST /api/quests/{id}/complete. No body. Only for `verification: 'self'`. */
export const CompleteQuestResponse = CheckinResult;
export type CompleteQuestResponse = z.infer<typeof CompleteQuestResponse>;

export const RewardStatus = z.enum(['locked', 'unlocked', 'claimed', 'redeemed']);
export type RewardStatus = z.infer<typeof RewardStatus>;

/** GET /api/rewards: each reward as this fan sees it. */
export const RewardView = Reward.extend({
  status: RewardStatus,
  stockLeft: z.number().int().nonnegative(),
  /** The chain that unlocks it, with this fan's progress. */
  chain: z
    .object({ chainId: Id, name: z.string(), done: z.number().int().nonnegative(), total: z.number().int().positive() })
    .nullable(),
  /** The fan's claim code, once claimed. */
  code: z.string().length(6).nullable(),
});
export type RewardView = z.infer<typeof RewardView>;

export const GetRewardsResponse = z.array(RewardView);
export type GetRewardsResponse = z.infer<typeof GetRewardsResponse>;

/** POST /api/rewards/{id}/claim. No body. */
export const ClaimRewardResponse = z.object({ rewardId: Id, code: z.string().length(6) });
export type ClaimRewardResponse = z.infer<typeof ClaimRewardResponse>;

/** POST /api/redeem (station staff key). */
export const RedeemRequest = z.object({ code: z.string().length(6) });
export type RedeemRequest = z.infer<typeof RedeemRequest>;
export const RedeemResponse = z.object({
  rewardId: Id,
  rewardName: z.string(),
  redeemedAt: IsoDateTime,
  /** The stand sees whose reward it hands over (scenario C5). `null` if the fan left no profile. */
  nickname: z.string().nullable(),
  /** The reward's stock after this redemption (scenario C5: 399). */
  stockLeft: z.number().int().nonnegative(),
});
export type RedeemResponse = z.infer<typeof RedeemResponse>;

/** GET /api/stations/{id}/qr (station key). */
export const StationQrResponse = z.object({
  /** `https://<host>/c/<stationId>.<w>.<sig>` (§8). */
  url: z.string().min(1),
  code: z.string().length(6),
  /** Seconds until the next code. */
  expiresInSec: z.number().int().nonnegative(),
  /** Assumption: what the station screen shows under the QR. */
  questId: Id.nullable(),
  questTitle: z.string().nullable(),
  /** The station's latest check-ins, newest first, at most 10. No fan data. */
  recentCheckins: z.array(
    z.object({ questId: Id, festivalTime: IsoDateTime, pointsAwarded: z.number().int().nonnegative() }),
  ),
});
export type StationQrResponse = z.infer<typeof StationQrResponse>;

// ─── Brand ─────────────────────────────────────────────────────────────────

/** A quest's notification funnel: totals of distinct fans, no names. Shared by the console and the brand panel. */
export const QuestFunnel = z.object({
  notified: z.number().int().nonnegative(),
  opened: z.number().int().nonnegative(),
  started: z.number().int().nonnegative(),
  arrived: z.number().int().nonnegative(),
  fromOtherZone: z.number().int().nonnegative(),
  /** Median minutes from start to the stand; `null` before the first arrival. */
  medianMinToStand: z.number().nonnegative().nullable(),
});
export type QuestFunnel = z.infer<typeof QuestFunnel>;

/** GET /api/brands/{id}/stats (§13.6, without boosts, proximity and UGC, which are not built). */
export const BrandStats = z.object({
  brandId: Id,
  window: z.object({ from: IsoDateTime, to: IsoDateTime }),
  funnel: z.object({
    shown: z.number().int().nonnegative(),
    accepted: z.number().int().nonnegative(),
    checkedIn: z.number().int().nonnegative(),
    completed: z.number().int().nonnegative(),
    claimed: z.number().int().nonnegative(),
  }),
  perHour: z.array(
    z.object({
      /** Start of the festival hour. */
      hour: IsoDateTime,
      checkins: z.number().int().nonnegative(),
      zoneRhoAvg: z.number().nonnegative().nullable(),
    }),
  ),
  /** Only segments of 10 people or more. */
  segments: z.array(z.object({ genre: Genre, users: z.number().int().min(10) })),
  /** AI summary, labelled; `null` until it exists or when the number guard rejects it (§13.6). */
  aiSummary: z.object({ text: z.string(), numbersVerified: z.boolean() }).nullable(),
  source: z.enum(['events', 'events+sim']),
  /** Per festival quest of the brand: its place limit and notification funnel. */
  quests: z.array(
    z.object({ questId: Id, title: z.string(), maxPeople: z.number().int().nonnegative().nullable(), funnel: QuestFunnel }),
  ),
  /** Per reward of the brand. */
  rewards: z.array(
    z.object({
      rewardId: Id,
      name: z.string(),
      stock: z.number().int().nonnegative(),
      claimed: z.number().int().nonnegative(),
      redeemed: z.number().int().nonnegative(),
      stockLeft: z.number().int().nonnegative(),
    }),
  ),
  /** A summary written from a template over the numbers above, no model; labelled as such on screen. */
  summary: z.object({ label: z.string(), text: z.string() }),
  /** Check-ins per hour inside approved boosts against the other hours; `null` until a boost hour has passed. */
  boostEffect: z.object({ boosted: z.number(), others: z.number(), hours: z.number().int().positive() }).nullable(),
  /** Parts the festival does not share with this brand: they arrive empty. */
  hidden: z.array(BrandStatPart),
});
export type BrandStats = z.infer<typeof BrandStats>;

// ─── Artist ────────────────────────────────────────────────────────────────

/**
 * GET /api/artists/{id}/stats (§10.1–10.2, §13.9): totals of distinct fans, no names. The
 * Deezer preview, streaming link and recap steps of §10.2 are not built, so they are not counted.
 */
export const ArtistStats = z.object({
  artistId: Id,
  artistName: z.string(),
  sets: z.array(z.object({ concertId: Id, stageName: z.string(), start: IsoDateTime, end: IsoDateTime })),
  funnel: z.object({
    /** Fans who were shown a quest of the artist on Now, or notified about one. */
    recommended: z.number().int().nonnegative(),
    /** Of those, fans who saw it: on Now, or by opening the notification. */
    seen: z.number().int().nonnegative(),
    started: z.number().int().nonnegative(),
    /** Of those recommended, fans who then checked in at the artist's set. */
    checkedIn: z.number().int().nonnegative(),
    /** Of those, fans who had not picked the artist before the recommendation (§10.1). */
    newFans: z.number().int().nonnegative(),
  }),
  /** Where the new fans came from: their zone when recommended, and the quest that recommended the artist. */
  sources: z.array(z.object({ zoneId: Id.nullable(), questId: Id, title: z.string(), newFans: z.number().int().positive() })),
  /** The §10.1 definition, one line per condition, shown on the panel as written. */
  definition: z.array(z.string()),
  source: z.literal('events'),
});
export type ArtistStats = z.infer<typeof ArtistStats>;

// ─── Organizer and admin ───────────────────────────────────────────────────

/** GET /api/org/density */
export const GetDensityResponse = z.array(ZoneDensity);
export type GetDensityResponse = z.infer<typeof GetDensityResponse>;

/**
 * PATCH /api/admin/zones/{id}. `maxPeople` is the §7.5 limit (`null` removes it).
 * Assumption: `densityOverride` lets the demo console fill or empty a zone (§17 at 1:00); `null` clears it.
 */
export const PatchZoneRequest = z
  .object({
    maxPeople: z.number().int().nonnegative().nullable().optional(),
    densityOverride: z.number().nonnegative().nullable().optional(),
  })
  .refine((b) => b.maxPeople !== undefined || b.densityOverride !== undefined, {
    message: 'set maxPeople or densityOverride',
  });
export type PatchZoneRequest = z.infer<typeof PatchZoneRequest>;
export const PatchZoneResponse = z.object({
  zoneId: Id,
  maxPeople: z.number().int().nonnegative().nullable(),
  densityOverride: z.number().nonnegative().nullable(),
});
export type PatchZoneResponse = z.infer<typeof PatchZoneResponse>;

/** PATCH /api/admin/quests/{id}: the quest's place limit (§7.5, §13.1). */
export const PatchQuestRequest = z.object({ maxPeople: z.number().int().nonnegative().nullable() });
export type PatchQuestRequest = z.infer<typeof PatchQuestRequest>;
export const PatchQuestResponse = z.object({
  questId: Id,
  maxPeople: z.number().int().nonnegative().nullable(),
});
export type PatchQuestResponse = z.infer<typeof PatchQuestResponse>;

// ─── The organizer's quest editor (B5) ─────────────────────────────────────

const Points = z.number().int().positive().max(1000);
const MaxPeople = z.number().int().positive().max(100_000).nullable();
/** A window must end after it starts. */
const EditorWindow = TimeWindow.refine((w) => Date.parse(w.end) > Date.parse(w.start), { message: 'The window must end after it starts' });

/** POST /api/admin/editor/quests: a visit quest at a zone, checked in at a station or confirmed by the fan. */
export const CreateQuestRequest = z.object({
  type: z.literal('visit'),
  title: z.string().trim().min(3).max(80),
  description: z.string().trim().max(400),
  zoneId: Id,
  stationId: Id.nullable(),
  points: Points,
  durationMin: z.number().int().positive().max(240),
  window: EditorWindow.nullable(),
  maxPeople: MaxPeople,
  brandId: Id.nullable(),
  rewardId: Id.nullable(),
  /** 18 for an alcohol brand's quest; left out, everyone may do it. */
  minAge: z.union([z.literal(0), z.literal(18)]).optional(),
});
export type CreateQuestRequest = z.infer<typeof CreateQuestRequest>;

/** PATCH /api/admin/editor/quests/{id}: only what is sent changes. */
export const UpdateQuestRequest = z.object({
  title: z.string().trim().min(3).max(80).optional(),
  points: Points.optional(),
  window: EditorWindow.nullable().optional(),
  paused: z.boolean().optional(),
  maxPeople: MaxPeople.optional(),
});
export type UpdateQuestRequest = z.infer<typeof UpdateQuestRequest>;

/** One row of the editor: the quest as everyone sees it now, its place limit, and where it came from. */
export const EditorQuest = z.object({
  quest: Quest,
  maxPeople: z.number().int().nonnegative().nullable(),
  /** `content`: shipped with the festival; `organizer`: added in the editor. */
  source: z.enum(['content', 'organizer']),
});
export type EditorQuest = z.infer<typeof EditorQuest>;
/** GET /api/admin/editor/quests */
export const EditorQuestsResponse = z.array(EditorQuest);
export type EditorQuestsResponse = z.infer<typeof EditorQuestsResponse>;

/** PATCH /api/org/sets/{id}: move a concert; emits `set_changed`. */
export const PatchConcertRequest = z.object({ start: IsoDateTime, end: IsoDateTime });
export type PatchConcertRequest = z.infer<typeof PatchConcertRequest>;
export const PatchConcertResponse = Concert;
export type PatchConcertResponse = z.infer<typeof PatchConcertResponse>;

/** POST /api/org/clock: either or both. */
export const SetClockRequest = z
  .object({ festivalTime: IsoDateTime.optional(), speed: z.number().min(0).max(60).optional() })
  .refine((b) => b.festivalTime !== undefined || b.speed !== undefined, {
    message: 'set festivalTime or speed',
  });
export type SetClockRequest = z.infer<typeof SetClockRequest>;
export const SetClockResponse = Clock;
export type SetClockResponse = z.infer<typeof SetClockResponse>;

/** POST /api/admin/quests/{id}/campaign: start or stop the notification waves (§10.7). */
export const CampaignRequest = z.object({ active: z.boolean() });
export type CampaignRequest = z.infer<typeof CampaignRequest>;
export const CampaignResponse = z.object({ questId: Id, active: z.boolean() });
export type CampaignResponse = z.infer<typeof CampaignResponse>;

/** Places under a limit: held now plus arrived (quest) or checked in within 30 min (zone). */
export const PlacesCount = z.object({
  maxPeople: z.number().int().nonnegative().nullable(),
  held: z.number().int().nonnegative(),
  arrived: z.number().int().nonnegative(),
  /** `null` without a limit. */
  free: z.number().int().nonnegative().nullable(),
});
export type PlacesCount = z.infer<typeof PlacesCount>;

/** GET /api/admin/flow: places per zone and quest, and the notification funnel. Totals only, no names. */
export const AdminFlowResponse = z.object({
  /** Who a wave can reach now: fans with the app open, and fans with phone notifications on. */
  audience: z.object({
    appOpen: z.number().int().nonnegative(),
    pushEnabled: z.number().int().nonnegative(),
  }),
  zones: z.array(PlacesCount.extend({ zoneId: Id })),
  quests: z.array(
    PlacesCount.extend({
      questId: Id,
      campaignActive: z.boolean(),
      wavesSent: z.number().int().nonnegative(),
      funnel: QuestFunnel,
    }),
  ),
});
export type AdminFlowResponse = z.infer<typeof AdminFlowResponse>;

/** GET /api/admin/overview: the console's headline numbers, from recorded events only. */
export const AdminOverviewResponse = z.object({
  fansJoined: z.number().int().nonnegative(),
  checkinsAccepted: z.number().int().nonnegative(),
  checkinsRejected: z.number().int().nonnegative(),
  rewardsClaimed: z.number().int().nonnegative(),
  rewardsRedeemed: z.number().int().nonnegative(),
  quests: z.number().int().nonnegative(),
  /** Stations with a check-in in the last festival hour. Assumption. */
  activeStations: z.number().int().nonnegative(),
  fraudFlags: z.number().int().nonnegative(),
  checkinsPerHour: z.array(z.object({ hour: IsoDateTime, checkins: z.number().int().nonnegative() })),
});
export type AdminOverviewResponse = z.infer<typeof AdminOverviewResponse>;

// ─── Fraud (B16) ─────────────────────────────────────────────────────────────

/** A person's call on a flag: take the check-in's points back, or let them stand. */
export const FraudDecision = z.enum(['cancel', 'ignore']);
export type FraudDecision = z.infer<typeof FraudDecision>;

const FlagStop = z.object({ stationId: Id, name: z.string(), festivalTime: IsoDateTime });

/** One flagged check-in: the fan reached `to` sooner than walking from `from` allows. */
export const FraudFlagView = z.object({
  flagId: Id,
  kind: FraudFlag,
  fanId: Id,
  nickname: z.string().nullable(),
  from: FlagStop,
  to: FlagStop,
  /** Festival minutes between the two check-ins. */
  minutesApart: z.number().nonnegative(),
  walkMinutes: z.number().nonnegative(),
  /** The points of the `to` check-in: what "Cancel points" takes back. */
  points: z.number().int().nonnegative(),
  decision: z.object({ action: FraudDecision, reason: z.string().nullable(), decidedAt: IsoDateTime }).nullable(),
});
export type FraudFlagView = z.infer<typeof FraudFlagView>;

/** GET /api/admin/fraud: open flags first, then decided ones, newest first. */
export const FraudFlagsResponse = z.array(FraudFlagView);
export type FraudFlagsResponse = z.infer<typeof FraudFlagsResponse>;

/** POST /api/admin/fraud/{flagId}/decide. Cancelling needs a reason; ignoring doesn't. */
export const FraudDecideRequest = z
  .object({ action: FraudDecision, reason: z.string().trim().max(200).optional() })
  .refine((d) => d.action !== 'cancel' || (d.reason ?? '').length >= 3, {
    message: 'Cancelling points needs a reason.',
    path: ['reason'],
  });
export type FraudDecideRequest = z.infer<typeof FraudDecideRequest>;

// ─── "Your night" recap (F14) ────────────────────────────────────────────────

/**
 * GET /api/me/recap: the fan's night, only from their own events. The titles come from a template;
 * the API may rewrite them with a model (`aiAssisted`), keeping only numbers from the facts.
 */
export const NightRecap = z.object({
  nickname: z.string(),
  festivalName: z.string(),
  /** The festival day of the fan's first check-in (or today), in the festival's time zone: "Saturday". */
  day: z.string(),
  /** Sets the fan checked in at, in check-in order. */
  artists: z.array(z.object({ artistId: Id, name: z.string(), stageName: z.string(), start: IsoDateTime })),
  /**
   * The first artist the fan saw who was not among their artists at join or in their schedule, or
   * null. §10.1 also asks that a recommendation showed the artist first; the log does not record
   * what was shown yet (`quests_shown` has no writer), so that part is not checked.
   */
  discovered: z.object({ artistId: Id, name: z.string(), genres: z.array(Genre) }).nullable(),
  questsDone: z.number().int().nonnegative(),
  points: z.number().int(),
  rewards: z.array(z.object({ rewardId: Id, name: z.string() })),
  /** Brand stands with a check-in, once each. */
  brands: z.array(z.object({ brandId: Id, name: z.string(), stationName: z.string() })),
  titles: z.object({ opening: z.string(), quests: z.string(), closing: z.string() }),
  aiAssisted: z.boolean(),
});
export type NightRecap = z.infer<typeof NightRecap>;

// ─── UGC missions (F18, §9.4) ────────────────────────────────────────────────

/** What the fan agreed to at upload: their moment may join the artist's fan recap, the festival recap, or go to the brand whose quest it is (which may then repost it). Off by default. */
export const UgcConsent = z.object({ artist: z.boolean(), festival: z.boolean(), brand: z.boolean().optional() });
export type UgcConsent = z.infer<typeof UgcConsent>;

/** POST /api/media answers with the stored file's id (mock mode keeps the file in the browser). */
export const MediaUploaded = z.object({ mediaId: Id });
export type MediaUploaded = z.infer<typeof MediaUploaded>;

/** POST /api/quests/{questId}/ugc: the uploaded file and the fan's consent. */
export const UgcSubmitRequest = z.object({
  mediaId: Id,
  kind: UgcKind,
  /** A clip's length, read by the browser; `null` for a photo. */
  durationSec: z.number().nonnegative().max(600).nullable(),
  consent: UgcConsent,
  /** On a `photo_ai` quest: the object the recogniser on the phone found, `null` when it found none. */
  seen: PhotoSeen.nullable().optional(),
});
export type UgcSubmitRequest = z.infer<typeof UgcSubmitRequest>;

export const UgcStatus = z.enum(['pending', 'approved', 'rejected', 'withdrawn']);
export type UgcStatus = z.infer<typeof UgcStatus>;

/** One moment, as the fan (GET /api/me/ugc) and the moderation queue (GET /api/org/ugc) see it. */
export const UgcSubmission = z.object({
  submissionId: Id,
  questId: Id,
  questTitle: z.string(),
  kind: UgcKind,
  mediaId: Id,
  durationSec: z.number().nullable(),
  consent: UgcConsent,
  /** The check-in that anchors it: station and its festival time; `null`s for a quest without a station. */
  anchor: z.object({ stationId: Id.nullable(), stationName: z.string().nullable(), checkinTime: IsoDateTime.nullable() }),
  status: UgcStatus,
  /** Why it was rejected; `null` otherwise. */
  reason: z.string().nullable(),
  pointsAwarded: z.number().int().nonnegative().nullable(),
  submittedTime: IsoDateTime,
  /** The fan's nickname (moderation only); `null` in the fan's own list. */
  nickname: z.string().nullable(),
  /** What the recogniser saw; absent on a quest it does not look at. */
  seen: PhotoSeen.nullable().optional(),
  /** Who decided: the recogniser on its own, or a person; `null` while pending. */
  decidedBy: z.enum(['ai', 'person']).nullable(),
});
export type UgcSubmission = z.infer<typeof UgcSubmission>;

/** POST /api/org/ugc/{submissionId}/moderate. A rejection carries a reason. */
export const UgcModerateRequest = z.discriminatedUnion('decision', [
  z.object({ decision: z.literal('approved') }),
  z.object({ decision: z.literal('rejected'), reason: z.string().trim().min(1).max(200) }),
]);
export type UgcModerateRequest = z.infer<typeof UgcModerateRequest>;

/** An approved moment shared with one audience: what the artist and festival recaps are cut from (#75). */
export const UgcMoment = z.object({
  submissionId: Id,
  questId: Id,
  kind: UgcKind,
  mediaId: Id,
  artistId: Id.nullable(),
  stageZoneId: Id.nullable(),
  festivalTime: IsoDateTime,
});
export type UgcMoment = z.infer<typeof UgcMoment>;

// ─── Recaps from fans' moments (#75) ─────────────────────────────────────────

/**
 * GET /api/artists/{id}/fan-recap and GET /api/org/fan-recap: up to 8 moments in story order, each
 * with a short caption. Only moments approved by moderation and consented for this audience at
 * upload. The order and captions come from a template; the API may let a model choose and order
 * them (`aiEdited`). A model never generates people, faces or voices.
 */
export const FanRecap = z.object({
  audience: z.enum(['artist', 'festival']),
  artistId: Id.nullable(),
  title: z.string(),
  tagline: z.string(),
  moments: z.array(UgcMoment.extend({ caption: z.string() })).max(8),
  /** Every moment this audience may use, before the pick of 8. */
  shared: z.number().int().nonnegative(),
  aiEdited: z.boolean(),
  /** A generated abstract background for the first card (no people), when a provider made one. */
  titleCard: z.object({ url: z.url() }).nullable(),
});
export type FanRecap = z.infer<typeof FanRecap>;

// ─── The brand's campaign assistant (F17) ──────────────────────────────────

/** One proposed quest: every field of the editor's form, for the brand that proposes it. */
export const CampaignDraft = CreateQuestRequest.omit({ brandId: true });
export type CampaignDraft = z.infer<typeof CampaignDraft>;

/** POST /api/brands/{brandId}/campaign-proposals: the brand's objective, in its own words. */
export const CampaignObjectiveRequest = z.object({ objective: z.string().trim().min(10).max(400) });
export type CampaignObjectiveRequest = z.infer<typeof CampaignObjectiveRequest>;

/** The simulator's estimate for one proposal: the brand's visits in the simulated evening, with and without it. */
export const CampaignEstimate = z.object({
  label: z.literal('SIMULATION'),
  from: IsoDateTime,
  to: IsoDateTime,
  /** People × the brand's stands visited in the evening, with the proposed quest live. */
  brandVisits: z.number().int().nonnegative(),
  /** brandVisits minus the same run without the quest; can be 0. */
  extraVisits: z.number().int(),
});
export type CampaignEstimate = z.infer<typeof CampaignEstimate>;

/** A proposal waits for the organizer, who approves it (it becomes a quest) or dismisses it. Nothing publishes itself. */
export const CampaignProposal = z.object({
  id: Id,
  brandId: Id,
  objective: z.string(),
  /** `ai`: a model's draft that passed the checks; `template`: drafted from the brand's category without a model; `brand`: the brand filled in the form. */
  source: z.enum(['ai', 'template', 'brand']),
  draft: CampaignDraft,
  /** The rules it breaks (zone, station, reward stock, age, window); a proposal with any cannot be approved. */
  problems: z.array(z.string()),
  estimate: CampaignEstimate,
  status: z.enum(['proposed', 'approved', 'dismissed']),
  /** The quest an approval created. */
  questId: Id.nullable(),
  proposedAt: IsoDateTime,
});
export type CampaignProposal = z.infer<typeof CampaignProposal>;
/** The brand's proposals, newest first; the organizer's list holds the ones still waiting. */
export const CampaignProposalsResponse = z.array(CampaignProposal);
export type CampaignProposalsResponse = z.infer<typeof CampaignProposalsResponse>;
