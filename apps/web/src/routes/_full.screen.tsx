import { createFileRoute } from '@tanstack/react-router'
import { ResetDemo } from '@/components/ResetDemo'

export const Route = createFileRoute('/_full/screen')({
  component: BigscreenScreen,
})

/** The big screen is for later; until then /screen holds the demo controls. */
function BigscreenScreen() {
  return <ResetDemo />
}
