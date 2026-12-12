import type { QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext, Link, Outlet } from '@tanstack/react-router'
import { useLiveUpdates } from '@/live/useLiveUpdates'

export interface RouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: Root,
  notFoundComponent: NotFound,
})

function Root() {
  useLiveUpdates()
  return <Outlet />
}

function NotFound() {
  return (
    <main className="sq-night app-night">
      <div className="app-night__column app-night__main placeholder">
        <h1 className="Title-M">This page does not exist</h1>
        <Link to="/" className="Body-Strong" style={{ color: 'var(--color-accent-lime)' }}>
          Go to Now
        </Link>
      </div>
    </main>
  )
}
