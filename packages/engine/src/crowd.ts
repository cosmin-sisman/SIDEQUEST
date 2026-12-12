/**
 * Crowd thresholds (specification §7.2, §6.3).
 * Density is people estimated in a zone divided by the zone's capacity.
 */
export const CROWD_THRESHOLDS = {
  /** Below this density a zone pays double points. Exactly this value pays single. */
  doublePointsBelow: 0.4,
  /** Above this density the zone's quests pause. Exactly this value stays open. */
  pauseAbove: 0.85,
} as const;

export interface CrowdLevel {
  /** What a quest's points are multiplied by in this zone. */
  multiplier: 1 | 2;
  /** True when the zone's quests are paused ("full now, come back later"). */
  paused: boolean;
}

export function crowdLevel(density: number): CrowdLevel {
  if (density > CROWD_THRESHOLDS.pauseAbove) return { multiplier: 1, paused: true };
  if (density < CROWD_THRESHOLDS.doublePointsBelow) return { multiplier: 2, paused: false };
  return { multiplier: 1, paused: false };
}
