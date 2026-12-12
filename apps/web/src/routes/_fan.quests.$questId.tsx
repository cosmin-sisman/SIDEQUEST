import { createFileRoute } from '@tanstack/react-router'
import { Placeholder } from '@/components/Placeholder'

export const Route = createFileRoute('/_fan/quests/$questId')({
  component: QuestScreen,
})

function QuestScreen() {
  const { questId } = Route.useParams()
  return <Placeholder title="Quest" slice="Now" detail={`questId: ${questId}`} />
}
