import { createFileRoute } from '@tanstack/react-router'
import { Placeholder } from '@/components/Placeholder'

export const Route = createFileRoute('/_staff/campaigns')({
  component: CampaignsScreen,
})

function CampaignsScreen() {
  return <Placeholder title="Campaigns" slice="Places and brand" />
}
