import { z } from 'zod';
import { Id, IsoDateTime } from './content';

// Messages from the festival to its fans (spec §10.6, §13.13), and the fan's own notification list.
// Brands and artists ask; only the festival sends.

/** What a fan can turn off. Safety messages have no topic: they always arrive. */
export const NotifyTopic = z.enum(['concerts', 'quests', 'people', 'news', 'brands']);
export type NotifyTopic = z.infer<typeof NotifyTopic>;

export const BroadcastKind = z.enum(['schedule_change', 'announcement', 'safety', 'brand', 'artist']);
export type BroadcastKind = z.infer<typeof BroadcastKind>;
/** The fans of an artist, the people in a zone now, or everyone. */
export const BroadcastAudience = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('artist_followers'), id: Id }),
  z.object({ kind: z.literal('zone'), id: Id }),
  z.object({ kind: z.literal('all') }),
]);
export type BroadcastAudience = z.infer<typeof BroadcastAudience>;

const Text = { title: z.string().trim().min(3).max(60), body: z.string().trim().max(160) };
export const BroadcastDraft = z.object({
  kind: BroadcastKind,
  ...Text,
  audience: BroadcastAudience,
  /** Opens when the fan taps the message. */
  questId: Id.nullable(),
  /** Also on the phone, outside the app, for fans who agreed to it. */
  push: z.boolean(),
  /** What made the app suggest it ("moved:<concert>:<start>"), so it is suggested once. */
  about: z.string().nullable(),
});
export type BroadcastDraft = z.infer<typeof BroadcastDraft>;

/** `confirmAll`: the second yes a message to everyone needs. */
export const SendBroadcastRequest = BroadcastDraft.extend({ confirmAll: z.boolean().optional() });
export type SendBroadcastRequest = z.infer<typeof SendBroadcastRequest>;
export const DecideBroadcastRequest = z.object({ approved: z.boolean(), reason: z.string().trim().max(200).optional(), confirmAll: z.boolean().optional() });
export type DecideBroadcastRequest = z.infer<typeof DecideBroadcastRequest>;
/** A brand writes to people near its stand or to everyone; an artist, always to their own fans. */
export const AskBroadcastRequest = z.object({ ...Text, audience: BroadcastAudience, questId: Id.nullable() });
export type AskBroadcastRequest = z.infer<typeof AskBroadcastRequest>;

/** Who would get a message now, before it is sent. */
export const BroadcastReach = z.object({
  /** People in the audience; `people` of them get it, the others are left out for the two reasons below. */
  audience: z.number().int(),
  people: z.number().int(),
  simulated: z.number().int(),
  /** Of those, with notifications on the phone. */
  phones: z.number().int(),
  turnedOff: z.number().int(),
  overLimit: z.number().int(),
  /** Quiet hours: it leaves only then. */
  waitsUntil: IsoDateTime.nullable(),
});
export type BroadcastReach = z.infer<typeof BroadcastReach>;

export const BroadcastStatus = z.enum(['waiting', 'rejected', 'sending', 'sent', 'stopped']);
export type BroadcastStatus = z.infer<typeof BroadcastStatus>;
export const BroadcastSender = z.object({ kind: z.enum(['festival', 'brand', 'artist']), id: Id.nullable() });
export type BroadcastSender = z.infer<typeof BroadcastSender>;
/** One line of the journal. Totals only, no names of fans. */
export const Broadcast = BroadcastDraft.extend({
  id: Id,
  from: BroadcastSender,
  /** The person who wrote it. */
  who: z.string(),
  /** Festival time. */
  at: IsoDateTime,
  status: BroadcastStatus,
  reason: z.string().nullable(),
  people: z.number().int(),
  delivered: z.number().int(),
  simulated: z.number().int(),
  phones: z.number().int(),
  opened: z.number().int(),
});
export type Broadcast = z.infer<typeof Broadcast>;

/** GET /api/org/broadcasts */
export const BroadcastBoard = z.object({
  broadcasts: z.array(Broadcast),
  /** Something just happened that fans would want to know; a person sends it. */
  suggestions: z.array(BroadcastDraft),
  fans: z.object({ total: z.number().int(), simulated: z.number().int(), phones: z.number().int() }),
  limits: z.object({ pushPerDay: z.number().int(), quietFromHour: z.number().int(), quietToHour: z.number().int() }),
  /** The festival turned notifications off: only safety messages leave. */
  on: z.boolean(),
});
export type BroadcastBoard = z.infer<typeof BroadcastBoard>;
/** GET /api/brands/{id}/broadcasts, GET /api/artists/{id}/broadcasts: what this partner asked for. */
export const PartnerBroadcasts = z.object({ broadcasts: z.array(Broadcast), audiences: z.array(BroadcastAudience) });
export type PartnerBroadcasts = z.infer<typeof PartnerBroadcasts>;

// ─── The fan's list ──────────────────────────────────────────────────────────

/** Where a tap leads. */
export const InboxLink = z.discriminatedUnion('to', [
  z.object({ to: z.literal('quest'), id: Id }),
  z.object({ to: z.enum(['now', 'schedule', 'people', 'map']) }),
]);
export type InboxLink = z.infer<typeof InboxLink>;
export const InboxItem = z.object({
  id: Id,
  topic: NotifyTopic.or(z.literal('safety')),
  /** "Schedule change", "From Pulse Drinks". */
  label: z.string(),
  title: z.string(),
  body: z.string(),
  at: IsoDateTime,
  link: InboxLink,
  unread: z.boolean(),
  /** May leave the app and show on the phone. */
  push: z.boolean(),
});
export type InboxItem = z.infer<typeof InboxItem>;
export const NotificationPrefs = z.object({ off: z.array(NotifyTopic), push: z.boolean() });
export type NotificationPrefs = z.infer<typeof NotificationPrefs>;
/** GET /api/me/notifications */
export const Inbox = z.object({ items: z.array(InboxItem), unread: z.number().int(), prefs: NotificationPrefs, festivalTime: IsoDateTime });
export type Inbox = z.infer<typeof Inbox>;
