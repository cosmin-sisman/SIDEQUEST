import { z } from 'zod';

/** Every id is a plain, non-empty string. */
export const Id = z.string().min(1);
export type Id = z.infer<typeof Id>;

/** An instant as ISO 8601 with an offset or `Z`, e.g. `2027-07-11T21:20:00+03:00`. */
export const IsoDateTime = z.iso.datetime({ offset: true });
export type IsoDateTime = z.infer<typeof IsoDateTime>;

/** A calendar day, `YYYY-MM-DD`. */
export const IsoDate = z.iso.date();
export type IsoDate = z.infer<typeof IsoDate>;

/** A duration in whole minutes. */
export const Minutes = z.number().int().nonnegative();
export type Minutes = z.infer<typeof Minutes>;

export const TimeWindow = z.object({ start: IsoDateTime, end: IsoDateTime });
export type TimeWindow = z.infer<typeof TimeWindow>;

/** A music genre tag, lowercase, e.g. `house`. */
export const Genre = z.string().min(1);
export type Genre = z.infer<typeof Genre>;

// §15, §13.2. Stages are zones (§7.5), so a stage points at its zone.
export const Zone = z.object({
  id: Id,
  name: z.string().min(1),
  /** People the zone holds; density ρ = people / capacity (§7.1). */
  capacity: z.number().int().positive(),
  /** The simulated density ρ the zone shows without an override (demo scenarios §1, e.g. 0.35). */
  baseRho: z.number().nonnegative(),
  /** Centre on the schematic map (a 1000 × 760 canvas, not to scale; demo scenarios §1.3). Optional: a zone without it is not drawn. */
  x: z.number().min(0).max(1000).optional(),
  y: z.number().min(0).max(760).optional(),
});
export type Zone = z.infer<typeof Zone>;

export const Stage = z.object({
  id: Id,
  name: z.string().min(1),
  zoneId: Id,
});
export type Stage = z.infer<typeof Stage>;

export const Brand = z.object({
  id: Id,
  name: z.string().min(1),
  /** Free text such as `drinks`, `food`, `telecom` (§13.2 `category`). */
  category: z.string().min(1),
  isAlcohol: z.boolean(),
  /**
   * Assumption: the brand's target check-ins per festival hour, the input of
   * `brand pace` in the planner score (§6.3). The specification names the
   * target but not where it lives.
   */
  targetCheckinsPerHour: z.number().nonnegative(),
});
export type Brand = z.infer<typeof Brand>;

/** A brand's tablet at a stand, showing the rotating QR (§8). */
export const Station = z.object({
  id: Id,
  name: z.string().min(1),
  /** `null` for a station in the city, off the festival map (a brand's store, for a quest before the festival). */
  zoneId: Id.nullable(),
  brandId: Id.nullable(),
});
export type Station = z.infer<typeof Station>;

/** Assumption: the specification keeps the artist as a name on the set; a separate record gives it an id for tastes and follows. */
export const Artist = z.object({
  id: Id,
  name: z.string().min(1),
  genres: z.array(Genre),
});
export type Artist = z.infer<typeof Artist>;

/** A set on a stage (§13.2 `sets`). */
export const Concert = z.object({
  id: Id,
  artistId: Id,
  stageId: Id,
  start: IsoDateTime,
  end: IsoDateTime,
  /** 0–1: how much of the festival the set draws; drives the simulated density (sets.csv `popularity`). */
  popularity: z.number().min(0).max(1),
});
export type Concert = z.infer<typeof Concert>;

export const QuestPhase = z.enum(['pre', 'festival', 'after']);
export type QuestPhase = z.infer<typeof QuestPhase>;

export const QuestType = z.enum([
  'visit',
  'digital',
  'photo',
  'music_discover',
  'music_nowplaying',
  'crew',
  'ugc',
]);
export type QuestType = z.infer<typeof QuestType>;

/** Where a quest happens: a festival zone, a place in the city before the festival (§13.3), or only in the app. */
export const QuestLocation = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('zone'), zoneId: Id }),
  z.object({ kind: z.literal('app') }),
  z.object({
    kind: z.literal('city'),
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
    address: z.string().min(1),
  }),
]);
export type QuestLocation = z.infer<typeof QuestLocation>;

export const VerificationMethod = z.enum([
  'rotating_qr',
  'answer',
  /** The fan taps "done" (`POST /api/quests/{id}/complete`). */
  'self',
  /** Completes by itself when the fan's schedule holds `verificationTarget` concerts. */
  'schedule',
  'photo_ai',
  'crew_qr',
  'ugc_review',
  /** Completes by itself when the fan does the step in the app (the journey slice). */
  'app',
]);
export type VerificationMethod = z.infer<typeof VerificationMethod>;

/** What a UGC quest asks for (F18, §9.4): a photo, or a clip of a few seconds. */
export const UgcKind = z.enum(['photo', 'clip']);
export type UgcKind = z.infer<typeof UgcKind>;

/**
 * A UGC quest's brief. The anchor is the quest's `stationId`: the fan must have checked in there
 * in the last 30 festival minutes. `minSec`/`maxSec` bound a clip; `null` for a photo.
 */
export const UgcSpec = z.object({
  kind: UgcKind,
  minSec: z.number().int().positive().nullable(),
  maxSec: z.number().int().positive().nullable(),
});
export type UgcSpec = z.infer<typeof UgcSpec>;

/** An object the recogniser found in a photo: its kind and how sure it is. A kind ("cup"), never a brand or a person. */
export const PhotoSeen = z.object({ label: z.string().min(1).max(40), score: z.number().min(0).max(1) });
export type PhotoSeen = z.infer<typeof PhotoSeen>;

