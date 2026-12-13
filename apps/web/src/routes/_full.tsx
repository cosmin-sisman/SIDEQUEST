import { createFileRoute } from '@tanstack/react-router'
import { PaperLayout } from '@/layouts/PaperLayout'
import { keepOn } from '@/surface'

/** Full-screen paper: the station tablet and the big screen. */
export const Route = createFileRoute('/_full')({
  beforeLoad: ({ location }) => keepOn('admin', location),
  component: () => <PaperLayout fullScreen />,
})
