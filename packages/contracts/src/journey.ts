import { z } from 'zod';
import { Genre, Id, IsoDateTime } from './content';

// The fan's whole road: before the festival, live, and after it. One view per screen, built from
// the event log by the domain's `journey` slice.

/** Where the festival clock is: before the first day, during the festival, or after the last concert. */
export const JourneyPhase = z.enum(['before', 'live', 'after']);
export type JourneyPhase = z.infer<typeof JourneyPhase>;

/** The words a fan can pick for "how did it feel?". A fixed list: nothing to moderate. */
export const MOOD_WORDS = ['together', 'free', 'alive', 'surprised', 'understood', 'brave', 'calm', 'myself'] as const;
export const MoodWord = z.enum(MOOD_WORDS);
export type MoodWord = z.infer<typeof MoodWord>;

export const WordCount = z.object({ word: MoodWord, fans: z.number().int().nonnegative() });
export type WordCount = z.infer<typeof WordCount>;

/** A song the fan hears without a name. The name comes back only with the answer. */
export const BlindResult = z.object({
  artistId: Id,
  name: z.string(),
  genres: z.array(Genre),
  liked: z.boolean(),
  concertId: Id.nullable(),
  start: IsoDateTime.nullable(),
  stageName: z.string().nullable(),
});
export type BlindResult = z.infer<typeof BlindResult>;

export const CrewMember = z.object({
  nickname: z.string(),
  me: z.boolean(),
  zoneId: Id.nullable(),
  points: z.number().int().nonnegative(),
  simulated: z.boolean(),
});
export const CrewView = z.object({
  crewId: Id,
  name: z.string(),
  code: z.string(),
  members: z.array(CrewMember),
  points: z.number().int().nonnegative(),
});
export type CrewView = z.infer<typeof CrewView>;

/** Two fans who share a taste and do not know each other yet. */
export const MateView = z.object({
  status: z.enum(['idle', 'looking', 'paired', 'met']),
  pairId: Id.nullable(),
  nickname: z.string().nullable(),
  shared: z.array(Genre),
  zoneId: Id.nullable(),
  icebreaker: z.string().nullable(),
  /** Say it to the other person. */
  myCode: z.string().nullable(),
  /** Only for a simulated mate, so one person can demo the meeting. */
  demoCode: z.string().nullable(),
  simulated: z.boolean(),
  iKeep: z.boolean(),
  bothKeep: z.boolean(),
});
export type MateView = z.infer<typeof MateView>;

/** A shared moment: every phone lights up together. Times are real time, so every screen is in step. */
export const MomentView = z.object({
  momentId: Id,
  title: z.string(),
  startsAt: IsoDateTime,
  endsAt: IsoDateTime,
  joined: z.number().int().nonnegative(),
  fans: z.number().int().nonnegative(),
  simulated: z.number().int().nonnegative(),
  me: z.boolean(),
});
export type MomentView = z.infer<typeof MomentView>;

export const ChapterOption = z.object({
  id: Id,
  name: z.string(),
  when: z.string(),
  where: z.string(),
  tagline: z.string(),
  genres: z.array(Genre),
  /** The genres it shares with what the fan came for and with what they found this time. */
  cameFor: z.array(Genre),
  foundHere: z.array(Genre),
  picked: z.boolean(),
});
export type ChapterOption = z.infer<typeof ChapterOption>;

export const FoundArtist = z.object({ artistId: Id, name: z.string(), genres: z.array(Genre), how: z.enum(['heard', 'seen']) });
export type FoundArtist = z.infer<typeof FoundArtist>;

