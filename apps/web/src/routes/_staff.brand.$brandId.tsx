import { BrandStats, Festival, type QuestFunnel } from '@sidequest/contracts'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState, type FormEvent } from 'react'
import { api, ApiError, apiMode } from '@/api/client'
import { brandCopy as copy } from '@/copy/brand'
import { CampaignAssistant } from '@/console/CampaignAssistant'
import { Panel, WriteError } from '@/console/StaffFrame'
import { formatDayTime, formatTime } from '@/console/time'
import { Button, Chip, Density, StatCard } from '@/ds'
import { clearStaffKey, getStaffKey, setStaffKey } from '@/session'

export const Route = createFileRoute('/_staff/brand/$brandId')({
  component: BrandScreen,
})

const statsPath = (brandId: string) => `/api/brands/${encodeURIComponent(brandId)}/stats`

/** The brand panel (§13.6, scenarios C8–C9): the brand's own numbers, from recorded events. */
function BrandScreen() {
  const { brandId } = Route.useParams()
  const [hasKey, setHasKey] = useState(() => getStaffKey('brand') !== null)
  if (!hasKey) return <BrandGate brandId={brandId} onDone={() => setHasKey(true)} />
  // A key kept from another brand's panel is refused here: drop it and ask again.
  return (
    <Panelled
      brandId={brandId}
      onRefused={() => {
        clearStaffKey('brand')
        setHasKey(false)
      }}
    />
  )
}

function BrandGate({ brandId, onDone }: { brandId: string; onDone: () => void }) {
  const [key, setKey] = useState('')
  const [error, setError] = useState<Error | null>(null)
  // The key is tried once on the panel's own read, so a wrong key never gets past the gate.
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!key.trim()) return
    setStaffKey('brand', key.trim())
    try {
      await api.get(statsPath(brandId), BrandStats, { as: 'brand' })
      onDone()
    } catch (failure) {
      clearStaffKey('brand')
      setError(failure as Error)
    }
  }
  return (
    <form className="console console__gate" onSubmit={submit}>
      <h1 className="Display-L">{copy.gate.title}</h1>
      <p className="Body-M console__muted">{copy.gate.body}</p>
      {apiMode === 'mock' && <p className="Body-S console__muted">{copy.gate.mockHint(brandId)}</p>}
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

function Panelled({ brandId, onRefused }: { brandId: string; onRefused: () => void }) {
  const stats = useQuery({
    queryKey: ['brand', brandId, 'stats'],
    queryFn: () => api.get(statsPath(brandId), BrandStats, { as: 'brand' }),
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
  const brand = festival.data.brands.find((b) => b.id === brandId)

  return (
    <div className="console">
      <div>
        <p className="Label console__eyebrow console__muted">{copy.eyebrow}</p>
        <h1 className="Display-L">{brand?.name ?? brandId}</h1>
        <p className="Body-S console__muted">{copy.window(formatDayTime(s.window.from, tz), formatDayTime(s.window.to, tz))}</p>
      </div>

      <Panel eyebrow={s.summary.label}>
        <p className="Title-M">{s.summary.text}</p>
      </Panel>

      <CampaignAssistant brandId={brandId} festival={festival.data} />

      <div className="console__stats">
        <StatCard label={copy.totals.shown} value={String(s.funnel.shown)} />
        <StatCard label={copy.totals.accepted} value={String(s.funnel.accepted)} />
        <StatCard label={copy.totals.checkedIn} value={String(s.funnel.checkedIn)} />
        <StatCard label={copy.totals.completed} value={String(s.funnel.completed)} />
        <StatCard label={copy.totals.claimed} value={String(s.funnel.claimed)} />
      </div>

      {s.quests.length === 0 ? (
        <p className="Body-M console__muted">{copy.noQuests}</p>
      ) : (
        s.quests.map((q) => (
          <Panel key={q.questId} eyebrow={q.title} aside={<Chip kind="paper">{q.maxPeople === null ? copy.quest.noLimit : copy.quest.asked(q.maxPeople)}</Chip>}>
            <Funnel funnel={q.funnel} />
            <p className="Body-S console__muted">{copy.quest.median(q.funnel.medianMinToStand)}</p>
          </Panel>
        ))
      )}

      <Panel eyebrow={copy.perHour.title} aside={s.source === 'events+sim' ? <Chip kind="boost">{copy.perHour.simulated}</Chip> : null}>
        <ul className="console__list">
          {s.perHour.map(({ hour, checkins, zoneRhoAvg }) => {
            const top = Math.max(1, ...s.perHour.map((h) => h.checkins))
            const percent = zoneRhoAvg === null ? null : Math.round(zoneRhoAvg * 100)
            return (
              <li key={hour} className="console__set">
                <span className="Mono-M">{formatTime(hour, tz)}</span>
                <div className="console__setname">
                  <div className="console__bar">
                    <div className="console__barfill console__barfill--ink" style={{ width: `${(checkins / top) * 100}%` }} />
                  </div>
                  <span className="Body-S console__muted">{copy.perHour.checkins(checkins)}</span>
                </div>
                {percent !== null && (
                  <Density state={zoneRhoAvg! > 0.85 ? 'full' : zoneRhoAvg! >= 0.4 ? 'busy' : 'free'} percent={percent} />
                )}
              </li>
            )
          })}
        </ul>
      </Panel>

      <Panel eyebrow={copy.rewards.title}>
        {s.rewards.length === 0 ? (
          <p className="Body-M console__muted">{copy.rewards.none}</p>
        ) : (
          <ul className="console__list">
            {s.rewards.map((r) => (
              <li key={r.rewardId} className="console__set">
                <span className="Title-S console__setname">{r.name}</span>
                <dl className="console__counts">
                  <Count label={copy.rewards.claimed} value={r.claimed} />
                  <Count label={copy.rewards.redeemed} value={r.redeemed} />
                  <Count label={copy.rewards.left} value={`${r.stockLeft} / ${r.stock}`} />
                </dl>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  )
}

function Count({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="console__count">
      <dt className="Label console__muted">{label}</dt>
      <dd className="Mono-M">{value}</dd>
    </div>
  )
}

function Funnel({ funnel }: { funnel: QuestFunnel }) {
  const steps = [
    [copy.quest.notified, funnel.notified],
    [copy.quest.opened, funnel.opened],
    [copy.quest.started, funnel.started],
    [copy.quest.arrived, funnel.arrived],
    [copy.quest.fromOtherZone, funnel.fromOtherZone],
  ] as const
  const top = Math.max(1, funnel.notified)
  return (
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
  )
}
