import { createFileRoute } from '@tanstack/react-router'
import { NightLayout } from '@/layouts/NightLayout'

/** Fan screens on night without the tab bar: joining and the check-in link. */
export const Route = createFileRoute('/_bare')({
  component: () => <NightLayout />,
})
