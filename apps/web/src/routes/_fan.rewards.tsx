import { createFileRoute } from '@tanstack/react-router'
import { Placeholder } from '@/components/Placeholder'

export const Route = createFileRoute('/_fan/rewards')({
  component: RewardsScreen,
})

function RewardsScreen() {
  return <Placeholder title="Rewards" slice="Check-in" />
}
