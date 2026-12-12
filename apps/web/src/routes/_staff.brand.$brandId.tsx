import { createFileRoute } from '@tanstack/react-router'
import { Placeholder } from '@/components/Placeholder'

export const Route = createFileRoute('/_staff/brand/$brandId')({
  component: BrandScreen,
})

function BrandScreen() {
  const { brandId } = Route.useParams()
  return <Placeholder title="Brand" slice="Places and brand" detail={`brandId: ${brandId}`} />
}
