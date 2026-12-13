// The browser session: the fan who joined, the staff account, and the staff access key per role.
// They live in sessionStorage: one session per tab, so each tab can be another fan, the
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

/** `frame`: the demo stage asks who is on one of its phones. */
export function getFan(frame?: string): FanSession | null {
  const raw = sessionStorage.getItem(fanKey(frame === undefined ? undefined : slotOf(frame)))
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

/** The demo stage's staff pane keeps its own account, so it can change person without signing the stage itself in. */
export const STAFF_FRAME = 'sq-staff'
const accountKey = (frame = window.name) => `sq-account${frame === STAFF_FRAME ? ':pane' : ''}`

/** The signed-in account's session token (accounts and roles: spec §10.5). */
export const getAccount = () => sessionStorage.getItem(accountKey())
const accountListeners = new Set<() => void>()
/** Tells the header and the screens that somebody else is signed in. */
export function onAccountChange(listener: () => void): () => void {
  accountListeners.add(listener)
  return () => accountListeners.delete(listener)
}
export function setAccount(token: string, frame?: string): void {
  sessionStorage.setItem(accountKey(frame), token)
  for (const listener of accountListeners) listener()
}
export function clearAccount(frame?: string): void {
  sessionStorage.removeItem(accountKey(frame))
  for (const listener of accountListeners) listener()
}

/** What a staff request is signed with: the account, else this tab's key for the role. */
export function getStaffKey(role: StaffRole): string | null {
  return getAccount() ?? sessionStorage.getItem(staffKey(role))
}

export function setStaffKey(role: StaffRole, key: string): void {
  sessionStorage.setItem(staffKey(role), key)
}

export function clearStaffKey(role: StaffRole): void {
  sessionStorage.removeItem(staffKey(role))
}
