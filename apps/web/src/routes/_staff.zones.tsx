import { createFileRoute } from '@tanstack/react-router'
import { map as copy } from '@/copy/map'
import { useDensity, useFestival } from '@/console/api'
import { Panel, Pending, StaffFrame } from '@/console/StaffFrame'
import { ZoneMap } from '@/map/ZoneMap'

export const Route = createFileRoute('/_staff/zones')({ component: ZonesScreen })

/** The schematic map with live density, refreshed like the console's density bars. */
function ZonesScreen() {
  const festival = useFestival()
  const density = useDensity()
  const rho = density.data ? new Map(density.data.map((d) => [d.zoneId, d.rho])) : undefined
  return (
    <StaffFrame title={copy.console.title}>
      {festival.data ? (
        <Panel eyebrow={festival.data.name}>
          <ZoneMap festival={festival.data} rho={rho} theme="paper" />
          <p className="Body-S console__muted">{copy.notToScale}</p>
        </Panel>
      ) : (
        <Pending error={festival.error} />
      )}
    </StaffFrame>
  )
}
