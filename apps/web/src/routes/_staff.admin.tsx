import { createFileRoute, Link, linkOptions } from '@tanstack/react-router'
import { apiMode } from '@/api/client'
import { adminCopy as copy } from '@/copy/admin'
import { Panel } from '@/console/StaffFrame'

export const Route = createFileRoute('/_staff/admin')({ component: AdminScreen })

type Role = keyof typeof copy.roles
type ScreenId = keyof typeof copy.screens

/** Every staff screen by role. The page itself has no key: each screen keeps its own gate. */
const GROUPS = [
  {
    role: 'organizer',
    screens: [
      { id: 'control', link: linkOptions({ to: '/control' }) },
      { id: 'console', link: linkOptions({ to: '/console' }) },
      { id: 'campaigns', link: linkOptions({ to: '/campaigns' }) },
      { id: 'overview', link: linkOptions({ to: '/overview' }) },
      { id: 'zones', link: linkOptions({ to: '/zones' }) },
      { id: 'fraud', link: linkOptions({ to: '/fraud' }) },
      { id: 'moderation', link: linkOptions({ to: '/moderation' }) },
      { id: 'questEditor', link: linkOptions({ to: '/quest-editor' }) },
      { id: 'simulator', link: linkOptions({ to: '/simulator' }) },
      { id: 'fanRecap', link: linkOptions({ to: '/fan-recap' }) },
    ],
  },
  {
    role: 'stand',
    screens: [{ id: 'station', link: linkOptions({ to: '/station/$stationId', params: { stationId: 'st-pulse' } }) }],
  },
  {
    role: 'brand',
    screens: [{ id: 'brand', link: linkOptions({ to: '/brand/$brandId', params: { brandId: 'pulse' } }) }],
  },
  {
    role: 'artist',
    screens: [{ id: 'artist', link: linkOptions({ to: '/artist/$artistId', params: { artistId: 'ostra' } }) }],
  },
  { role: 'bigScreen', screens: [{ id: 'screen', link: linkOptions({ to: '/screen' }) }, { id: 'demo', link: linkOptions({ to: '/demo' }) }] },
] satisfies { role: Role; screens: { id: ScreenId; link: object }[] }[]

function keyLine(key: string | null) {
  if (key === null) return copy.key.none
  return apiMode === 'mock' ? copy.key.label(key) : copy.key.live
}

function AdminScreen() {
  return (
    <div className="console">
      <h1 className="Display-L">{copy.title}</h1>
      <p className="Body-M console__muted">{copy.lead}</p>
      <div className="console__hubgrid">
        {GROUPS.map(({ role, screens }) => (
          <Panel
            key={role}
            eyebrow={copy.roles[role].title}
            aside={<span className="Caption console__muted">{keyLine(copy.roles[role].key)}</span>}
          >
            <ul className="console__list">
              {screens.map(({ id, link }) => (
                <li key={id} className="console__hubitem">
                  <Link {...link} className="Title-S console__hublink">
                    {copy.screens[id].name}
                  </Link>
                  <span className="Body-S console__muted">{copy.screens[id].does}</span>
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </div>
  )
}
