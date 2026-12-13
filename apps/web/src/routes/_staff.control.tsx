import type { Festival, JourneyPhase, OrgJourney, ZoneDensity } from '@sidequest/contracts'
import { crowdLevel, spreadCrowd } from '@sidequest/engine'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, type FormEvent, type ReactNode } from 'react'
import { apiMode } from '@/api/client'
import { useDensity, useFestival, useLaunchMoment, useOrgJourney, usePatchZones, useSetClock, useSimulateCrowd } from '@/console/api'
import '@/console/control.css'
import { Panel, Pending, StaffFrame, WriteError } from '@/console/StaffFrame'
import { controlCopy as copy } from '@/copy/control'
import { genreName } from '@/copy/journey'
import { Button, Density } from '@/ds'
import { ACTS, actTime } from '@/journey/acts'
import { WordCloud } from '@/journey/AfterHome'
import { useMomentStage } from '@/journey/Moment'
import { surface } from '@/surface'

const isAct = (value: unknown): value is JourneyPhase => ACTS.includes(value as JourneyPhase)

export const Route = createFileRoute('/_staff/control')({
  validateSearch: (search: Record<string, unknown>): { act?: JourneyPhase } => (isAct(search.act) ? { act: search.act } : {}),
  component: ControlRoom,
})

/** The organizer's first screen: the same road the fans walk, in totals, one act at a time. */
function ControlRoom() {
  const road = useOrgJourney()
  const festival = useFestival()
  const { act } = Route.useSearch()
  const navigate = Route.useNavigate()
  const setClock = useSetClock()
  const crowd = useSimulateCrowd()
  const data = road.data
  const open = act ?? data?.phase ?? 'live'

  return (
    <StaffFrame title={copy.title}>
      {data && festival.data ? (
        <>
          <div className="control__acts" role="tablist">
            {ACTS.map((a) => (
              <button
                key={a}
                type="button"
                role="tab"
                aria-selected={a === open}
                className={a === open ? 'control__act control__act--open' : 'control__act'}
                onClick={() => void navigate({ search: a === data.phase ? {} : { act: a } })}
              >
                <span className="control__acthead">
                  <span className="Title-M">{copy.acts[a].name}</span>
                  {a === data.phase && <span className="control__now">{a === 'before' ? copy.daysToGo(data.daysToGo) : copy.now}</span>}
                </span>
                <span className="Body-S">{copy.acts[a].does}</span>
              </button>
            ))}
          </div>
          {(apiMode === 'mock' || surface) && (open !== data.phase || data.fans.simulated === 0) && (
            <div className="console__row">
              {open !== data.phase && (
                <Button
                  kind="ink"
                  icon="clock"
                  onClick={() =>
                    setClock.mutate({ festivalTime: actTime(festival.data, open), speed: 0 }, { onSuccess: () => void navigate({ search: {} }) })
                  }
                >
                  {copy.moveClock}
                </Button>
              )}
              {data.fans.simulated === 0 && (
                <Button kind="ink" icon="users" disabled={crowd.isPending} onClick={() => crowd.mutate()}>
                  {copy.addCrowd}
                </Button>
              )}
              <WriteError error={setClock.error ?? crowd.error} />
            </div>
          )}
          <Kpis road={data} act={open} />
          <div className="control__body">
            <div className="console__stack">
              {open === 'before' && <Before road={data} />}
              {open === 'live' && <Live road={data} festival={festival.data} />}
              {open === 'after' && <After road={data} />}
            </div>
            <Feed road={data} />
          </div>
        </>
      ) : (
        <Pending error={road.error ?? festival.error} />
      )}
    </StaffFrame>
  )
}

function Kpi({ label, value, note }: { label: string; value: number; note?: string }) {
  return (
    <div className="control__kpi">
      <span className="control__value">{value}</span>
      <span className="Body-Strong">{label}</span>
      {note && <span className="Body-S">{note}</span>}
    </div>
  )
}

function Kpis({ road, act }: { road: OrgJourney; act: JourneyPhase }) {
  const { before, live, after, fans } = road
  const rows: Record<JourneyPhase, ReactNode> = {
    before: (
      <>
        <Kpi label={copy.kpi.fans} value={fans.total} />
        <Kpi label={copy.kpi.listens} value={before.artists.reduce((sum, a) => sum + a.heard, 0)} />
        <Kpi label={copy.kpi.crews} value={before.crews} note={copy.kpi.crewsNote(before.crewMembers)} />
        <Kpi label={copy.kpi.store} value={before.storeVisits} />
      </>
    ),
    live: (
      <>
        <Kpi label={copy.kpi.met} value={live.met * 2} note={copy.kpi.metNote(live.pairs)} />
        <Kpi label={copy.kpi.checkins} value={live.checkins} />
        <Kpi label={copy.kpi.lights} value={live.moments.at(-1)?.joined ?? 0} />
        <Kpi label={copy.kpi.fans} value={fans.total} />
      </>
    ),
    after: (
      <>
        <Kpi label={copy.kpi.discoverers} value={after.discoverers} note={copy.kpi.ofFans(fans.total)} />
        <Kpi label={copy.kpi.next} value={after.chapters.reduce((sum, c) => sum + c.fans, 0)} note={copy.kpi.nextNote} />
        <Kpi label={copy.kpi.kept} value={after.kept} />
        <Kpi label={copy.kpi.checkins} value={live.checkins} />
      </>
    ),
  }
  return <div className="control__kpis">{rows[act]}</div>
}

