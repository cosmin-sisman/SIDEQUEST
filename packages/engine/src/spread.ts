/**
 * What it takes to reopen a full zone (console simulation). Pure arithmetic over the zones'
 * capacities: how many people have to leave the full zones, and where the free room is.
 */
import { CROWD_THRESHOLDS } from './crowd';

export interface SpreadZone {
  zoneId: string;
  capacity: number;
  rho: number;
}

export interface Spread {
  /** People who have to walk away for every full zone to reopen. */
  people: number;
  /** "1 in N" people of the full zones; `null` when no zone is full or there is no room elsewhere. */
  oneIn: number | null;
  /** The density of every zone after they moved. */
  rhoAfter: Record<string, number>;
}

/** A reopened zone lands here, a little under the pause threshold, so it does not flicker. */
export const REOPEN_AT = 0.8;
/** Other zones take people only up to here: moving a crowd must not fill the next zone. */
export const FILL_UP_TO = 0.6;

export function spreadCrowd(zones: readonly SpreadZone[]): Spread {
  const full = zones.filter((z) => z.rho > CROWD_THRESHOLDS.pauseAbove);
  const rhoAfter = Object.fromEntries(zones.map((z) => [z.zoneId, z.rho]));
  const inFull = full.reduce((sum, z) => sum + z.rho * z.capacity, 0);
  const need = full.reduce((sum, z) => sum + (z.rho - REOPEN_AT) * z.capacity, 0);
  const room = zones.map((z) => ({ ...z, free: Math.max(0, (FILL_UP_TO - z.rho) * z.capacity) }));
  const free = room.reduce((sum, z) => sum + z.free, 0);
  if (full.length === 0 || free === 0) return { people: 0, oneIn: null, rhoAfter };

  const people = Math.min(need, free);
  for (const z of full) rhoAfter[z.zoneId] = z.rho - ((z.rho - REOPEN_AT) * people) / need;
  for (const z of room) if (z.free > 0) rhoAfter[z.zoneId] = z.rho + ((z.free / free) * people) / z.capacity;
  return { people: Math.round(people), oneIn: Math.max(1, Math.round(inFull / people)), rhoAfter };
}
