// What each role may do (spec §10.5), and which permission each call of the domain needs. Data only:
// `access.ts` reads it. A call that is missing from CALLS is refused to every account.
import type { FestivalModule, PermissionAction, PermissionModule, RoleId, RoleLevel } from '@sidequest/contracts';

export const LEVEL: Record<RoleId, RoleLevel> = {
  super_admin: 'platform',
  platform_support: 'platform',
  finance: 'platform',
  festival_owner: 'festival',
  festival_editor: 'festival',
  moderator: 'festival',
  station_staff: 'station',
  analyst: 'festival',
  brand_owner: 'brand',
  brand_editor: 'brand',
  artist: 'artist',
  artist_manager: 'artist',
};
export const ROLES = Object.keys(LEVEL) as RoleId[];

type Actions = readonly PermissionAction[];
/** The actions that exist for each module: the cells of the matrix. */
export const MODULE_ACTIONS: Record<PermissionModule, Actions> = {
  festivals: ['view', 'create', 'edit'],
  accounts: ['view', 'create', 'edit'],
  roles: ['view', 'edit'],
  defaults: ['view', 'edit'],
  support: ['create'],
  program: ['view', 'edit'],
  crowd: ['view', 'edit'],
  quests: ['view', 'create', 'edit', 'approve'],
  stations: ['view', 'approve'],
  notifications: ['view', 'create', 'edit', 'approve'],
  moderation: ['view', 'approve'],
  fraud: ['view', 'approve'],
  partners: ['view', 'create', 'edit', 'approve'],
  team: ['view', 'create', 'edit'],
  stats: ['view'],
  audit: ['view'],
  brand_stats: ['view'],
  brand_quests: ['view', 'create'],
  brand_boosts: ['view', 'create'],
  brand_page: ['view', 'edit'],
  brand_messages: ['view', 'create'],
  brand_notifications: ['view', 'create'],
  brand_team: ['view', 'create', 'edit'],
  artist_panel: ['view'],
  artist_notifications: ['view', 'create'],
  report_fans: ['view', 'export'],
  report_behaviour: ['view', 'export'],
  report_festival: ['view', 'export'],
  report_people: ['view', 'export'],
};
export const MODULES = Object.keys(MODULE_ACTIONS) as PermissionModule[];

const PLATFORM_ONLY: PermissionModule[] = ['accounts', 'roles', 'defaults', 'support'];
const BRAND: PermissionModule[] = ['brand_stats', 'brand_quests', 'brand_boosts', 'brand_page', 'brand_messages', 'brand_notifications', 'brand_team'];
const ARTIST: PermissionModule[] = ['artist_panel', 'artist_notifications'];

type Grants = Partial<Record<PermissionModule, Actions>>;
const all = (...modules: PermissionModule[]): Grants => Object.fromEntries(modules.map((m) => [m, MODULE_ACTIONS[m]]));
const view = (...modules: PermissionModule[]): Grants => Object.fromEntries(modules.map((m) => [m, ['view'] as const]));

/** What a role holds before the super admin changes anything. The detailed reports (`report_*`) start with the super admin only: the others get them when they are given. */
export const BASE: Record<RoleId, Grants> = {
  super_admin: all(...MODULES),
  platform_support: {
    ...view('festivals', 'roles', 'program', 'crowd', 'quests', 'stations', 'fraud', 'partners', 'team', 'stats', 'audit', 'brand_stats', 'artist_panel'),
    ...all('accounts', 'support', 'moderation'),
    // The platform sees every message and can stop one; it never writes to a festival's fans.
    notifications: ['view', 'edit'],
  },
  finance: view('festivals', 'partners', 'stats', 'audit'),
  festival_owner: {
    ...view('brand_stats', 'brand_quests', 'brand_boosts', 'brand_page', 'brand_messages', 'brand_notifications', 'artist_panel', 'artist_notifications', 'audit'),
    ...all('program', 'crowd', 'quests', 'stations', 'notifications', 'moderation', 'fraud', 'partners', 'team', 'stats'),
    festivals: ['view', 'edit'],
  },
  festival_editor: {
    ...view('stations', 'partners', 'stats', 'brand_stats', 'brand_quests', 'artist_panel'),
    ...all('program', 'crowd', 'quests', 'notifications'),
  },
  moderator: all('moderation', 'fraud'),
  station_staff: all('stations'),
  analyst: view('stats', 'crowd', 'partners', 'brand_stats', 'artist_panel'),
  brand_owner: all(...BRAND),
  brand_editor: all('brand_stats', 'brand_quests', 'brand_boosts', 'brand_page', 'brand_messages', 'brand_notifications'),
  artist: all(...ARTIST),
  artist_manager: all(...ARTIST),
};

/**
 * Rules above any role: a cell they fix cannot be changed by anyone. `undefined`: the super admin decides.
 * - The super admin holds everything, always, so the platform cannot lock itself out.
 * - A partner never gets past its own brand or artist, and a festival never reaches the platform's modules.
 * - Finance only reads. Only a festival's owner and editor send notifications to fans.
 */
