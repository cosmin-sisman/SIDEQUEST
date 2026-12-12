// Festival-time helpers. Times are shown in the festival's own time zone, whatever the
// browser's is, so a console abroad still reads the stage times.

import type { Festival } from '@sidequest/contracts'

export function formatTime(iso: string | number, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).format(new Date(iso))
}

export function formatDayTime(iso: string | number, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone, weekday: 'short', hour: '2-digit', minute: '2-digit' }).format(
    new Date(iso),
  )
}

/**
 * `hh:mm` on the day the demo opens, with the demo's UTC offset, such as Sat 18:00 for
 * Aurora (demoOpensAt 2027-07-10T21:20:00+03:00 → 2027-07-10T18:00:00+03:00).
 */
export function onDemoDay(festival: Festival, hhmm: string): string {
  const day = festival.demoOpensAt.slice(0, 10)
  const offset = festival.demoOpensAt.slice(19).replace(/^\.\d+/, '') || 'Z'
  return `${day}T${hhmm}:00${offset}`
}

export const MINUTE_MS = 60_000

/** Shift an ISO time by whole minutes, keeping it in UTC form. */
export const addMinutes = (iso: string, minutes: number) => new Date(Date.parse(iso) + minutes * MINUTE_MS).toISOString()
