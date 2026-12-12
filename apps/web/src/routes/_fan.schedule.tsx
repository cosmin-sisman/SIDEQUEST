import { createFileRoute } from '@tanstack/react-router'
import { Placeholder } from '@/components/Placeholder'

export const Route = createFileRoute('/_fan/schedule')({
  component: ScheduleScreen,
})

function ScheduleScreen() {
  return <Placeholder title="Schedule" slice="Now" />
}
