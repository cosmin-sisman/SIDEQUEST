import { createFileRoute } from '@tanstack/react-router'
import { Stage } from '@/full/Stage'

/**
 * Every screen of the Full app design, by its address: /app/today, /app/console/overview,
 * /app/flow/1/1. A screen that breaks shows the design's "Something went wrong" screen.
 */
export const Route = createFileRoute('/app/$')({ component: Screen, errorComponent: () => <Stage slug="error" /> })

function Screen() {
  const { _splat } = Route.useParams()
  return <Stage slug={_splat ?? ''} />
}
