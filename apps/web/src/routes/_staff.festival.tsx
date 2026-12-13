import type { FestivalLimits } from '@sidequest/contracts'
import { createFileRoute } from '@tanstack/react-router'
import { useFestivals } from '@/console/access'
import { useFestival } from '@/console/api'
import { ModuleSwitches } from '@/console/Modules'
import { Panel, Pending, StaffFrame } from '@/console/StaffFrame'
import { access } from '@/copy/access'

const copy = access.modules

/** The festival's own settings: what runs, and what the contract says. */
export const Route = createFileRoute('/_staff/festival')({ component: FestivalScreen })

function FestivalScreen() {
  const festivals = useFestivals()
  const id = useFestival().data?.id
  const festival = festivals.data?.find((f) => f.id === id) ?? festivals.data?.[0]
  return (
    <StaffFrame title={copy.title}>
      <p className="Body-M console__muted">{copy.lead}</p>
      {festival ? (
        <>
          {festival.sample && <p className="Body-Strong">{access.platform.sampleNote}</p>}
          <Panel eyebrow={festival.name}>
            <ModuleSwitches festival={festival} />
          </Panel>
          <Panel eyebrow={access.platform.limitsTitle}>
            <dl className="console__counts">
              {(Object.keys(access.platform.limits) as (keyof FestivalLimits)[]).map((key) => (
                <div key={key} className="console__count">
                  <dt className="Label console__muted">{access.platform.limits[key]}</dt>
                  <dd className="Mono-M">{festival.limits[key].toLocaleString('en-GB')}</dd>
                </div>
              ))}
            </dl>
            <p className="Body-S console__muted">{copy.contract}</p>
          </Panel>
        </>
      ) : (
        <Pending error={festivals.error} />
      )}
    </StaffFrame>
  )
}
