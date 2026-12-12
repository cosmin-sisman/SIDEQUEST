import type { Clock, Festival, ZoneDensity } from '@sidequest/contracts'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Button, Chip, Density } from '@/ds'
import { consoleCopy as copy } from '@/copy/console'
import { useClock, useDensity, useFestival, useMoveSet, usePatchZone, useSetClock } from '@/console/api'
import { useCan } from '@/console/access'
import { useBoard } from '@/console/messages'
import { messagesCopy } from '@/copy/notify'
import { Panel, Pending, StaffFrame, WriteError } from '@/console/StaffFrame'
import { addMinutes, formatDayTime, formatTime, onDemoDay } from '@/console/time'

export const Route = createFileRoute('/_staff/console')({
  component: ConsoleScreen,
})

/** The demo console (§12.3, §17): the festival clock, zone density and the schedule. */
function ConsoleScreen() {
  const festival = useFestival()
  return (
    <StaffFrame title={copy.nav.console}>
      {festival.data ? (
        <div className="console__grid">
          <ClockPanel festival={festival.data} />
          <DensityPanel festival={festival.data} />
          <SetsPanel festival={festival.data} />
        </div>
      ) : (
        <Pending error={festival.error} />
      )}
    </StaffFrame>
  )
}

/** The festival time now, ticking between reads at the clock's speed. */
function useFestivalNow(clock: Clock | undefined, readAt: number): number | null {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1_000)
    return () => clearInterval(timer)
  }, [])
  if (!clock) return null
  return Date.parse(clock.festivalTime) + Math.max(0, now - readAt) * clock.speed
}

function ClockPanel({ festival }: { festival: Festival }) {
  const clock = useClock()
  const setClock = useSetClock()
  const now = useFestivalNow(clock.data, clock.dataUpdatedAt)
  const speed = clock.data?.speed

  return (
    <Panel
      eyebrow={copy.clock.eyebrow}
      aside={speed === undefined ? null : <Chip kind={speed === 0 ? 'boost' : 'paper'}>{speed === 0 ? copy.clock.paused : copy.clock.speed(speed)}</Chip>}
    >
      {now === null ? (
        <Pending error={clock.error} />
      ) : (
        <p className="Mono-XL console__clock">{formatDayTime(now, festival.timezone)}</p>
      )}
      <div className="console__row">
        <span className="Label console__muted">{copy.clock.presets}</span>
        <Button kind="ink" icon={false} onClick={() => setClock.mutate({ festivalTime: onDemoDay(festival, '18:00') })}>
          {copy.clock.sat1800}
        </Button>
        <Button kind="ink" icon={false} onClick={() => setClock.mutate({ festivalTime: onDemoDay(festival, '21:20') })}>
          {copy.clock.sat2120}
        </Button>
      </div>
      <div className="console__row">
        <span className="Label console__muted">{copy.clock.speedLabel}</span>
        <Chip kind={speed === 0 ? 'selected' : 'paper'} onClick={() => setClock.mutate({ speed: 0 })}>
          {copy.clock.pause}
        </Chip>
        <Chip kind={speed === 1 ? 'selected' : 'paper'} onClick={() => setClock.mutate({ speed: 1 })}>
          {copy.clock.speed1}
        </Chip>
        <Chip kind={speed === 10 ? 'selected' : 'paper'} onClick={() => setClock.mutate({ speed: 10 })}>
          {copy.clock.speed10}
        </Chip>
      </div>
      <WriteError error={setClock.error} />
    </Panel>
  )
}

const densityState = (rho: number) => (rho > 0.85 ? 'full' : rho >= 0.4 ? 'busy' : 'free')
const DENSITY_PRESETS = { fill: 0.95, empty: 0.1 } as const

