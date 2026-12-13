import { createFileRoute } from '@tanstack/react-router'
import { PaperLayout } from '@/layouts/PaperLayout'
import { keepOn } from '@/surface'

/** Staff dashboards on paper, with the header. Each screen asks for its own staff key. */
export const Route = createFileRoute('/_staff')({
  beforeLoad: ({ location }) => keepOn('admin', location),
  component: () => <PaperLayout />,
})
