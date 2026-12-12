import { createFileRoute } from '@tanstack/react-router'
import { Placeholder } from '@/components/Placeholder'

export const Route = createFileRoute('/_full/station/$stationId')({
  component: StationScreen,
})

function StationScreen() {
  const { stationId } = Route.useParams()
  return <Placeholder title="Station" slice="Check-in" detail={`stationId: ${stationId}`} />
}
