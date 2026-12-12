// The browser session: the fan who joined, and the staff access key per role.
// Both live in sessionStorage: one session per tab, so each tab can be another fan, the
// console or a station tablet. A reload keeps it; a new tab starts without one.

export interface FanSession {
  id: string
  nickname: string
  token: string
}

export type StaffRole = 'station' | 'organizer' | 'brand' | 'artist'

const FAN_KEY = 'sq-fan'
const staffKey = (role: StaffRole) => `sq-staff:${role}`

export function getFan(): FanSession | null {
  const raw = sessionStorage.getItem(FAN_KEY)
  if (!raw) return null
  try {
    const fan = JSON.parse(raw) as Partial<FanSession>
    return fan.id && fan.nickname && fan.token ? (fan as FanSession) : null
  } catch {
    return null
  }
}

export function setFan(fan: FanSession): void {
  sessionStorage.setItem(FAN_KEY, JSON.stringify(fan))
}

export function clearFan(): void {
  sessionStorage.removeItem(FAN_KEY)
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
