import { createFileRoute } from '@tanstack/react-router'
import { journey as copy } from '@/copy/journey'
import { useModule } from '@/fan/data'
import '@/fan/fan.css'
import { CrewCard } from '@/journey/Crew'
import { useJourney } from '@/journey/data'
import { MateCard } from '@/journey/Mate'

export const Route = createFileRoute('/_fan/people')({ component: PeopleScreen })

/** The crew the fan comes with, and the one stranger they could meet. */
function PeopleScreen() {
  const road = useJourney().data
  const open = useModule('people')
  return (
    <div className="fan-stack road">
      <header>
        <h1 className="Title-M">{copy.people.title}</h1>
        <p className="Body-M fan-muted">{copy.people.lead}</p>
      </header>
      {!open && <p className="fan-card Body-M">{copy.people.off}</p>}
      {road && open && (
        // At the festival the new person comes first; before and after it, the crew does.
        <div className={road.phase === 'live' ? 'road__people road__people--live' : 'road__people'}>
          <CrewCard road={road} />
          <MateCard road={road} />
        </div>
      )}
    </div>
  )
}
