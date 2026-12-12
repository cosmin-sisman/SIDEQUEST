import { createFileRoute } from '@tanstack/react-router'
import { StatCard } from '@/ds'
import { consoleCopy as copy } from '@/copy/console'
import { useFestival, useOverview } from '@/console/api'
import { Panel, Pending, StaffFrame } from '@/console/StaffFrame'
import { formatTime } from '@/console/time'

export const Route = createFileRoute('/_staff/overview')({
  component: OverviewScreen,
})

const number = new Intl.NumberFormat('en-GB')

/** The organizer's headline numbers, from recorded events only. */
function OverviewScreen() {
  const overview = useOverview()
  const festival = useFestival()
  const data = overview.data
  const timeZone = festival.data?.timezone ?? 'UTC'

  return (
    <StaffFrame title={copy.overview.title}>
      {data ? (
        <div className="console__stack">
          <div className="console__stats">
            <StatCard label={copy.overview.fansJoined} value={number.format(data.fansJoined)} />
            <StatCard label={copy.overview.checkinsAccepted} value={number.format(data.checkinsAccepted)} />
            <StatCard label={copy.overview.checkinsRejected} value={number.format(data.checkinsRejected)} />
            <StatCard label={copy.overview.rewardsClaimed} value={number.format(data.rewardsClaimed)} />
            <StatCard label={copy.overview.rewardsRedeemed} value={number.format(data.rewardsRedeemed)} />
            <StatCard label={copy.overview.quests} value={number.format(data.quests)} />
            <StatCard label={copy.overview.activeStations} value={number.format(data.activeStations)} />
            <StatCard label={copy.overview.fraudFlags} value={number.format(data.fraudFlags)} />
          </div>
          <Panel eyebrow={copy.overview.perHour}>
            {data.checkinsPerHour.length === 0 ? (
              <p className="Body-M console__muted">{copy.overview.noCheckins}</p>
            ) : (
              <ul className="console__list">
                {data.checkinsPerHour.map(({ hour, checkins }) => {
                  const top = Math.max(1, ...data.checkinsPerHour.map((h) => h.checkins))
                  return (
                    <li key={hour} className="console__set">
                      <span className="Mono-M">{formatTime(hour, timeZone)}</span>
                      <div className="console__bar console__setname">
                        <div className="console__barfill console__barfill--ink" style={{ width: `${(checkins / top) * 100}%` }} />
                      </div>
                      <span className="Mono-M">{checkins}</span>
                    </li>
                  )
                })}
              </ul>
            )}
          </Panel>
        </div>
      ) : (
        <Pending error={overview.error} />
      )}
    </StaffFrame>
  )
}
