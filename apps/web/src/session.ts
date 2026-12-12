// The browser session: the fan who joined, and the staff access key per role.
// Both live in sessionStorage: one session per tab, so each tab can be another fan, the
// console or a station tablet. A reload keeps it; a new tab starts without one.

export interface FanSession {
  id: string
  nickname: string
  token: string
}

export type StaffRole = 'station' | 'organizer' | 'brand' | 'artist'

/**
 * The demo stage shows several phones in one tab (`/demo`), and frames of a tab share its
 * sessionStorage: a frame named `sq-fan-<slot>` keeps its own fan.
 */
export const FRAME_PREFIX = 'sq-fan-'
const slotOf = (frame: string) => (frame.startsWith(FRAME_PREFIX) ? `:${frame.slice(FRAME_PREFIX.length)}` : '')
const fanKey = (slot = slotOf(window.name)) => `sq-fan${slot}`
const staffKey = (role: StaffRole) => `sq-staff:${role}`

export function getFan(): FanSession | null {
  const raw = sessionStorage.getItem(fanKey())
  if (!raw) return null
  try {
    const fan = JSON.parse(raw) as Partial<FanSession>
    return fan.id && fan.nickname && fan.token ? (fan as FanSession) : null
  } catch {
    return null
  }
}

/** `frame`: the demo stage signs a fan in for one of its phones. */
export function setFan(fan: FanSession, frame?: string): void {
  sessionStorage.setItem(fanKey(frame === undefined ? undefined : slotOf(frame)), JSON.stringify(fan))
}

export function clearFan(): void {
  sessionStorage.removeItem(fanKey())
}

export function getStaffKey(role: StaffRole): string | null {
  return sessionStorage.getItem(staffKey(role))
}

export function setStaffKey(role: StaffRole, key: string): void {
  sessionStorage.setItem(staffKey(role), key)
}

export function clearStaffKey(role: StaffRole): void {
  sessionStorage.removeItem(staffKey(role))
}
