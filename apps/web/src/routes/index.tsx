import { createFileRoute, redirect } from '@tanstack/react-router'
import { getFan } from '@/session'

/** `/` has no screen: a fan with a session goes to Now, anyone else to Join. */
export const Route = createFileRoute('/')({
  beforeLoad: () => {
    throw redirect({ to: getFan() ? '/now' : '/join', replace: true })
  },
})
