import { createFileRoute } from '@tanstack/react-router'
import { Placeholder } from '@/components/Placeholder'

export const Route = createFileRoute('/_bare/c/$token')({
  component: CheckinlinkScreen,
})

function CheckinlinkScreen() {
  const { token } = Route.useParams()
  return <Placeholder title="Check-in link" slice="Check-in" detail={`token: ${token}`} />
}
