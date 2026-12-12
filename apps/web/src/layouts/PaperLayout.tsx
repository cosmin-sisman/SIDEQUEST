import { Link, Outlet } from '@tanstack/react-router'
import { AccountBar, SupportBanner } from '@/console/Account'
import { controlCopy } from '@/copy/control'
import { journey } from '@/copy/journey'
import { Chip, Logo } from '@/ds'
import { usePublicMoment } from '@/journey/data'

/** The staff screens: the paper ground. `fullScreen` drops the header (station, big screen). */
export function PaperLayout({ fullScreen = false }: { fullScreen?: boolean }) {
  return (
    <div className={`sq-paper app-paper${fullScreen ? ' app-paper--full' : ''}`}>
      {!fullScreen && (
        <header className="app-paper__header">
          <Link to="/signin" aria-label={controlCopy.nav}>
            <Logo surface="paper" />
          </Link>
          <Simulated />
          <Link to="/admin" className="app-paper__link Body-S">
            {controlCopy.allScreens}
          </Link>
          <AccountBar />
        </header>
      )}
      {!fullScreen && <SupportBanner />}
      <main className="app-paper__main">
        <Outlet />
      </main>
    </div>
  )
}

/** One note for every staff screen: how many of the fans it counts are simulated. */
function Simulated() {
  const fans = usePublicMoment().data?.simulatedFans ?? 0
  return fans > 0 ? <Chip kind="boost">{journey.simulated(fans)}</Chip> : null
}
