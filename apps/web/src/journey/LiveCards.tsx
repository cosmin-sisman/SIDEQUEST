import { Link } from '@tanstack/react-router'
import { journey } from '@/copy/journey'
import { Points } from '@/ds'
import { minutesBetween, useFestival } from '@/fan/data'
import { useJourney } from './data'
import './journey.css'

/** On Now: the artist the fan liked without a name, when their set is on or close. "Before" pays off here. */
export function BlindCallback() {
  const road = useJourney().data
  const festival = useFestival().data
  if (!road || !festival) return null
  const now = Date.parse(road.festivalTime)
  const seen = new Set(road.taste.foundArtists.filter((a) => a.how === 'seen').map((a) => a.artistId))
  const set = road.blind.results
    .filter((r) => r.liked && !seen.has(r.artistId))
    .flatMap((r) => {
      const concert = festival.concerts.find((c) => c.id === r.concertId)
      return concert && Date.parse(concert.end) > now && Date.parse(concert.start) - now < 120 * 60_000 ? [{ r, concert }] : []
    })
    .sort((a, b) => Date.parse(a.concert.start) - Date.parse(b.concert.start))[0]
  if (!set) return null
  const quest = festival.quests.find((q) => q.artistId === set.r.artistId && q.phase === 'festival')
  return (
    <section className="fan-card road__callback">
      <p className="Label">{journey.callback.label}</p>
      <h2 className="Title-M">
        {Date.parse(set.concert.start) <= now ? journey.callback.onNow(set.r.name) : journey.callback.soon(set.r.name, minutesBetween(road.festivalTime, set.concert.start))}
      </h2>
      <p className="Body-M">{journey.callback.why}</p>
      {quest && (
        <Link to="/quests/$questId" params={{ questId: quest.id }} className="road__calllink">
          {journey.callback.go} · +{quest.points}
        </Link>
      )}
    </section>
  )
}

/** On Now, until the fan met somebody: the quest no algorithm can do for them. */
export function MateTeaser() {
  const road = useJourney().data
  if (!road || road.mate.status === 'met') return null
  return (
    <Link to="/people" className="fan-card road__teaser">
      <span className="fan-between">
        <span className="Title-S">{road.mate.status === 'paired' ? journey.people.found(road.mate.nickname ?? '') : journey.people.mate}</span>
        <Points value={100} />
      </span>
      <span className="Body-S fan-muted">{journey.people.mateLead}</span>
    </Link>
  )
}