function Bars({ rows, lead = false }: { rows: { key: string; label: string; value: number; of?: number; text: string }[]; lead?: boolean }) {
  const top = Math.max(1, ...rows.map((r) => r.of ?? r.value))
  return (
    <ul className="control__bars">
      {rows.map((r) => (
        <li key={r.key} className="control__bar">
          <span className="Body-Strong">{r.label}</span>
          <span className="control__track">
            <span className={lead ? 'control__fill control__fill--lead' : 'control__fill'} style={{ width: `${(r.value / top) * 100}%` }} />
          </span>
          <span className="Body-S console__muted">{r.text}</span>
        </li>
      ))}
    </ul>
  )
}

function Before({ road }: { road: OrgJourney }) {
  const heard = road.before.artists.filter((a) => a.heard > 0).slice(0, 6)
  const top = heard[0]
  return (
    <>
      <Panel eyebrow={copy.hidden.eyebrow}>
        <p className="Body-M console__muted">{copy.hidden.lead}</p>
        {top ? (
          <>
            <Bars
              lead
              rows={heard.map((a) => ({ key: a.artistId, label: a.name, value: a.liked, text: `${copy.hidden.said(a.liked, a.heard)} · ${copy.hidden.scheduled(a.scheduled)}` }))}
            />
            <div className="control__insight">
              <p className="Title-S">{copy.hidden.insight(top.name, top.liked, top.heard)}</p>
              <Link to="/campaigns" className="control__golink">
                {copy.hidden.act}
              </Link>
            </div>
          </>
        ) : (
          <p className="Body-M">{copy.hidden.none}</p>
        )}
      </Panel>
      <Panel eyebrow={copy.tastes}>
        <Bars rows={road.before.tastes.map((t) => ({ key: t.genre, label: genreName(t.genre), value: t.fans, text: copy.fans(t.fans) }))} />
      </Panel>
    </>
  )
}

function Live({ road, festival }: { road: OrgJourney; festival: Festival }) {
  const density = useDensity()
  return (
    <>
      <MomentPanel road={road} />
      {density.data ? <CrowdPanel zones={density.data} festival={festival} /> : <Pending error={density.error} />}
    </>
  )
}

const FULL_RHO = 0.95

/** Fill a zone and watch the festival answer: its quests pause, quests with room open elsewhere, and the crowd spreads. */
function CrowdPanel({ zones, festival }: { zones: ZoneDensity[]; festival: Festival }) {
  const patch = usePatchZones()
  const nameOf = (id: string) => festival.zones.find((z) => z.id === id)?.name ?? id
  const full = zones.filter((z) => crowdLevel(z.rho).paused)
  const opened = full.length === 0 ? [] : festival.quests.filter((q) => q.whenCrowded && q.location.kind === 'zone' && !full.some((z) => q.location.kind === 'zone' && z.zoneId === q.location.zoneId))
  const { people, oneIn, rhoAfter } = spreadCrowd(zones)
  const touched = zones.filter((z) => z.overridden)

  return (
    <Panel eyebrow={copy.density} aside={<span className="Caption console__muted">{copy.densityNote}</span>}>
      <p className="Body-M console__muted">{copy.crowd.lead}</p>
      <ul className="control__bars">
        {zones.map((z) => {
          const isFull = crowdLevel(z.rho).paused
          const state = isFull ? 'full' : crowdLevel(z.rho).multiplier > 1 ? 'free' : 'busy'
          return (
            <li key={z.zoneId} className="control__bar control__bar--zone">
              <span className="Body-Strong">{nameOf(z.zoneId)}</span>
              <span className="control__track">
                <span className={`control__fill console__barfill--${state}`} style={{ width: `${Math.min(100, z.rho * 100)}%` }} />
              </span>
              <Density state={state} percent={Math.round(z.rho * 100)} />
              <button
                type="button"
                className="control__fillzone"
                disabled={patch.isPending}
                aria-label={isFull ? copy.crowd.emptyZone(nameOf(z.zoneId)) : copy.crowd.fillZone(nameOf(z.zoneId))}
                onClick={() => patch.mutate({ [z.zoneId]: isFull ? null : FULL_RHO })}
              >
                {isFull ? copy.crowd.empty : copy.crowd.fill}
              </button>
            </li>
          )
        })}
      </ul>
      {full.length > 0 && (
        <div className="control__crowd" aria-live="polite">
          <p className="Title-M">{copy.crowd.full(full.map((z) => nameOf(z.zoneId)))}</p>
          <p className="Body-M">{copy.crowd.answer(opened.length)}</p>
          <ul className="control__opened">
            {opened.map((q) => (
              <li key={q.id}>
                <span className="Body-Strong">{q.title}</span>
                <span className="Body-S">{q.location.kind === 'zone' ? nameOf(q.location.zoneId) : ''}</span>
              </li>
            ))}
          </ul>
          {oneIn !== null && (
            <div className="control__spread">
              <p className="Body-M">{copy.crowd.math(oneIn, people)}</p>
              <Button icon="walk" disabled={patch.isPending} onClick={() => patch.mutate(rhoAfter)}>
                {copy.crowd.move}
              </Button>
            </div>
          )}
        </div>
      )}
      {full.length === 0 && touched.length > 0 && (
        <div className="console__row">
          <p className="Body-M">{copy.crowd.open}</p>
          <Button kind="secondary" icon="refresh" disabled={patch.isPending} onClick={() => patch.mutate(Object.fromEntries(touched.map((z) => [z.zoneId, null])))}>
            {copy.crowd.reset}
          </Button>
        </div>
      )}
      <WriteError error={patch.error} />
    </Panel>
  )
}

