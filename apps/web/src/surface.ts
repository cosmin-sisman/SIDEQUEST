// Where this build is served. The live app has two addresses over one server: the fans' app and the
// team's. Each opens only its own screens and sends the rest to the other address. Without a
// surface (development, the public demo) one address holds everything.
import { redirect } from '@tanstack/react-router'

type Surface = 'fan' | 'admin'
const { VITE_SURFACE, VITE_FAN_URL, VITE_ADMIN_URL } = import.meta.env

export const surface: Surface | null = VITE_SURFACE === 'fan' || VITE_SURFACE === 'admin' ? VITE_SURFACE : null
const origins: Record<Surface, string> = { fan: VITE_FAN_URL || window.location.origin, admin: VITE_ADMIN_URL || window.location.origin }

/** A fan's address: what a QR code on the team's screen has to open. */
export const fanUrl = (path: string) => `${surface ? origins.fan : window.location.origin}${path}`

/** For a layout's `beforeLoad`: its screens open on `home` only. */
export function keepOn(home: Surface, { href }: { href: string }): void {
  if (surface && surface !== home) throw redirect({ href: `${origins[home]}${href}`, reloadDocument: true })
}
