import { createFileRoute, redirect } from '@tanstack/react-router'
import { NightLayout } from '@/layouts/NightLayout'
import { getFan } from '@/session'
import { keepOn } from '@/surface'

/** The fan screens with the tab bar. A visitor without a session goes to /login. */
export const Route = createFileRoute('/_fan')({
  beforeLoad: ({ location }) => {
    keepOn('fan', location)
    const fan = getFan()
    if (!fan) throw redirect({ to: '/login', replace: true })
    return { fan }
  },
  component: () => <NightLayout tabs />,
})
