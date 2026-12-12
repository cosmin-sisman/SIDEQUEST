// The schematic festival map (demo scenarios §1.3): a circle per zone sized by capacity, coloured
// by live density when the caller has it, dotted alleys labelled with their walking minutes, and the
// stages and stations as labels. Plain SVG on the 1000 × 760 canvas the content's x, y use.

import type { Festival } from '@sidequest/contracts'
import { map as copy } from '@/copy/map'
import './map.css'

export type DensityState = 'free' | 'busy' | 'full'

/** The design system's density bands: busy from 40%, full above 85% (as the console's density bars). */
export const densityState = (rho: number): DensityState => (rho > 0.85 ? 'full' : rho >= 0.4 ? 'busy' : 'free')

/** Circle radius from capacity: 6000 people ≈ 64, 1000 ≈ 42. */
const radius = (capacity: number) => 26 + Math.sqrt(capacity) * 0.5

type Props = {
  festival: Festival
  /** Live density ρ per zone id; without it the circles stay neutral. */
  rho?: ReadonlyMap<string, number>
  /** The zone to mark as "you are here". */
  highlightZoneId?: string | null
  theme: 'night' | 'paper'
}

export function ZoneMap({ festival, rho, highlightZoneId, theme }: Props) {
  const placed = festival.zones.filter((z) => z.x !== undefined && z.y !== undefined)
  const at = new Map(placed.map((z) => [z.id, { x: z.x!, y: z.y!, r: radius(z.capacity) }]))
  // A stage named like its zone (Main Stage in Main Stage) would only repeat the name.
  const labelsOf = (zoneId: string, zoneName: string) => [
    ...festival.stages
      .filter((s) => s.zoneId === zoneId && s.name !== zoneName)
      .map((s) => ({ text: s.name, kind: 'stage' as const })),
    ...festival.stations.filter((s) => s.zoneId === zoneId).map((s) => ({ text: s.name, kind: 'station' as const })),
  ]

  return (
    <svg className={`zmap zmap--${theme}`} viewBox="0 0 1000 760" role="img" aria-label={copy.label(festival.name)}>
      {(festival.alleys ?? []).map(({ from, to }) => {
        const a = at.get(from)
        const b = at.get(to)
        const minutes = festival.walkMinutes[from]?.[to]
        if (!a || !b || minutes === undefined) return null
        // From rim to rim, with the label in the middle of the visible part.
        const length = Math.hypot(b.x - a.x, b.y - a.y)
        const ux = (b.x - a.x) / length
        const uy = (b.y - a.y) / length
        const x1 = a.x + ux * a.r
        const y1 = a.y + uy * a.r
        const x2 = b.x - ux * b.r
        const y2 = b.y - uy * b.r
        const mx = (x1 + x2) / 2
        const my = (y1 + y2) / 2
        return (
          <g key={`${from}-${to}`} className="zmap__alley">
            <line x1={x1} y1={y1} x2={x2} y2={y2} />
            <rect x={mx - 30} y={my - 13} width={60} height={26} rx={13} />
            <text x={mx} y={my + 5}>{copy.minutes(minutes)}</text>
          </g>
        )
      })}

      {placed.map((zone) => {
        const { x, y, r } = at.get(zone.id)!
        const zoneRho = rho?.get(zone.id)
        const state = zoneRho === undefined ? 'neutral' : densityState(zoneRho)
        const here = zone.id === highlightZoneId
        const labels = labelsOf(zone.id, zone.name)
        // A zone near the top edge has its labels above it, clear of the alleys that leave downwards.
        const above = y - r < 120
        const nameY = above ? y - r - 14 - labels.length * 18 : y + r + 22
        const tagY = (i: number) => (above ? y - r - 14 - (labels.length - 1 - i) * 18 + 4 : y + r + 42 + i * 18)
        const hereY = above ? y + r + 26 : y - r - 18
        return (
          <g key={zone.id} className={`zmap__zone zmap__zone--${state}${here ? ' zmap__zone--here' : ''}`}>
            <title>{zone.name}</title>
            {here && <circle className="zmap__halo" cx={x} cy={y} r={r + 10} />}
            <circle className="zmap__disc" cx={x} cy={y} r={r} />
            <text className="zmap__letter" x={x} y={zoneRho === undefined ? y + 10 : y + 2}>
              {zone.id}
            </text>
            {zoneRho !== undefined && (
              <text className="zmap__percent" x={x} y={y + 22}>
                {copy.percent(Math.round(zoneRho * 100))}
              </text>
            )}
            <text className="zmap__name" x={x} y={nameY}>
              {zone.name}
            </text>
            {labels.map((label, i) => (
              <text key={label.text} className={`zmap__tag zmap__tag--${label.kind}`} x={x} y={tagY(i)}>
                {label.text}
              </text>
            ))}
            {here && (
              <text className="zmap__here" x={x} y={hereY}>
                {copy.youAreHere}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