function DensityPanel({ festival }: { festival: Festival }) {
  const density = useDensity()
  const patchZone = usePatchZone()
  const zoneName = (id: string) => festival.zones.find((z) => z.id === id)?.name ?? id
  const setRho = (zoneId: string, densityOverride: number | null) => patchZone.mutate({ zoneId, densityOverride })

  return (
    <Panel eyebrow={copy.density.eyebrow} aside={<Chip kind="boost">{copy.density.simulation}</Chip>}>
      <p className="Body-S console__muted">{copy.density.hint}</p>
      {density.data ? (
        <ul className="console__list">
          {density.data.map((zone) => (
            <DensityRow key={zone.zoneId} zone={zone} name={zoneName(zone.zoneId)} onSet={(rho) => setRho(zone.zoneId, rho)} />
          ))}
        </ul>
      ) : (
        <Pending error={density.error} />
      )}
      <WriteError error={patchZone.error} />
    </Panel>
  )
}

function DensityRow({ zone, name, onSet }: { zone: ZoneDensity; name: string; onSet: (rho: number | null) => void }) {
  const percent = Math.round(zone.rho * 100)
  const state = densityState(zone.rho)
  const preset = !zone.overridden
    ? 'auto'
    : zone.rho === DENSITY_PRESETS.fill
      ? 'fill'
      : zone.rho === DENSITY_PRESETS.empty
        ? 'empty'
        : null
  return (
    <li className="console__zone">
      <div className="console__zonehead">
        <span className="Title-S">{name}</span>
        <Density state={state} percent={percent} />
      </div>
      <div className="console__bar" role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        <div className={`console__barfill console__barfill--${state}`} style={{ width: `${Math.min(100, percent)}%` }} />
      </div>
      <div className="console__row">
        <span className="Body-S console__muted">{copy.density.people(zone.count, zone.capacity)}</span>
        <span className="console__spacer" />
        <Chip kind={preset === 'fill' ? 'selected' : 'paper'} onClick={() => onSet(DENSITY_PRESETS.fill)}>
          {copy.density.fill}
        </Chip>
        <Chip kind={preset === 'empty' ? 'selected' : 'paper'} onClick={() => onSet(DENSITY_PRESETS.empty)}>
          {copy.density.empty}
        </Chip>
        <Chip kind={preset === 'auto' ? 'selected' : 'paper'} onClick={() => onSet(null)}>
          {copy.density.auto}
        </Chip>
      </div>
    </li>
  )
}

function SetsPanel({ festival }: { festival: Festival }) {
  const clock = useClock()
  const moveSet = useMoveSet()
  const canTell = useCan()('notifications.create')
  const moved = useBoard(canTell).data?.suggestions.filter((s) => s.kind === 'schedule_change') ?? []
  const now = clock.data ? Date.parse(clock.data.festivalTime) : Date.parse(festival.demoOpensAt)
  const artist = (id: string) => festival.artists.find((a) => a.id === id)?.name ?? id
  const stage = (id: string) => festival.stages.find((s) => s.id === id)?.name ?? id
  const upcoming = festival.concerts
    .filter((c) => Date.parse(c.end) > now)
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))

  return (
    <Panel eyebrow={copy.sets.eyebrow}>
      <p className="Body-S console__muted">{copy.sets.hint}</p>
      {upcoming.length === 0 ? (
        <p className="Body-M">{copy.sets.none}</p>
      ) : (
        <ul className="console__list">
          {upcoming.map((concert) => (
            <li key={concert.id} className="console__set">
              <span className="Mono-M">
                {formatDayTime(concert.start, festival.timezone)}–{formatTime(concert.end, festival.timezone)}
              </span>
              <span className="console__setname">
                <span className="Title-S">{artist(concert.artistId)}</span>
                <span className="Body-S console__muted">{stage(concert.stageId)}</span>
              </span>
              <Button
                kind="ink"
                icon={false}
                onClick={() =>
                  moveSet.mutate({
                    concertId: concert.id,
                    start: addMinutes(concert.start, 30),
                    end: addMinutes(concert.end, 30),
                  })
                }
              >
                {copy.sets.later}
              </Button>
            </li>
          ))}
        </ul>
      )}
      {moved.map((s) => (
        <p key={s.about} className="access__row">
          <span className="Body-Strong access__grow">{s.title}</span>
          <Link to="/messages" className="tabs__tab">
            {messagesCopy.tellFans}
          </Link>
        </p>
      ))}
      <WriteError error={moveSet.error} />
    </Panel>
  )
}
