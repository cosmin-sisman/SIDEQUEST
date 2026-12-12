import { createFileRoute } from '@tanstack/react-router'
import { Placeholder } from '@/components/Placeholder'

export const Route = createFileRoute('/_bare/join')({
  component: JoinScreen,
})

function JoinScreen() {
  return <Placeholder title="Join" slice="Now" />
}
