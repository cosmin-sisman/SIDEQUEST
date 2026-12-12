// The three acts of a festival, as festival times: what the clock jumps to when the demo (or the
// organizer) moves from one to the next.
import type { Festival, JourneyPhase } from '@sidequest/contracts'

const DAY = 24 * 60 * 60_000

export const ACTS = ['before', 'live', 'after'] as const satisfies readonly JourneyPhase[]

export function actTime(festival: Festival, act: JourneyPhase): string {
  if (act === 'live') return festival.demoOpensAt
  const offset = festival.demoOpensAt.slice(19)
  const at = (day: string, hhmm: string) => Date.parse(`${day}T${hhmm}:00${offset}`)
  // Four evenings before the first day, or the late morning after the last one.
  const ms = act === 'before' ? at(festival.days[0]!, '18:00') - 4 * DAY : at(festival.days.at(-1)!, '11:00') + DAY
  return new Date(ms).toISOString()
}
