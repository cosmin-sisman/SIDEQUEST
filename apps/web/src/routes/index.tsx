import { createFileRoute, redirect } from '@tanstack/react-router'
import { getFan } from '@/session'
import { surface } from '@/surface'

/** `/` has no screen: a fan with a session goes to Now, anyone else signs in. The team's address opens the team's door. */
export const Route = createFileRoute('/')({
  beforeLoad: () => {
    if (surface === 'admin') throw redirect({ to: '/signin', replace: true })
    throw redirect({ to: getFan() ? '/now' : '/login', replace: true })
  },
})
