import { createFileRoute } from '@tanstack/react-router'
import { AllScreens } from '@/full/AllScreens'

/** The list of every screen and flow of the Full app design. */
export const Route = createFileRoute('/app/all')({ component: AllScreens })
