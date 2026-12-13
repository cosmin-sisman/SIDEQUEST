import { Link } from '@tanstack/react-router'
import type { AnchorHTMLAttributes } from 'react'
import { ROUTE_OF } from './registry'

type AnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>

/** A link to a screen under /app, by its address. */
export function ScreenLink({ slug, ...anchor }: { slug: string } & AnchorProps) {
  return slug ? <Link to="/app/$" params={{ _splat: slug }} {...anchor} /> : <Link to="/app" {...anchor} />
}

/**
 * A link from one view of the design to another, by the view's name. The phone view and the desktop
 * view of a screen share one address, so the link holds when the window changes size.
 */
export function A({ to, ...anchor }: { to: string } & AnchorProps) {
  return <ScreenLink slug={ROUTE_OF[to] ?? ''} {...anchor} />
}
