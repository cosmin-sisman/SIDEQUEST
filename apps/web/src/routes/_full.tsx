import { createFileRoute } from '@tanstack/react-router'
import { PaperLayout } from '@/layouts/PaperLayout'

/** Full-screen paper: the station tablet and the big screen. */
export const Route = createFileRoute('/_full')({
  component: () => <PaperLayout fullScreen />,
})
