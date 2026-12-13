import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'
import { Stage } from '@/full/Stage'

/** How long the launch screen stays before the welcome screen opens. */
const LAUNCH_MS = 1800

/** The launch screen of the Full app design. It leads on by itself, as a launch screen does. */
export const Route = createFileRoute('/app/')({ component: Launch })

function Launch() {
  const navigate = useNavigate()
  useEffect(() => {
    const timer = setTimeout(() => void navigate({ to: '/app/$', params: { _splat: 'welcome' }, replace: true }), LAUNCH_MS)
    return () => clearTimeout(timer)
  }, [navigate])
  return <Stage slug="" />
}
