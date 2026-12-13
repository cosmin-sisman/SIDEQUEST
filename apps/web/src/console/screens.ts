// Every organizer screen, in the order of the menu, with the permission that opens it. The menu and
// the door of each screen read the same row.
import type { Permission } from '@sidequest/contracts'
import { access } from '@/copy/access'
import { adminCopy } from '@/copy/admin'
import { artistCopy } from '@/copy/artist'
import { consoleCopy } from '@/copy/console'
import { controlCopy } from '@/copy/control'
import { fanRecapCopy } from '@/copy/fan-recap'
import { fraud } from '@/copy/fraud'
import { map } from '@/copy/map'
import { messagesCopy } from '@/copy/notify'
import { questsAdmin } from '@/copy/quests-admin'
import { reportsCopy } from '@/copy/reports'
import { simulator } from '@/copy/simulator'
import { ugc } from '@/copy/ugc'

export type Screen = { name: string; needs: Permission | null; to: string }
const screen = (name: string, needs: Permission | null, to: string): Screen => ({ name, needs, to })

/** `level`: only for people of the platform, or only for the festival's; the others see both. */
export const GROUPS: { title: string | null; level?: 'platform' | 'festival'; screens: Screen[] }[] = [
  {
    title: access.nav.platform,
    level: 'platform',
    screens: [
      screen(access.nav.overview, 'festivals.view', '/platform'),
      screen(access.nav.accounts, 'accounts.view', '/team'),
      screen(access.nav.roles, 'roles.view', '/roles'),
      screen(access.nav.settings, 'defaults.view', '/settings'),
      screen(access.nav.audit, 'audit.view', '/audit'),
    ],
  },
  { title: null, screens: [screen(controlCopy.nav, 'stats.view', '/control')] },
  {
    title: controlCopy.groups.before,
    screens: [screen(questsAdmin.nav, 'quests.view', '/quest-editor'), screen(simulator.nav, 'crowd.view', '/simulator')],
  },
  {
    title: controlCopy.groups.live,
    screens: [
      screen(consoleCopy.nav.console, 'crowd.view', '/console'),
      screen(messagesCopy.nav, 'notifications.view', '/messages'),
      screen(consoleCopy.nav.places, 'crowd.view', '/campaigns'),
      screen(map.console.nav, 'crowd.view', '/zones'),
      screen(consoleCopy.nav.overview, 'stats.view', '/overview'),
      screen(fraud.nav, 'fraud.view', '/fraud'),
      screen(ugc.moderation.title, 'moderation.view', '/moderation'),
    ],
  },
  { title: controlCopy.groups.after, screens: [screen(fanRecapCopy.nav, 'stats.view', '/fan-recap')] },
  {
    title: reportsCopy.nav,
    screens: [
      screen(reportsCopy.names.fans, 'report_fans.view', '/reports/fans'),
      screen(reportsCopy.names.people, 'report_people.view', '/reports/people'),
      screen(reportsCopy.names.behaviour, 'report_behaviour.view', '/reports/behaviour'),
      screen(reportsCopy.names.festival, 'report_festival.view', '/reports/festival'),
    ],
  },
  {
    title: access.nav.festival,
    level: 'festival',
    screens: [
      screen(access.nav.team, 'team.view', '/team'),
      screen(access.nav.modules, 'festivals.view', '/festival'),
      screen(access.nav.audit, 'audit.view', '/audit'),
    ],
  },
  {
    title: controlCopy.groups.partners,
    screens: [
      screen(access.nav.partners, 'partners.view', '/partners'),
      screen(artistCopy.nav, 'artist_panel.view', `/artist/${artistCopy.navArtistId}`),
      screen(adminCopy.screens.brand.name, 'brand_stats.view', '/brand/pulse'),
      screen(controlCopy.bigScreen, null, '/screen'),
    ],
  },
]

/** The permissions that open the screen at `pathname`: any one is enough (the platform and a festival share /team). Empty for a page without a door of its own. */
export const needsAt = (pathname: string): Permission[] => GROUPS.flatMap((g) => g.screens).flatMap((s) => (s.to === pathname && s.needs ? [s.needs] : []))