/** GET /api/me/journey */
export const JourneyView = z.object({
  phase: JourneyPhase,
  festivalTime: IsoDateTime,
  festivalName: z.string(),
  /** Whole days until the first day; 0 once it starts. */
  daysToGo: z.number().int().nonnegative(),
  /** What the fan came for, and the genres and artists they found on the way. */
  taste: z.object({ cameFor: z.array(Genre), foundGenres: z.array(Genre), foundArtists: z.array(FoundArtist) }),
  blind: z.object({ questId: Id, target: z.number().int(), points: z.number().int(), nextArtistId: Id.nullable(), results: z.array(BlindResult) }),
  dailyQuestId: Id.nullable(),
  crew: CrewView.nullable(),
  mate: MateView,
  moment: MomentView.nullable(),
  mood: z.object({ mine: z.array(MoodWord), everyone: z.array(WordCount) }),
  chapters: z.array(ChapterOption),
});
export type JourneyView = z.infer<typeof JourneyView>;

export const BlindRequest = z.object({ artistId: Id, liked: z.boolean() });
export type BlindRequest = z.infer<typeof BlindRequest>;
export const CreateCrewRequest = z.object({ name: z.string().trim().min(2).max(24) });
export type CreateCrewRequest = z.infer<typeof CreateCrewRequest>;
export const JoinCrewRequest = z.object({ code: z.string().trim().length(4) });
export type JoinCrewRequest = z.infer<typeof JoinCrewRequest>;
export const MeetMateRequest = z.object({ code: z.string().trim().length(3) });
export type MeetMateRequest = z.infer<typeof MeetMateRequest>;
export const MoodRequest = z.object({ words: z.array(MoodWord).min(1).max(3) });
export type MoodRequest = z.infer<typeof MoodRequest>;
export const ChapterRequest = z.object({ chapterId: Id });
export type ChapterRequest = z.infer<typeof ChapterRequest>;
export const MomentRequest = z.object({ title: z.string().trim().min(2).max(60) });
export type MomentRequest = z.infer<typeof MomentRequest>;

/** What a step of the journey earned: 0 when it completed no quest. */
export const JourneyStep = z.object({ pointsAwarded: z.number().int().nonnegative() });
export type JourneyStep = z.infer<typeof JourneyStep>;

/** GET /api/moment: public, for the big screen. Totals only. */
export const PublicMoment = z.object({ phase: JourneyPhase, moment: MomentView.nullable(), words: z.array(WordCount), simulatedFans: z.number().int().nonnegative() });
export type PublicMoment = z.infer<typeof PublicMoment>;

export const FeedItem = z.object({ seq: z.number().int(), at: IsoDateTime, kind: z.enum(['join', 'blind', 'crew', 'mate', 'checkin', 'reward', 'moment', 'mood', 'chapter']), text: z.string() });
export type FeedItem = z.infer<typeof FeedItem>;

/** GET /api/org/journey: the festival's road in totals. No names. */
export const OrgJourney = z.object({
  phase: JourneyPhase,
  festivalTime: IsoDateTime,
  daysToGo: z.number().int().nonnegative(),
  fans: z.object({ total: z.number().int(), simulated: z.number().int() }),
  before: z.object({
    tastes: z.array(z.object({ genre: Genre, fans: z.number().int() })),
    /** Blind listens per artist: who was liked before anybody knew the name. */
    artists: z.array(z.object({ artistId: Id, name: z.string(), heard: z.number().int(), liked: z.number().int(), scheduled: z.number().int() })),
    crews: z.number().int(),
    crewMembers: z.number().int(),
    storeVisits: z.number().int(),
  }),
  live: z.object({
    checkins: z.number().int(),
    pairs: z.number().int(),
    met: z.number().int(),
    moments: z.array(z.object({ momentId: Id, title: z.string(), joined: z.number().int() })),
    current: MomentView.nullable(),
  }),
  after: z.object({
    /** Fans who leave with at least one genre they did not pick at join. */
    discoverers: z.number().int(),
    foundGenres: z.array(z.object({ genre: Genre, fans: z.number().int() })),
    words: z.array(WordCount),
    kept: z.number().int(),
    chapters: z.array(z.object({ chapterId: Id, name: z.string(), fans: z.number().int() })),
  }),
  feed: z.array(FeedItem),
});
export type OrgJourney = z.infer<typeof OrgJourney>;

export const CrowdResponse = z.object({ added: z.number().int(), simulated: z.number().int() });
export type CrowdResponse = z.infer<typeof CrowdResponse>;
