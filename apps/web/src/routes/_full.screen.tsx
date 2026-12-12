import { createFileRoute } from '@tanstack/react-router'
import { Placeholder } from '@/components/Placeholder'

export const Route = createFileRoute('/_full/screen')({
  component: BigscreenScreen,
})

function BigscreenScreen() {
  return <Placeholder title="Big screen" slice="Later" />
}
