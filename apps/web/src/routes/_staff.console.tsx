import { createFileRoute } from '@tanstack/react-router'
import { Placeholder } from '@/components/Placeholder'

export const Route = createFileRoute('/_staff/console')({
  component: ConsoleScreen,
})

function ConsoleScreen() {
  return <Placeholder title="Console" slice="Console" />
}
