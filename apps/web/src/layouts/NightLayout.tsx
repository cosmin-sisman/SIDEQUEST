import { Link, Outlet } from '@tanstack/react-router'
import { journey } from '@/copy/journey'
import { MomentOverlay } from '@/journey/Moment'
import { NotifyBanner } from '@/notify/Notify'
import { Icon, type IconName } from '@/ds'

/** The fan menu (specification §14.1). */
const FAN_TABS: { to: '/now' | '/quests' | '/people' | '/schedule' | '/rewards'; label: string; icon: IconName }[] = [
  { to: '/now', label: 'Now', icon: 'zap' },
  { to: '/quests', label: 'Quests', icon: 'sparkle' },
  { to: '/people', label: journey.people.tab, icon: 'users' },
  { to: '/schedule', label: 'Schedule', icon: 'calendar' },
  { to: '/rewards', label: 'Rewards', icon: 'gift' },
]

/** The fan app: the night ground, a phone-wide column, and the tab bar when `tabs` is set. */
export function NightLayout({ tabs = false }: { tabs?: boolean }) {
  return (
    <div className="sq-night app-night">
      <div className={tabs ? 'app-night__column app-night__column--tabs' : 'app-night__column app-night__column--bare'}>
        <main className="app-night__main">
          <Outlet />
        </main>
        {tabs && <FanTabBar />}
        {tabs && <NotifyBanner />}
        {tabs && <MomentOverlay />}
      </div>
    </div>
  )
}

/**
 * The design system's tab bar markup, with router links: real links (open in a new tab,
 * readable by assistive tech) that still change screens without reloading the app.
 */
function FanTabBar() {
  return (
    <nav className="sq-tabbar app-night__tabs" aria-label="Main">
      {FAN_TABS.map((tab) => (
        <Link key={tab.to} to={tab.to} className="sq-tab" activeProps={{ className: 'sq-tab--active', 'aria-current': 'page' }}>
          <Icon name={tab.icon} size={22} />
          <span>{tab.label}</span>
        </Link>
      ))}
    </nav>
  )
}
