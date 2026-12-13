import { createFileRoute, redirect } from '@tanstack/react-router'
import { getFan } from '@/session'
import { surface } from '@/surface'

/**
 * `/` has no screen: a fan with a session goes to Now. A visitor without one opens the Full app
 * design at /app on the public demo, and signs in on the live fans' address. The team's address
 * opens the team's door.
 */
export const Route = createFileRoute('/')({
  beforeLoad: () => {
    if (surface === 'admin') throw redirect({ to: '/signin', replace: true })
    if (getFan()) throw redirect({ to: '/now', replace: true })
    throw redirect({ to: surface ? '/login' : '/app', replace: true })
  },
})
