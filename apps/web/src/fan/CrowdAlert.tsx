// Now's answer to a full zone: the quests that just opened where there is room.
import type { NowResponse } from '@sidequest/contracts'
import { Link } from '@tanstack/react-router'
import { fan } from '@/copy/fan'
import { phone } from '@/copy/phone'
import { QuestCard } from '@/ds'
import { lookups, tileColor, useFestival, useQuests } from './data'
import '@/fan/phone.css'

const copy = phone.crowd
const SHOWN = 2

export function CrowdAlert({ now }: { now: NowResponse }) {
  const festival = useFestival().data
  const quests = useQuests().data
  if (!now.crowd || now.crowd.questIds.length === 0 || !festival || !quests) return null
  const look = lookups(festival)
  const { crowd, zoneId } = now
  const walkTo = (to: string) => (!zoneId || zoneId === to ? 0 : (festival.walkMinutes[zoneId]?.[to] ?? 10))
  // Closest first, then the better paid.
  const open = quests
    .flatMap((q) => (crowd.questIds.includes(q.id) && q.location.kind === 'zone' ? [{ q, to: q.location.zoneId, walk: walkTo(q.location.zoneId) }] : []))
    .sort((a, b) => a.walk - b.walk || b.q.pointsShown - a.q.pointsShown)

  return (
    <section className="phone-crowd fan-now__crowd" aria-live="polite">
      <p className="Label fan-eyebrow">{copy.eyebrow}</p>
      <h2 className="Title-M">{copy.title(crowd.fullZoneIds.map((id) => look.zoneName(id) ?? id))}</h2>
      <p className="Body-S">{copy.lead}</p>
      {open.slice(0, SHOWN).map(({ q, to, walk }) => (
        <Link key={q.id} to="/quests/$questId" params={{ questId: q.id }} className="fan-quest-link">
          <QuestCard
            title={q.title}
            meta={fan.now.meta([look.zoneName(to), fan.now.walk(walk)])}
            icon="walk"
            color={tileColor(q.id)}
            points={q.points}
            multiplier={q.multiplier > 1 ? q.multiplier : undefined}
          />
        </Link>
      ))}
      {open.length > SHOWN && (
        <Link to="/quests" className="fan-link">
          {copy.more(open.length - SHOWN)}
        </Link>
      )}
    </section>
  )
}
