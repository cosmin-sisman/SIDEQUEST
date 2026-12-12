import type { Concert, Festival } from '@sidequest/contracts'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ApiError } from '@/api/client'
import { errorText, fan as copy } from '@/copy/fan'
import { scheduleCopy as own } from '@/copy/schedule'
import { Chip } from '@/ds'
import { clock, useFestival, useMySchedule, useQuests, useSetSchedule } from '@/fan/data'
import { Earned } from '@/fan/QuestActions'
import '@/fan/fan.css'

export const Route = createFileRoute('/_fan/schedule')({ component: ScheduleScreen })

/** The quest the schedule completes: "Choose your 5 concerts". */
const FIVE_SETS = 'q-five-sets'
const TARGET = 5

/** A set after midnight still belongs to the evening it closes: the day turns at 06:00 festival time. */
const DAY_TURN_MS = 6 * 60 * 60_000
const dayOf = (iso: string, timeZone: string) =>
  new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(
    Date.parse(iso) - DAY_TURN_MS,
  )

const byStart = (a: Concert, b: Concert) => Date.parse(a.start) - Date.parse(b.start)

function ScheduleScreen() {
  const festival = useFestival()
  const schedule = useMySchedule()
  const quests = useQuests()
  const setSchedule = useSetSchedule()
  const [day, setDay] = useState<string | null>(null)

  if (!festival.data || !schedule.data) return <p className="Body-M fan-muted">…</p>
  const f = festival.data
  const chosen = new Set(schedule.data.concertIds)
  const fiveSets = quests.data?.find((q) => q.id === FIVE_SETS)
  const bonus = f.quests.find((q) => q.id === FIVE_SETS)?.points ?? 0
  const currentDay = day ?? f.days[0]!

  const toggle = (concertId: string) => {
    const next = chosen.has(concertId) ? [...chosen].filter((id) => id !== concertId) : [...chosen, concertId]
    setSchedule.mutate(next)
  }

  const mine = f.concerts.filter((c) => chosen.has(c.id)).sort(byStart)
  const ofDay = f.concerts.filter((c) => dayOf(c.start, f.timezone) === currentDay).sort(byStart)
  const stages = f.stages.filter((s) => ofDay.some((c) => c.stageId === s.id))

  return (
    <div className="fan-stack">
      <h1 className="Title-M">{copy.schedule.title}</h1>
      <p className="Body-M fan-muted">{copy.schedule.lead}</p>

      <div className="fan-row">
        <Chip kind={chosen.size >= TARGET ? 'selected' : 'default'}>{copy.schedule.progress(chosen.size, TARGET)}</Chip>
        {fiveSets?.status === 'completed' ? (
          <span className="Body-S fan-muted">{own.done}</span>
        ) : (
          bonus > 0 && <Chip kind="boost">{copy.schedule.bonus(bonus)}</Chip>
        )}
      </div>

      {setSchedule.data?.completed && <Earned result={setSchedule.data.completed} />}
      {setSchedule.error && (
        <p className="Body-S fan-note fan-note--error">
          {errorText(setSchedule.error instanceof ApiError ? setSchedule.error.code : undefined)}
        </p>
      )}

      <section className="fan-section">
        <p className="Label fan-eyebrow">{own.mine}</p>
        {mine.length === 0 ? (
          <p className="Body-S fan-muted">{own.mineEmpty}</p>
        ) : (
          <div className="fan-grid">
            {mine.map((c) => (
              <ConcertRow key={c.id} concert={c} festival={f} showDay>
                <button type="button" className="fan-link" disabled={setSchedule.isPending} onClick={() => toggle(c.id)}>
                  {own.remove}
                </button>
              </ConcertRow>
            ))}
          </div>
        )}
      </section>

      <section className="fan-section">
        <p className="Label fan-eyebrow">{own.lineup}</p>
        <div className="fan-row" role="tablist">
          {f.days.map((d) => (
            <Chip key={d} kind={d === currentDay ? 'selected' : 'default'} onClick={() => setDay(d)}>
              {own.day(d)}
            </Chip>
          ))}
        </div>
        <div className="fan-grid">
          {stages.map((stage) => (
            <div key={stage.id}>
              <p className="Body-Strong">{stage.name}</p>
              {ofDay
                .filter((c) => c.stageId === stage.id)
                .map((c) => (
                  <ConcertRow key={c.id} concert={c} festival={f}>
                    <Chip
                      kind={chosen.has(c.id) ? 'selected' : 'default'}
                      onClick={setSchedule.isPending ? undefined : () => toggle(c.id)}
                    >
                      {chosen.has(c.id) ? copy.schedule.added : copy.schedule.add}
                    </Chip>
                  </ConcertRow>
                ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function ConcertRow({
  concert,
  festival,
  showDay = false,
  children,
}: {
  concert: Concert
  festival: Festival
  showDay?: boolean
  children: React.ReactNode
}) {
  const artist = festival.artists.find((a) => a.id === concert.artistId)
  const stage = festival.stages.find((s) => s.id === concert.stageId)
  const detail = showDay
    ? [own.day(dayOf(concert.start, festival.timezone)), stage?.name].filter(Boolean).join(' · ')
    : (artist?.genres ?? []).join(' · ')
  return (
    <div className="fan-concert">
      <span className="Mono-M">{clock(concert.start, festival.timezone)}</span>
      <span>
        <span className="Body-Strong" style={{ display: 'block' }}>
          {artist?.name ?? concert.artistId}
        </span>
        <span className="Body-S fan-muted">{detail}</span>
      </span>
      {children}
    </div>
  )
}
