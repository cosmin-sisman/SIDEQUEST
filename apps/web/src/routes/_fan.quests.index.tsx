import { createFileRoute } from '@tanstack/react-router'
import { Placeholder } from '@/components/Placeholder'

export const Route = createFileRoute('/_fan/quests/')({
  component: QuestsScreen,
})

function QuestsScreen() {
  return <Placeholder title="Quests" slice="Now" />
}
