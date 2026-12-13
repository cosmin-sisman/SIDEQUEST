import { createFileRoute } from '@tanstack/react-router'
import { ResetDemo } from '@/components/ResetDemo'
import { BigMoment } from '@/screen/BigMoment'
import { JoinQr } from '@/screen/JoinQr'
import { surface } from '@/surface'

export const Route = createFileRoute('/_full/screen')({
  component: BigscreenScreen,
})

/** The big screen: the join QR, with the demo controls below it; a shared moment or the fans' words take its place. */
function BigscreenScreen() {
  return (
    <BigMoment>
      <JoinQr />
      {!surface && <ResetDemo />}
    </BigMoment>
  )
}
