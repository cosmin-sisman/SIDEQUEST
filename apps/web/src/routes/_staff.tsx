import { createFileRoute } from '@tanstack/react-router'
import { PaperLayout } from '@/layouts/PaperLayout'

/** Staff dashboards on paper, with the header. Each screen asks for its own staff key. */
export const Route = createFileRoute('/_staff')({
  component: () => <PaperLayout />,
})
