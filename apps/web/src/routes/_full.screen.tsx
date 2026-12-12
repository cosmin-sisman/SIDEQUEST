import { createFileRoute } from '@tanstack/react-router'
import { ResetDemo } from '@/components/ResetDemo'
import { JoinQr } from '@/screen/JoinQr'

export const Route = createFileRoute('/_full/screen')({
  component: BigscreenScreen,
})

/** The big screen (demo minute 0:00): the join QR fills the view; the demo controls sit below it. */
function BigscreenScreen() {
  return (
    <>
      <JoinQr />
      <ResetDemo />
    </>
  )
}
