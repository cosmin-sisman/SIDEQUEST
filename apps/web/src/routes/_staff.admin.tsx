import { createFileRoute, Link, linkOptions } from '@tanstack/react-router'
import { adminCopy as copy } from '@/copy/admin'
import { Panel } from '@/console/StaffFrame'
import { surface } from '@/surface'

export const Route = createFileRoute('/_staff/admin')({ component: AdminScreen })

type Role = keyof typeof copy.roles
type ScreenId = keyof typeof copy.screens

/** Every staff screen by role. The page itself is open: each screen asks who you are. */
const GROUPS = [
  {
    role: 'platform',
    screens: [
      { id: 'platform', link: linkOptions({ to: '/platform' }) },
      { id: 'team', link: linkOptions({ to: '/team' }) },
      { id: 'roles', link: linkOptions({ to: '/roles' }) },
      { id: 'audit', link: linkOptions({ to: '/audit' }) },
    ],
  },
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
      { id: 'partners', link: linkOptions({ to: '/partners' }) },
      { id: 'festival', link: linkOptions({ to: '/festival' }) },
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
  { role: 'bigScreen', screens: [{ id: 'screen', link: linkOptions({ to: '/screen' }) }, ...(surface ? [] : [{ id: 'demo' as const, link: linkOptions({ to: '/demo' }) }])] },
] satisfies { role: Role; screens: { id: ScreenId; link: object }[] }[]

function AdminScreen() {
  return (
    <div className="console">
      <h1 className="Display-L">{copy.title}</h1>
      <p className="Body-M console__muted">{copy.lead}</p>
      <Link to="/signin" className="Title-S console__hublink">
        {copy.signIn}
      </Link>
      <div className="console__hubgrid">
        {GROUPS.map(({ role, screens }) => (
          <Panel key={role} eyebrow={copy.roles[role]}>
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
