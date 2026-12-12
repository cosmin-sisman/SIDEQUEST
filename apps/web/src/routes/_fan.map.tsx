import { createFileRoute, Link } from '@tanstack/react-router'
import { map as copy } from '@/copy/map'
import { useFestival, useNow } from '@/fan/data'
import { ZoneMap } from '@/map/ZoneMap'
import '@/fan/fan.css'

export const Route = createFileRoute('/_fan/map')({ component: MapScreen })

/** The festival map with the fan's zone marked. Fans have no density read, so the circles stay neutral. */
function MapScreen() {
  const festival = useFestival()
  const now = useNow()
  const zoneId = now.data?.zoneId ?? null
  return (
    <div className="fan-stack">
      <header className="fan-between">
        <h1 className="Title-M">{copy.fan.title}</h1>
        <Link to="/now" className="fan-link">
          {copy.fan.back}
        </Link>
      </header>
      {festival.data && (
        <section className="fan-card">
          <ZoneMap festival={festival.data} highlightZoneId={zoneId} theme="night" />
        </section>
      )}
      <p className="Body-S fan-muted">{zoneId ? copy.notToScale : copy.fan.pickZone}</p>
    </div>
  )
}
