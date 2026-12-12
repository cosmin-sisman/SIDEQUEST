import { Outlet } from '@tanstack/react-router'
import { Logo } from '@/ds'

/** The staff screens: the paper ground. `fullScreen` drops the header (station, big screen). */
export function PaperLayout({ fullScreen = false }: { fullScreen?: boolean }) {
  return (
    <div className={`sq-paper app-paper${fullScreen ? ' app-paper--full' : ''}`}>
      {!fullScreen && (
        <header className="app-paper__header">
          <Logo surface="paper" />
        </header>
      )}
      <main className="app-paper__main">
        <Outlet />
      </main>
    </div>
  )
}
