import { BrandStats, Festival, type Permission, type QuestFunnel } from '@sidequest/contracts'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { api, ApiError } from '@/api/client'
import { useAccess, useCan } from '@/console/access'
import { Denied, SignIn } from '@/console/Account'
import { AskToWrite } from '@/console/AskToWrite'
import { BoostEffect, BoostsDesk, MomentsDesk, PageDesk, QuestsDesk, Segments, Stands } from '@/console/BrandDesk'
import { Chat } from '@/console/Chat'
import { useBrandAdmin } from '@/console/partners'
import { Tabs } from '@/console/parts'
import { Panel } from '@/console/StaffFrame'
import { TeamBlock } from '@/console/Team'
import { formatDayTime, formatTime } from '@/console/time'
import { brandAdmin as desk, brandCopy as copy } from '@/copy/brand'
import { Chip, Density, StatCard } from '@/ds'
import { getStaffKey } from '@/session'

export const Route = createFileRoute('/_staff/brand/$brandId')({
  component: BrandScreen,
})

const statsPath = (brandId: string) => `/api/brands/${encodeURIComponent(brandId)}/stats`

type Tab = keyof typeof desk.tabs
const NEEDS: Record<Tab, Permission> = {
  overview: 'brand_stats.view',
  quests: 'brand_quests.view',
  boosts: 'brand_boosts.view',
  stand: 'brand_stats.view',
  moments: 'brand_stats.view',
  page: 'brand_page.view',
  fans: 'brand_notifications.view',
  messages: 'brand_messages.view',
  team: 'brand_team.view',
}

/** The brand panel (§10.4, §13.6, scenarios C8–C9): the brand's own numbers, and everything it asks the festival for. */
function BrandScreen() {
  const { brandId } = Route.useParams()
  const me = useAccess()
  const can = useCan()
  if (getStaffKey('brand') === null || me.error) return <SignIn roleKey={{ role: 'brand', probe: statsPath(brandId) }} />
  if (me.isPending) return <p className="Body-M console__muted">{copy.loading}</p>
  if (!can('brand_stats.view')) return <Denied />
  return <Panelled key={brandId} brandId={brandId} />
}

function Panelled({ brandId }: { brandId: string }) {
  const [tab, setTab] = useState<Tab>('overview')
  const can = useCan()
  const level = useAccess().data?.level
  const stats = useQuery({
    queryKey: ['brand', brandId, 'stats'],
    queryFn: () => api.get(statsPath(brandId), BrandStats, { as: 'brand' }),
    refetchInterval: 5_000,
  })
  const admin = useBrandAdmin(brandId, 'brand')
  const festival = useQuery({ queryKey: ['festival'], queryFn: () => api.get('/api/festival', Festival) })
  // Another brand's panel: the server refuses it, whoever typed the address.
  if (stats.error instanceof ApiError && (stats.error.status === 401 || stats.error.status === 403)) return <Denied />
  if (!stats.data || !admin.data || !festival.data) {
    return <p className="Body-M console__muted">{stats.error || admin.error || festival.error ? copy.failed : copy.loading}</p>
  }
  const s = stats.data
  const tz = festival.data.timezone
  // The festival looks at a brand's panel, it does not ask in its name.
  const asBrand = level === undefined || level === 'brand'
  const tabs = (Object.keys(desk.tabs) as Tab[]).filter((t) => can(NEEDS[t]) && (t !== 'team' || asBrand))
  const props = { admin: admin.data, festival: festival.data, nowMs: Date.parse(s.window.to) }

  return (
    <div className="console">
      <div>
        <p className="Label console__eyebrow console__muted">{copy.eyebrow}</p>
        <h1 className="Display-L">{admin.data.name}</h1>
        <p className="Body-S console__muted">{copy.window(formatDayTime(s.window.from, tz), formatDayTime(s.window.to, tz))}</p>
      </div>
      <Tabs tabs={tabs.map((id) => ({ id, name: desk.tabs[id] }))} value={tab} onChange={setTab} />
      {tab === 'overview' && <Results stats={s} tz={tz} />}
      {tab === 'quests' && <QuestsDesk {...props} canAsk={asBrand && can('brand_quests.create')} />}
      {tab === 'boosts' && <BoostsDesk {...props} canAsk={asBrand && can('brand_boosts.create')} />}
      {tab === 'stand' && (
        <>
          <Stands admin={admin.data} simulated={s.source === 'events+sim'} />
          <PerHour stats={s} tz={tz} />
          <Rewards stats={s} />
        </>
      )}
      {tab === 'moments' && <MomentsDesk {...props} />}
      {tab === 'page' && <PageDesk admin={admin.data} canEdit={asBrand && can('brand_page.edit')} />}
      {tab === 'fans' && <AskToWrite partner={{ kind: 'brand', id: brandId }} festival={festival.data} canAsk={asBrand && can('brand_notifications.create')} />}
      {tab === 'messages' && (
        <Panel eyebrow={desk.messages.title}>
          <Chat brandId={brandId} messages={admin.data.messages} side={asBrand ? 'brand' : 'festival'} canWrite={asBrand ? can('brand_messages.create') : can('partners.edit')} />
          <p className="Body-S console__muted">{desk.messages.rule}</p>
        </Panel>
      )}
      {tab === 'team' && <TeamBlock />}
    </div>
  )
}

function Results({ stats: s, tz }: { stats: BrandStats; tz: string }) {
  if (s.hidden.includes('funnel')) {
    return (
      <>
        <p className="Body-M console__muted">{desk.hidden}</p>
        <Segments stats={s} />
      </>
    )
  }
  return (
    <>
      <Panel eyebrow={s.summary.label}>
        <p className="Title-M">{s.summary.text}</p>
      </Panel>
      <div className="console__stats">
        <StatCard label={copy.totals.shown} value={String(s.funnel.shown)} />
        <StatCard label={copy.totals.accepted} value={String(s.funnel.accepted)} />
        <StatCard label={copy.totals.checkedIn} value={String(s.funnel.checkedIn)} />
        <StatCard label={copy.totals.completed} value={String(s.funnel.completed)} />
        <StatCard label={copy.totals.claimed} value={String(s.funnel.claimed)} />
      </div>
      <div className="access__columns">
        <Segments stats={s} />
        <BoostEffect stats={s} />
      </div>
      <PerHour stats={s} tz={tz} />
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
    </>
  )
}

function PerHour({ stats: s, tz }: { stats: BrandStats; tz: string }) {
  return (
    <Panel eyebrow={copy.perHour.title} aside={s.source === 'events+sim' ? <Chip kind="boost">{copy.perHour.simulated}</Chip> : null}>
      {s.hidden.includes('hours') && <p className="Body-M console__muted">{desk.hidden}</p>}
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
  )
}

function Rewards({ stats: s }: { stats: BrandStats }) {
  return (
    <Panel eyebrow={copy.rewards.title}>
      {s.hidden.includes('rewards') ? (
        <p className="Body-M console__muted">{desk.hidden}</p>
      ) : s.rewards.length === 0 ? (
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
