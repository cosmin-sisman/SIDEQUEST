import { ArtistStats, FanRecap, Festival } from '@sidequest/contracts'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { api, ApiError } from '@/api/client'
import { useAccess, useCan } from '@/console/access'
import { Denied, SignIn } from '@/console/Account'
import { AskToWrite } from '@/console/AskToWrite'
import { artistCopy as copy } from '@/copy/artist'
import { Panel, Pending } from '@/console/StaffFrame'
import { fanRecapCopy } from '@/copy/fan-recap'
import { FanRecapBody } from '@/recap/FanMomentsStory'
import { formatTime } from '@/console/time'
import { StatCard } from '@/ds'
import { getStaffKey } from '@/session'

export const Route = createFileRoute('/_staff/artist/$artistId')({
  component: ArtistScreen,
})

const statsPath = (artistId: string) => `/api/artists/${encodeURIComponent(artistId)}/stats`

/** The artist panel (§10.1–10.2, F15): new fans and the discovery funnel, from recorded events. */
function ArtistScreen() {
  const { artistId } = Route.useParams()
  const me = useAccess()
  const can = useCan()
  if (getStaffKey('artist') === null || me.error) return <SignIn roleKey={{ role: 'artist', probe: statsPath(artistId) }} />
  if (me.isPending) return <p className="Body-M console__muted">{copy.loading}</p>
  if (!can('artist_panel.view')) return <Denied />
  return <Panelled key={artistId} artistId={artistId} />
}

function Panelled({ artistId }: { artistId: string }) {
  const can = useCan()
  const level = useAccess().data?.level
  const stats = useQuery({
    queryKey: ['artist', artistId, 'stats'],
    queryFn: () => api.get(statsPath(artistId), ArtistStats, { as: 'artist' }),
    refetchInterval: 5_000,
  })
  const festival = useQuery({ queryKey: ['festival'], queryFn: () => api.get('/api/festival', Festival) })
  // Another artist's panel: the server refuses it, whoever typed the address.
  if (stats.error instanceof ApiError && (stats.error.status === 401 || stats.error.status === 403)) return <Denied />
  if (!stats.data || !festival.data) {
    return <p className="Body-M console__muted">{stats.error || festival.error ? copy.failed : copy.loading}</p>
  }
  const s = stats.data
  const tz = festival.data.timezone
  const zoneName = (zoneId: string) => festival.data.zones.find((z) => z.id === zoneId)?.name ?? zoneId
  const [lead, ...conditions] = s.definition

  const steps = [
    [copy.funnel.recommended, s.funnel.recommended],
    [copy.funnel.seen, s.funnel.seen],
    [copy.funnel.started, s.funnel.started],
    [copy.funnel.checkedIn, s.funnel.checkedIn],
    [copy.funnel.newFans, s.funnel.newFans],
  ] as const
  const top = Math.max(1, s.funnel.recommended)

  return (
    <div className="console">
      <div>
        <p className="Label console__eyebrow console__muted">{copy.eyebrow}</p>
        <h1 className="Display-L">{s.artistName}</h1>
        {s.sets.map((set) => (
          <p key={set.concertId} className="Body-S console__muted">
            {copy.set(set.stageName, formatTime(set.start, tz), formatTime(set.end, tz))}
          </p>
        ))}
      </div>

      <div className="console__stats">
        <StatCard label={copy.newFans} value={String(s.funnel.newFans)} />
      </div>

      <Panel eyebrow={copy.definitionTitle}>
        <p className="Body-M">{lead}</p>
        <ul className="console__list">
          {conditions.map((line) => (
            <li key={line} className="Body-M">
              {line}
            </li>
          ))}
        </ul>
      </Panel>

      <Panel eyebrow={copy.funnel.title}>
        <div className="console__funnel">
          {steps.map(([label, value]) => (
            <div key={label} className="console__funnelstep">
              <span className="Label console__muted">{label}</span>
              <span className="Display-L">{value}</span>
              <div className="console__bar">
                <div className="console__barfill console__barfill--ink" style={{ width: `${(value / top) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="Body-S console__muted">{copy.newFansNote}</p>
      </Panel>

      <Panel eyebrow={copy.sources.title}>
        {s.sources.length === 0 ? (
          <p className="Body-M console__muted">{copy.sources.none}</p>
        ) : (
          <ul className="console__list">
            {s.sources.map((row) => (
              <li key={`${row.zoneId ?? ''}|${row.questId}`} className="console__set">
                <span className="Title-S console__setname">{row.title}</span>
                <span className="Body-S console__muted">{row.questId === 'q-blind' ? copy.sources.road : row.zoneId ? copy.sources.zone(zoneName(row.zoneId)) : copy.sources.unknownZone}</span>
                <span className="Mono-M">{copy.sources.count(row.newFans)}</span>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      {can('artist_notifications.view') && (
        <AskToWrite partner={{ kind: 'artist', id: artistId }} festival={festival.data} canAsk={(level === undefined || level === 'artist') && can('artist_notifications.create')} />
      )}
      <FanRecapPanel artistId={artistId} />
    </div>
  )
}

/** "Your fans' night" (#75): the story from moments fans shared with this artist. */
function FanRecapPanel({ artistId }: { artistId: string }) {
  const recap = useQuery({
    queryKey: ['artist', artistId, 'fan-recap'],
    queryFn: () => api.get(`/api/artists/${encodeURIComponent(artistId)}/fan-recap`, FanRecap, { as: 'artist' }),
    refetchInterval: 10_000,
  })
  return (
    <Panel eyebrow={fanRecapCopy.artistSection}>
      {recap.data ? <FanRecapBody recap={recap.data} /> : <Pending error={recap.error} />}
    </Panel>
  )
}
