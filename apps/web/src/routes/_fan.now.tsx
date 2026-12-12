import { createFileRoute } from '@tanstack/react-router'
import { Placeholder } from '@/components/Placeholder'

export const Route = createFileRoute('/_fan/now')({
  component: NowScreen,
})

function NowScreen() {
  return <Placeholder title="Now" slice="Now" />
}