export function fixedByRule(role: RoleId, module: PermissionModule, action: PermissionAction): boolean | undefined {
  if (role === 'super_admin') return true;
  const level = LEVEL[role];
  if (level === 'brand') return BRAND.includes(module) ? undefined : false;
  if (level === 'artist') return ARTIST.includes(module) ? undefined : false;
  if (level === 'station') return module === 'stations' ? undefined : false;
  // Only a partner's own people ask in its name; the festival and the platform look and answer.
  if ((BRAND.includes(module) || ARTIST.includes(module)) && action !== 'view') return false;
  if (level === 'festival' && (PLATFORM_ONLY.includes(module) || (module === 'festivals' && action === 'create'))) return false;
  if (role === 'finance' && action !== 'view') return false;
  if (role === 'platform_support' && (module === 'roles' || module === 'defaults') && action === 'edit') return false;
  if (module === 'notifications' && (action === 'create' || action === 'approve') && role !== 'festival_owner' && role !== 'festival_editor') return false;
  return undefined;
}

/** `open`: any signed-in account. `own:view`, `own:write`: the slice checks it itself (it depends on whose account or brand it is). */
export type Need = `${PermissionModule}.${PermissionAction}` | 'open' | 'own:view' | 'own:write';

/** Every staff call of the domain, as `slice.function`, with what it needs. */
export const CALLS: Record<string, Need> = {
  'org.festival': 'open',
  'org.clock': 'open',
  'org.density': 'crowd.view',
  'org.setClock': 'program.edit',
  'org.moveConcert': 'program.edit',
  'org.setZoneDensity': 'crowd.edit',
  'sim.report': 'crowd.view',
  'campaign.flow': 'crowd.view',
  'campaign.overview': 'stats.view',
  'campaign.setQuestLimit': 'quests.edit',
  'campaign.setZoneLimit': 'crowd.edit',
  'campaign.setCampaign': 'notifications.approve',
  'quests.list': 'quests.view',
  'quests.createQuest': 'quests.create',
  'quests.updateQuest': 'quests.edit',
  'assistant.pending': 'quests.view',
  'assistant.approve': 'quests.approve',
  'assistant.dismiss': 'quests.approve',
  'assistant.mine': 'brand_quests.view',
  'assistant.context': 'brand_quests.create',
  'assistant.propose': 'brand_quests.create',
  'fraud.flags': 'fraud.view',
  'fraud.decide': 'fraud.approve',
  'ugc.queue': 'moderation.view',
  'ugc.moderate': 'moderation.approve',
  'fanRecap.festivalFanRecap': 'stats.view',
  'fanRecap.artistFanRecap': 'artist_panel.view',
  'artist.stats': 'artist_panel.view',
  'artist.now': 'program.edit',
  'checkin.station': 'stations.view',
  'checkin.redeemReward': 'stations.approve',
  'journey.big': 'open',
  'journey.overview': 'stats.view',
  'journey.launchMoment': 'notifications.create',
  'journey.simulateCrowd': 'crowd.edit',
  'brand.stats': 'brand_stats.view',
  'notify.board': 'notifications.view',
  'notify.reach': 'notifications.view',
  'notify.send': 'notifications.create',
  'notify.decide': 'notifications.approve',
  'notify.stop': 'notifications.edit',
  'notify.asked': 'own:view',
  'notify.ask': 'own:write',
  'partners.list': 'partners.view',
  'partners.admin': 'own:view',
  'partners.setPolicy': 'partners.edit',
  'partners.requestBoost': 'brand_boosts.create',
  'partners.decideBoost': 'partners.approve',
  'partners.sendPage': 'brand_page.edit',
  'partners.decidePage': 'partners.approve',
  'partners.sendMessage': 'own:write',
  'access.me': 'open',
  'access.team': 'own:view',
  'access.invite': 'own:write',
  'access.revokeInvitation': 'own:write',
  'access.patchAccount': 'own:write',
  'access.accounts': 'accounts.view',
  'access.roles': 'roles.view',
  'access.setPermission': 'roles.edit',
  'access.festivals': 'festivals.view',
  'access.createFestival': 'festivals.create',
  'access.patchFestival': 'festivals.edit',
  'access.settings': 'defaults.view',
  'access.patchSettings': 'defaults.edit',
  'access.overview': 'festivals.view',
  'access.audit': 'audit.view',
  'reports.fans': 'report_fans.view',
  'reports.behaviour': 'report_behaviour.view',
  'reports.festival': 'report_festival.view',
  'reports.people': 'report_people.view',
  // They write to the audit log under the caller's own name, so a support visit cannot make them.
  'reports.openFan': 'own:write',
  'reports.exportReport': 'own:write',
  'access.startSupport': 'support.create',
  'access.endSupport': 'open',
  // Public: anyone may call them, so an account may too.
  'access.invitation': 'open',
  'access.accept': 'open',
  'access.publicSettings': 'open',
  'partners.pages': 'open',
  'signin.options': 'open',
  'signin.sendCode': 'open',
  'signin.staffCode': 'open',
  'signin.staffPassword': 'open',
  'signin.staffRegister': 'open',
  'signin.signOut': 'open',
};

/** Calls that stop when the festival turns a module off, whoever makes them. */
export const CALL_MODULE: Record<string, FestivalModule> = {
  'fan.copilot': 'copilot',
  'ugc.submit': 'ugc',
  'journey.wantMate': 'people',
  'journey.createCrew': 'people',
  'journey.joinCrew': 'people',
  'journey.launchMoment': 'moments',
  'campaign.setCampaign': 'push',
};
