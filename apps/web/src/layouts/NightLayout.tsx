import { Outlet, useLocation, useNavigate } from '@tanstack/react-router'
import { TabBar, type IconName } from '@/ds'

/** The fan menu (specification §14.1). */
const FAN_TABS: { id: string; label: string; icon: IconName }[] = [
  { id: 'now', label: 'Now', icon: 'zap' },
  { id: 'quests', label: 'Quests', icon: 'sparkle' },
  { id: 'schedule', label: 'Schedule', icon: 'calendar' },
  { id: 'rewards', label: 'Rewards', icon: 'gift' },
]

/** The fan app: the night ground, a phone-wide column, and the tab bar when `tabs` is set. */
export function NightLayout({ tabs = false }: { tabs?: boolean }) {
  return (
    <div className="sq-night app-night">
      <div className="app-night__column">
        <main className="app-night__main">
          <Outlet />
        </main>
        {tabs && <FanTabBar />}
      </div>
    </div>
  )
}

function FanTabBar() {
  const navigate = useNavigate()
  const active = useLocation({ select: (location) => location.pathname.split('/')[1] })
  return (
    <TabBar
      className="app-night__tabs"
      tabs={FAN_TABS}
      active={active}
      onSelect={(id) => void navigate({ to: `/${id}` })}
    />
  )
}