function MomentPanel({ road }: { road: OrgJourney }) {
  const launch = useLaunchMoment()
  const [title, setTitle] = useState<string>(copy.moment.preset)
  const moment = road.live.current
  const at = useMomentStage(moment)
  const lit = at?.stage === 'live'
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (title.trim().length >= 2) launch.mutate({ title: title.trim() })
  }
  return (
    <section className={lit ? 'control__moment control__moment--lit' : 'control__moment'} style={lit ? { background: at.color } : undefined}>
      <h2 className="Label console__eyebrow">{copy.moment.eyebrow}</h2>
      {moment && at ? (
        <>
          <p className="Title-M">{moment.title}</p>
          {at.stage === 'calling' && <p className="Title-S">{copy.moment.calling(at.secondsLeft)}</p>}
          <p className="control__lights">
            <span className="control__value">{moment.joined}</span>
            <span className="Title-S">{{ calling: copy.moment.ready, live: copy.moment.live, over: copy.moment.over }[at.stage]}</span>
          </p>
        </>
      ) : (
        <>
          <p className="Body-M">{copy.moment.lead}</p>
          <form className="control__momentform" onSubmit={submit}>
            <label>
              <span className="Body-S">{copy.moment.label}</span>
              <input className="console__input" value={title} maxLength={60} onChange={(e) => setTitle(e.target.value)} />
            </label>
            <Button type="submit" icon="zap" disabled={launch.isPending || title.trim().length < 2}>
              {copy.moment.launch}
            </Button>
          </form>
          <WriteError error={launch.error} />
          {road.live.moments.length > 0 && (
            <p className="Body-S">
              {copy.moment.past}: {road.live.moments.map((m) => `${m.title} (${m.joined})`).join(' · ')}
            </p>
          )}
        </>
      )}
    </section>
  )
}

function After({ road }: { road: OrgJourney }) {
  const { words, foundGenres, chapters } = road.after
  return (
    <>
      <Panel eyebrow={copy.words}>{words.length > 0 ? <WordCloud words={words} /> : <p className="Body-M">{copy.wordsNone}</p>}</Panel>
      <div className="control__pair">
        <Panel eyebrow={copy.found}>
          {foundGenres.length > 0 ? (
            <Bars lead rows={foundGenres.slice(0, 6).map((g) => ({ key: g.genre, label: genreName(g.genre), value: g.fans, text: copy.fans(g.fans) }))} />
          ) : (
            <p className="Body-M">{copy.foundNone}</p>
          )}
        </Panel>
        <Panel eyebrow={copy.chapters}>
          <Bars rows={chapters.map((c) => ({ key: c.chapterId, label: c.name, value: c.fans, text: copy.fans(c.fans) }))} />
        </Panel>
      </div>
    </>
  )
}

function Feed({ road }: { road: OrgJourney }) {
  return (
    <div className="control__feed">
      <Panel eyebrow={copy.feed} aside={<span className="Caption console__muted">{copy.feedNote}</span>}>
        {road.feed.length === 0 ? (
          <p className="Body-M console__muted">{copy.feedNone}</p>
        ) : (
          <ul className="control__feedlist" aria-live="polite">
            {road.feed.map((item) => (
              <li key={item.seq}>
                <span className={`control__dot control__dot--${item.kind}`} aria-hidden="true" />
                <span className="Body-S">{item.text}</span>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  )
}
