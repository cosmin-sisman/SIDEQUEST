// The invented people and festivals the admin opens with. Aurora is the one that runs; the other
// rows are samples, marked as such on screen, so the platform's list is not a list of one.
import type { Account, BrandPage, FestivalAdmin, PlatformSettings, RoleId } from '@sidequest/contracts';

/** The festival whose data this app holds. */
export const LIVE_FESTIVAL = 'aurora';

const person = (id: string, name: string, role: RoleId, emailMasked: string, scopeIds: string[] = [], festivalId: string | null = LIVE_FESTIVAL): Account => ({
  id,
  name,
  emailMasked,
  status: 'active',
  membership: { role, festivalId, scopeIds },
  lastActionAt: null,
});

export const PEOPLE: Account[] = [
  person('a-irina', 'Irina', 'super_admin', 'i•••@•••.test', [], null),
  person('a-dan', 'Dan', 'platform_support', 'd•••@•••.test', [], null),
  person('a-teo', 'Teo', 'finance', 't•••@•••.test', [], null),
  person('a-ana', 'Ana', 'festival_owner', 'a•••@•••.test'),
  person('a-luca', 'Luca', 'festival_editor', 'l•••@•••.test'),
  person('a-mihai', 'Mihai', 'moderator', 'm•••@•••.test'),
  person('a-sonia', 'Sonia', 'analyst', 's•••@•••.test'),
  person('a-pavel', 'Pavel', 'station_staff', 'p•••@•••.test', ['st-pulse']),
  person('a-bea', 'Bea', 'brand_owner', 'b•••@•••.test', ['pulse']),
  person('a-nico', 'Nico', 'brand_editor', 'n•••@•••.test', ['pulse']),
  person('a-vlad', 'Vlad', 'brand_owner', 'v•••@•••.test', ['volta']),
  person('a-ostra', 'Ostra', 'artist', 'o•••@•••.test', ['ostra']),
  person('a-kim', 'Kim', 'artist_manager', 'k•••@•••.test', ['ostra', 'nova-kairo']),
  person('a-horia', 'Horia', 'festival_owner', 'h•••@•••.test', [], 'mareea'),
];

/** Where the invented people sign in with a code. `.test` is reserved: no message can reach it. */
export const PEOPLE_EMAILS: Record<string, string> = {
  'a-irina': 'irina@sidequest.test',
  'a-dan': 'dan@sidequest.test',
  'a-teo': 'teo@sidequest.test',
  'a-ana': 'ana@aurora.test',
  'a-luca': 'luca@aurora.test',
  'a-mihai': 'mihai@aurora.test',
  'a-sonia': 'sonia@aurora.test',
  'a-pavel': 'pavel@aurora.test',
  'a-bea': 'bea@pulse.test',
  'a-nico': 'nico@pulse.test',
  'a-vlad': 'vlad@volta.test',
  'a-ostra': 'ostra@aurora.test',
  'a-kim': 'kim@aurora.test',
  'a-horia': 'horia@mareea.test',
};

const ALL_ON: FestivalAdmin['modules'] = { city_quests: true, crowd_quests: true, ugc: true, photo_ai: true, copilot: true, people: true, moments: true, push: true };

export const FESTIVALS: FestivalAdmin[] = [
  { id: LIVE_FESTIVAL, name: 'Aurora 2027', city: 'Bucharest', status: 'live', days: ['2027-07-10', '2027-07-11'], modules: ALL_ON, limits: { attendees: 25_000, brands: 12, questsPerBrand: 6, boostsPerBrand: 2 }, sample: false },
  { id: 'mareea', name: 'Mareea', city: 'Constanta', status: 'preparing', days: ['2027-08-20', '2027-08-22'], modules: { ...ALL_ON, photo_ai: false }, limits: { attendees: 12_000, brands: 6, questsPerBrand: 3, boostsPerBrand: 1 }, sample: true },
  { id: 'nordlicht', name: 'Nordlicht', city: 'Cluj-Napoca', status: 'request', days: ['2027-09-04'], modules: ALL_ON, limits: { attendees: 8_000, brands: 6, questsPerBrand: 3, boostsPerBrand: 1 }, sample: true },
  { id: 'vatra', name: 'Vatra', city: 'Sibiu', status: 'ended', days: ['2026-09-11', '2026-09-13'], modules: ALL_ON, limits: { attendees: 5_000, brands: 4, questsPerBrand: 2, boostsPerBrand: 1 }, sample: true },
];

export const SETTINGS: PlatformSettings = { photoSureFrom: 0.5, boostMultiplier: 2, invitationDays: 7, supportMinutes: 30, pushPerDay: 4, quietFromHour: 1, quietToHour: 9 };

/** What fans already read about two of the brands when the demo opens. */
export const BRAND_PAGES: Record<string, BrandPage> = {
  pulse: { headline: 'Cold drinks, warm nights', story: 'Find the Pulse stand next to the food court. Bring an empty cup, leave with a full one.' },
  volta: { headline: 'Your phone lasts until the last song', story: 'Chargers, lockers and a quiet corner in the Volta tent.' },
};
