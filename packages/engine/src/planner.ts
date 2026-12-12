/**
 * The adaptive planner (specification §6): from the quests a fan can do now, the three
 * worth doing that still leave time to reach the next set. Deterministic and pure.
 */
import { crowdLevel, type CrowdLevel } from './crowd';

/** Walking minutes between zones: `walk[a][b]`. A pair may be given in one direction only. */
export type WalkMatrix = Readonly<Record<string, Readonly<Record<string, number>>>>;

export interface PlannerFan {
  zoneId: string;
  genres: readonly string[];
  /** Ids of the fan's favorite artists and brands. */
  favoriteIds: readonly string[];
}

export interface PlannerSet {
  setId: string;
  /** The zone of the stage (every stage is a zone, §7.5). */
  stageZoneId: string;
  startMs: number;
}

export interface PlannerQuest {
  questId: string;
  zoneId: string;
  points: number;
  durationMin: number;
  tags: readonly string[];
  brandId?: string;
  artistId?: string;
  /** The quest is offered from this moment on (inclusive). */
  windowStartMs?: number;
  /** The quest is offered until this moment (exclusive). */
  windowEndMs?: number;
  /** The brand's visits against its target so far. Without it the pace factor is 1. */
  pace?: { targetVisitsSoFar: number; actualVisits: number };
  /** The brand's category (`food`, `drinks`, `merch`, …), for an intent's `wants`. */
  category?: string;
}

/** What a fan can ask for (§13.8 `wants`). */
export type IntentWant = 'food' | 'drink' | 'merch' | 'artist' | 'quiet';

/**
 * The fan's constraints from the copilot (§11.1). They only filter: the score, the order and
 * the reasons are the planner's own. Without an intent the plan is exactly as before.
 */
export interface PlannerIntent {
  /** Minutes the fan has: the walk, the quest and, with a set, the walk on and the buffer fit in them. */
  minutes?: number;
  /** Keep the quests matching any of these. */
  wants?: readonly IntentWant[];
  /** Plan around this set (it must be in `sets`) instead of the next one. */
  mustAttendSetId?: string;
  /** Keep the quests at most this many minutes' walk away. */
  maxWalkMin?: number;
}

/** The brand categories each want matches. */
const WANT_CATEGORY: Partial<Record<IntentWant, string>> = { food: 'food', drink: 'drinks', merch: 'merch' };

export interface PlannerInput {
  /** The app clock, in epoch milliseconds. */
  nowMs: number;
  fan: PlannerFan;
  /** The sets the fan marked in their schedule, in any order. */
  sets: readonly PlannerSet[];
  /** The quests the fan can still do (not done, in stock, not paused by the organizer). */
  quests: readonly PlannerQuest[];
  /** Density per zone, 0–1 and above. A zone with no reading pays single points and stays open. */
  densityByZone: Readonly<Record<string, number>>;
  walk: WalkMatrix;
  intent?: PlannerIntent;
}

/** Why a quest is recommended. The web turns a code and its numbers into copy. */
export type PlanReason =
  | { code: 'fits_before_set'; setId: string; walkToStageMin: number; slackMin: number }
  | { code: 'double_points'; multiplier: number }
  | { code: 'matches_genre'; genres: string[] }
  | { code: 'favorite'; id: string }
  | { code: 'near_you'; walkMin: number };

export interface PlannedQuest {
  questId: string;
  zoneId: string;
  points: number;
  multiplier: number;
  /** `points × multiplier`: what the fan sees and earns. */
  pointsShown: number;
  /** Walking minutes from the fan's zone to the quest's zone. */
  walkMin: number;
  /** Spare minutes before the next set starts; `null` when there is no next set. */
  slackMin: number | null;
  score: number;
  /** One to three reasons. */
  reasons: PlanReason[];
}

export interface PausedQuest {
  questId: string;
  zoneId: string;
  reason: 'zone_full';
}

export interface Plan {
  /** The fan's next set within the lookahead, with the walk to its stage; `null` when none. */
  nextSet: (PlannerSet & { walkMin: number }) | null;
  /** At most three quests, best score first. */
  items: PlannedQuest[];
  paused: PausedQuest[];
}

export type PlanResult =
  | { ok: true; plan: Plan }
  | { ok: false; error: { code: 'unknown_walk'; from: string; to: string } };

/** The weights of §6.2 and §6.3. A starting point; the simulator calibrates them. */
export const PLANNER_WEIGHTS = {
  lookaheadMin: 120,
  bufferMin: 10,
  tasteBase: 0.6,
  tasteWeight: 0.4,
  favoriteBonus: 0.5,
  detourPenaltyPerMin: 2,
  paceMin: 0.8,
  paceMax: 1.5,
  maxItems: 3,
  maxReasons: 3,
} as const;

const MS_PER_MIN = 60_000;
const OPEN_ZONE: CrowdLevel = { multiplier: 1, paused: false };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** The fan's genres that the quest is tagged with, and their Jaccard overlap. */
function genreOverlap(genres: readonly string[], tags: readonly string[]) {
  const mine = new Set(genres);
  const theirs = new Set(tags);
  const shared = [...theirs].filter((tag) => mine.has(tag));
  const union = mine.size + theirs.size - shared.length;
  return { shared, jaccard: union === 0 ? 0 : shared.length / union };
}

