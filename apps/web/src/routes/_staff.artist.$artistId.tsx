import { ArtistStats, FanRecap, Festival } from '@sidequest/contracts'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState, type FormEvent } from 'react'
import { api, ApiError, apiMode } from '@/api/client'
import { artistCopy as copy } from '@/copy/artist'
import { Panel, Pending, WriteError } from '@/console/StaffFrame'
import { fanRecapCopy } from '@/copy/fan-recap'
import { FanRecapBody } from '@/recap/FanMomentsStory'
import { formatTime } from '@/console/time'
import { Button, StatCard } from '@/ds'
import { clearStaffKey, getStaffKey, setStaffKey } from '@/session'

export const Route = createFileRoute('/_staff/artist/$artistId')({
  component: ArtistScreen,
})

const statsPath = (artistId: string) => `/api/artists/${encodeURIComponent(artistId)}/stats`

/** The artist panel (§10.1–10.2, F15): new fans and the discovery funnel, from recorded events. */
function ArtistScreen() {
  const { artistId } = Route.useParams()
  const [hasKey, setHasKey] = useState(() => getStaffKey('artist') !== null)
  if (!hasKey) return <ArtistGate artistId={artistId} onDone={() => setHasKey(true)} />
  // A key kept from another artist's panel is refused here: drop it and ask again.
  return (
    <Panelled
      artistId={artistId}
      onRefused={() => {
        clearStaffKey('artist')
        setHasKey(false)
      }}
    />
  )
}

function ArtistGate({ artistId, onDone }: { artistId: string; onDone: () => void }) {
  const [key, setKey] = useState('')
  const [error, setError] = useState<Error | null>(null)
  // The key is tried once on the panel's own read, so a wrong key never gets past the gate.
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!key.trim()) return
    setStaffKey('artist', key.trim())
    try {
      await api.get(statsPath(artistId), ArtistStats, { as: 'artist' })
      onDone()
    } catch (failure) {
      clearStaffKey('artist')
      setError(failure as Error)
    }
  }
  return (
    <form className="console console__gate" onSubmit={submit}>
      <h1 className="Display-L">{copy.gate.title}</h1>
      <p className="Body-M console__muted">{copy.gate.body}</p>
      {apiMode === 'mock' && <p className="Body-S console__muted">{copy.gate.mockHint(artistId)}</p>}
      <label className="console__field">
        <span className="Label">{copy.gate.label}</span>
        <input className="console__input" type="password" value={key} onChange={(e) => setKey(e.target.value)} autoFocus />
      </label>
      <Button kind="ink" type="submit">
        {copy.gate.submit}
      </Button>
      <WriteError error={error} />
    </form>
  )
}

function Panelled({ artistId, onRefused }: { artistId: string; onRefused: () => void }) {
  const stats = useQuery({
    queryKey: ['artist', artistId, 'stats'],
    queryFn: () => api.get(statsPath(artistId), ArtistStats, { as: 'artist' }),
    refetchInterval: 5_000,
  })
  const festival = useQuery({ queryKey: ['festival'], queryFn: () => api.get('/api/festival', Festival) })
  const refused = stats.error instanceof ApiError && (stats.error.status === 401 || stats.error.status === 403)
  useEffect(() => {
    if (refused) onRefused()
  }, [refused, onRefused])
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
