// The browser session: the fan who joined, and the staff access key per role.
// Staff keys live in sessionStorage: one per tab, so each tab can be the console or a station
// tablet. A reload keeps them; a new tab starts without one.
//
// The fan depends on the mode. In mock mode it is per tab too, so one browser can play several
// fans. Against the API it is in localStorage: the phone's camera opens a station's QR in a new
// tab, and the check-in there must belong to the fan who already joined.

export interface FanSession {
  id: string
  nickname: string
  token: string
}

export type StaffRole = 'station' | 'organizer' | 'brand' | 'artist'

const FAN_KEY = 'sq-fan'
// Read from the env, not from api/client, which imports this file.
const fanStore = (): Storage => (import.meta.env.VITE_API_MODE === 'http' ? localStorage : sessionStorage)
const staffKey = (role: StaffRole) => `sq-staff:${role}`

export function getFan(): FanSession | null {
  const raw = fanStore().getItem(FAN_KEY)
  if (!raw) return null
  try {
    const fan = JSON.parse(raw) as Partial<FanSession>
    return fan.id && fan.nickname && fan.token ? (fan as FanSession) : null
  } catch {
    return null
  }
}

export function setFan(fan: FanSession): void {
  fanStore().setItem(FAN_KEY, JSON.stringify(fan))
}

export function clearFan(): void {
  fanStore().removeItem(FAN_KEY)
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
