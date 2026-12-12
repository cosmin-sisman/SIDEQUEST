import { createFileRoute } from '@tanstack/react-router'
import { useFestivalFanRecap } from '@/console/api'
import { Panel, Pending, StaffFrame } from '@/console/StaffFrame'
import { fanRecapCopy as copy } from '@/copy/fan-recap'
import { FanRecapBody } from '@/recap/FanMomentsStory'

export const Route = createFileRoute('/_staff/fan-recap')({ component: FanRecapScreen })

/** The organizer's recap of the festival from fans' moments shared with the festival (#75). */
function FanRecapScreen() {
  const recap = useFestivalFanRecap()
  return (
    <StaffFrame title={copy.title}>
      <Panel eyebrow={copy.festivalSection}>{recap.data ? <FanRecapBody recap={recap.data} /> : <Pending error={recap.error} />}</Panel>
    </StaffFrame>
  )
}
