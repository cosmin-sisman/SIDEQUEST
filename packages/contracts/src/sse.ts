import { z } from 'zod';
import { Id, IsoDateTime } from './content';
import { Clock, PauseReason, ZoneDensity } from './api';

/**
 * Messages on the public stream `GET /api/events` (§13.1). Ids and public
 * values only: never a fan id, a nickname or a reward code.
 * On the wire each message is `id: <seq>`, `event: <type>`, `data: <JSON of data>`;
 * the client resumes with `Last-Event-ID`.
 */
const message = <T extends string, D extends z.ZodType>(type: T, data: D) =>
  z.object({
    /** The `seq` of the stored event behind it, for resume. */
    seq: z.number().int().nonnegative(),
    type: z.literal(type),
    data,
  });

/** All zones, every 60 s and after an override. */
export const DensityMessage = message('density', z.object({ zones: z.array(ZoneDensity) }));
export type DensityMessage = z.infer<typeof DensityMessage>;

/** A concert moved; clients refetch `GET /api/now`. */
export const SetChangedMessage = message(
  'set_changed',
  z.object({ concertId: Id, start: IsoDateTime, end: IsoDateTime }),
);
export type SetChangedMessage = z.infer<typeof SetChangedMessage>;

/** A quest paused or resumed. */
export const QuestPausedMessage = message(
  'quest_paused',
  z.object({ questId: Id, zoneId: Id, paused: z.boolean(), reason: PauseReason.nullable() }),
);
export type QuestPausedMessage = z.infer<typeof QuestPausedMessage>;

/** Someone checked in: for the brand panel and the console. No fan id. */
export const CheckinMessage = message(
  'checkin',
  z.object({ questId: Id, stationId: Id, zoneId: Id.nullable(), brandId: Id.nullable(), pointsAwarded: z.number().int().nonnegative() }),
);
export type CheckinMessage = z.infer<typeof CheckinMessage>;

/** A reward's stock changed (claimed or redeemed). No code. */
export const RewardMessage = message(
  'reward',
  z.object({ rewardId: Id, stockLeft: z.number().int().nonnegative() }),
);
export type RewardMessage = z.infer<typeof RewardMessage>;

/** The organizer set the clock; clients re-anchor festival time. */
export const ClockMessage = message('clock', Clock);
export type ClockMessage = z.infer<typeof ClockMessage>;

/** Places changed under a quest or zone limit (§7.5). */
export const PlacesMessage = message(
  'places',
  z.object({
    target: z.enum(['quest', 'zone']),
    id: Id,
    maxPeople: z.number().int().nonnegative().nullable(),
    free: z.number().int().nonnegative().nullable(),
  }),
);
export type PlacesMessage = z.infer<typeof PlacesMessage>;

/** Something moved on the fans' road (a crew, a meeting, a shared moment): clients refetch. */
export const JourneyMessage = message('journey', z.object({}));
export type JourneyMessage = z.infer<typeof JourneyMessage>;

export const SseMessage = z.discriminatedUnion('type', [
  DensityMessage,
  SetChangedMessage,
  QuestPausedMessage,
  CheckinMessage,
  RewardMessage,
  ClockMessage,
  PlacesMessage,
  JourneyMessage,
]);
export type SseMessage = z.infer<typeof SseMessage>;
export type SseType = SseMessage['type'];