/**
 * What a quest opens on the fan's phone. `map` and `ride` only open another app: the quest is still
 * proven at its station or by the fan. The others are the quest: doing them completes it.
 */
export const QuestAction = z.enum(['map', 'ride', 'calendar', 'wallet', 'music', 'cashless', 'share']);
export type QuestAction = z.infer<typeof QuestAction>;

/**
 * §13.3. The planner (§6) reads `location` (zone), `durationMin`, `points`,
 * `tags`, `window`, `stock`, and the brand's pace through `brandId`.
 */
export const Quest = z.object({
  id: Id,
  phase: QuestPhase,
  type: QuestType,
  brandId: Id.nullable(),
  /** Assumption: the taste bonus (§6.3) counts a favourite artist; this links the quest to one. */
  artistId: Id.nullable(),
  title: z.string().min(1),
  description: z.string(),
  location: QuestLocation,
  stationId: Id.nullable(),
  points: z.number().int().positive(),
  durationMin: Minutes,
  tags: z.array(Genre),
  window: TimeWindow.nullable(),
  /** Completions left; `null` means unlimited. */
  stock: z.number().int().nonnegative().nullable(),
  minAge: z.number().int().nonnegative(),
  verification: VerificationMethod,
  /** The number behind `schedule` (5 concerts); `null` for the other methods (§13.3 `verification.target`). */
  verificationTarget: z.number().int().positive().nullable(),
  chainId: Id.nullable(),
  /** A reward unlocked by this one quest (e.g. a free smoothie); chains unlock theirs through `Chain.rewardId`. */
  rewardId: Id.nullable(),
  /** Set by the organizer's quest editor (B5): a paused quest stays listed but cannot be started or done. */
  paused: z.boolean().optional(),
  /** On a `ugc_review` or `photo_ai` quest: what the fan uploads. */
  ugc: UgcSpec.optional(),
  /** Only on a `photo_ai` quest: the kinds of object that prove it, as the recogniser names them (COCO labels). */
  photoOf: z.array(z.string().min(1)).min(1).optional(),
  action: QuestAction.optional(),
  /** A crowd quest: it opens only while another zone is full, and only if its own zone has room. */
  whenCrowded: z.boolean().optional(),
  /** What a fan might say when this quest is the answer ("my phone is dying"), for the quest search. */
  asks: z.array(z.string().min(1)).optional(),
});
export type Quest = z.infer<typeof Quest>;

/** A prize (§5 F4). Small ones are claimed with a code; big ones go to a raffle. */
export const Reward = z.object({
  id: Id,
  name: z.string().min(1),
  description: z.string(),
  kind: z.enum(['claim', 'raffle']),
  /** Initial stock. */
  stock: z.number().int().nonnegative(),
  brandId: Id.nullable(),
});
export type Reward = z.infer<typeof Reward>;

/** A chain is complete when every quest with its `chainId` is completed; that unlocks its reward (SQ-401). */
export const Chain = z.object({
  id: Id,
  name: z.string().min(1),
  phase: QuestPhase,
  rewardId: Id,
});
export type Chain = z.infer<typeof Chain>;

/** Symmetric walking minutes between zones: `walkMinutes[a][b]` (§13.2 `walk_min`). */
export const WalkMinutes = z.record(Id, z.record(Id, Minutes));
export type WalkMinutes = z.infer<typeof WalkMinutes>;

/** A drawn alley between two zones on the schematic map; its minutes are walkMinutes[from][to]. */
export const Alley = z.object({ from: Id, to: Id });
export type Alley = z.infer<typeof Alley>;

/** Another festival of the season (invented): where a fan's road can go next. */
export const Chapter = z.object({
  id: Id,
  name: z.string().min(1),
  when: z.string().min(1),
  where: z.string().min(1),
  tagline: z.string(),
  genres: z.array(Genre),
});
export type Chapter = z.infer<typeof Chapter>;

/** Something to do after the festival. `title` may hold one {genre}, {artist}, {friend}, {crew} or {chapter}, filled from the fan's road. */
export const IdeaText = z.object({
  id: Id,
  title: z.string().min(1),
  text: z.string(),
  /** What it is about, for the model that matches it to the fan. */
  about: z.array(z.string().min(1)).min(1),
  /** The kinds of facts it was written for: the order without the model. */
  fits: z.array(z.string()),
  time: z.string(),
});
export const Idea = IdeaText;
export type Idea = z.infer<typeof Idea>;

/** The whole festival as content (§15) and as `GET /api/festival` returns it (§13.2). */
export const Festival = z.object({
  id: Id,
  name: z.string().min(1),
  /** IANA zone the festival's local times are shown in, e.g. `Europe/Bucharest`. Assumption. */
  timezone: z.string().min(1),
  days: z.array(IsoDate).min(1),
  /** The festival time the demo clock opens at, e.g. Saturday 21:20 (§12.3, §17). */
  demoOpensAt: IsoDateTime,
  zones: z.array(Zone),
  stages: z.array(Stage),
  stations: z.array(Station),
  brands: z.array(Brand),
  artists: z.array(Artist),
  concerts: z.array(Concert),
  quests: z.array(Quest),
  rewards: z.array(Reward),
  chains: z.array(Chain),
  walkMinutes: WalkMinutes,
  /** The alleys the map draws (demo scenarios §1.3). Optional: without it the map shows the zones only. */
  alleys: z.array(Alley).optional(),
  /** The next festivals of the season. Optional: without them the road ends here. */
  chapters: z.array(Chapter).optional(),
  /** What a fan can do after it. Optional. */
  ideas: z.array(Idea).optional(),
});
export type Festival = z.infer<typeof Festival>;