/** Whether a quest meets the fan's constraints; `onwardMin` is the walk on to the set plus the buffer (0 with no set). */
function fitsIntent(intent: PlannerIntent, quest: PlannerQuest, crowd: CrowdLevel, toQuest: number, onwardMin: number): boolean {
  if (intent.maxWalkMin !== undefined && toQuest > intent.maxWalkMin) return false;
  if (intent.minutes !== undefined && toQuest + quest.durationMin + onwardMin > intent.minutes) return false;
  if (!intent.wants || intent.wants.length === 0) return true;
  return intent.wants.some((want) =>
    want === 'artist' ? quest.artistId !== undefined : want === 'quiet' ? crowd.multiplier > 1 : quest.category === WANT_CATEGORY[want],
  );
}

export function planNow(input: PlannerInput): PlanResult {
  const { nowMs, fan, densityByZone, walk } = input;
  const w = PLANNER_WEIGHTS;

  let unknownWalk: { from: string; to: string } | undefined;
  const walkMin = (from: string, to: string): number => {
    if (from === to) return 0;
    const minutes = walk[from]?.[to] ?? walk[to]?.[from];
    if (minutes === undefined) {
      unknownWalk ??= { from, to };
      return 0;
    }
    return minutes;
  };

  const intent = input.intent;
  const chosen = intent?.mustAttendSetId ? input.sets.find((set) => set.setId === intent.mustAttendSetId && set.startMs > nowMs) : undefined;
  const next =
    chosen ??
    input.sets
      .filter((set) => set.startMs > nowMs && set.startMs <= nowMs + w.lookaheadMin * MS_PER_MIN)
      .reduce<PlannerSet | undefined>((best, set) => (best && best.startMs <= set.startMs ? best : set), undefined);
  const destination = next?.stageZoneId ?? fan.zoneId;
  const toDestination = walkMin(fan.zoneId, destination);
  const favorites = new Set(fan.favoriteIds);

  const paused: PausedQuest[] = [];
  const candidates: PlannedQuest[] = [];
  const brandOf = new Map<string, string | undefined>();

  for (const quest of input.quests) {
    if (quest.windowStartMs !== undefined && nowMs < quest.windowStartMs) continue;
    if (quest.windowEndMs !== undefined && nowMs >= quest.windowEndMs) continue;

    const density = densityByZone[quest.zoneId];
    const crowd = density === undefined ? OPEN_ZONE : crowdLevel(density);
    if (crowd.paused) {
      paused.push({ questId: quest.questId, zoneId: quest.zoneId, reason: 'zone_full' });
      continue;
    }

    const toQuest = walkMin(fan.zoneId, quest.zoneId);
    const onward = walkMin(quest.zoneId, destination);
    const slackMin = next
      ? (next.startMs - nowMs) / MS_PER_MIN - toQuest - quest.durationMin - onward - w.bufferMin
      : null;
    if (slackMin !== null && slackMin < 0) continue;
    if (intent && !fitsIntent(intent, quest, crowd, toQuest, next ? onward + w.bufferMin : 0)) continue;

    const { shared, jaccard } = genreOverlap(fan.genres, quest.tags);
    const favoriteId = [quest.artistId, quest.brandId].find((id) => id !== undefined && favorites.has(id));
    const taste = clamp(jaccard + (favoriteId === undefined ? 0 : w.favoriteBonus), 0, 1);
    const pace = quest.pace
      ? clamp(quest.pace.targetVisitsSoFar / Math.max(quest.pace.actualVisits, 1), w.paceMin, w.paceMax)
      : 1;
    const detourMin = toQuest + onward - toDestination;
    const score =
      quest.points * crowd.multiplier * pace * (w.tasteBase + w.tasteWeight * taste) -
      w.detourPenaltyPerMin * detourMin;

    const reasons: PlanReason[] = [];
    if (next && slackMin !== null) {
      reasons.push({ code: 'fits_before_set', setId: next.setId, walkToStageMin: onward, slackMin });
    }
    if (crowd.multiplier > 1) reasons.push({ code: 'double_points', multiplier: crowd.multiplier });
    if (shared.length > 0) reasons.push({ code: 'matches_genre', genres: shared });
    if (favoriteId !== undefined) reasons.push({ code: 'favorite', id: favoriteId });
    if (reasons.length === 0) reasons.push({ code: 'near_you', walkMin: toQuest });

    brandOf.set(quest.questId, quest.brandId);
    candidates.push({
      questId: quest.questId,
      zoneId: quest.zoneId,
      points: quest.points,
      multiplier: crowd.multiplier,
      pointsShown: quest.points * crowd.multiplier,
      walkMin: toQuest,
      slackMin,
      score,
      reasons: reasons.slice(0, w.maxReasons),
    });
  }

  if (unknownWalk) return { ok: false, error: { code: 'unknown_walk', ...unknownWalk } };

  // Best score first; equal scores by quest id, so the same input always gives the same list.
  candidates.sort((a, b) => b.score - a.score || (a.questId < b.questId ? -1 : a.questId > b.questId ? 1 : 0));

  const items: PlannedQuest[] = [];
  const brandsTaken = new Set<string>();
  for (const candidate of candidates) {
    if (items.length === w.maxItems) break;
    const brandId = brandOf.get(candidate.questId);
    if (brandId !== undefined) {
      if (brandsTaken.has(brandId)) continue;
      brandsTaken.add(brandId);
    }
    items.push(candidate);
  }

  return {
    ok: true,
    plan: { nextSet: next ? { ...next, walkMin: toDestination } : null, items, paused },
  };
}
