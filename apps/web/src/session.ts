// The browser session: the fan who joined, and the staff access key per role.
// Both live in localStorage, so a reload or a new tab keeps them.

export interface FanSession {
  id: string
  nickname: string
  token: string
}

export type StaffRole = 'station' | 'organizer' | 'brand'

const FAN_KEY = 'sq-fan'
const staffKey = (role: StaffRole) => `sq-staff:${role}`

export function getFan(): FanSession | null {
  const raw = localStorage.getItem(FAN_KEY)
  if (!raw) return null
  try {
    const fan = JSON.parse(raw) as Partial<FanSession>
    return fan.id && fan.nickname && fan.token ? (fan as FanSession) : null
  } catch {
    return null
  }
}

export function setFan(fan: FanSession): void {
  localStorage.setItem(FAN_KEY, JSON.stringify(fan))
}

export function clearFan(): void {
  localStorage.removeItem(FAN_KEY)
}

export function getStaffKey(role: StaffRole): string | null {
  return localStorage.getItem(staffKey(role))
}

export function setStaffKey(role: StaffRole, key: string): void {
  localStorage.setItem(staffKey(role), key)
}

export function clearStaffKey(role: StaffRole): void {
  localStorage.removeItem(staffKey(role))
}
