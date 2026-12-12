// English copy of the artist panel. The new-fan definition comes from the API (§10.1), as written there.

export const artistCopy = {
  nav: 'Artist: Ostra',
  /** The artist the console's nav opens. */
  navArtistId: 'ostra',
  eyebrow: 'Artist panel',
  gate: {
    title: 'Artist access',
    body: 'Enter your artist key to open your panel.',
    mockHint: (artistId: string) => `Demo mode: the key is the artist id, “${artistId}”.`,
    label: 'Artist key',
    submit: 'Open the panel',
  },
  set: (stage: string, from: string, to: string) => `${stage}, ${from}–${to}`,
  newFans: 'New fans',
  newFansNote: 'From recorded events only. A yes to a song without the name counts as the first step.',
  funnel: {
    title: 'Discovery funnel',
    recommended: 'Recommended',
    seen: 'Saw or heard',
    started: 'Started',
    checkedIn: 'Checked in at the set',
    newFans: 'New fans',
  },
  sources: {
    title: 'Where the new fans came from',
    zone: (zone: string) => `From ${zone}`,
    unknownZone: 'Zone unknown',
    road: 'Before the festival',
    count: (n: number) => (n === 1 ? '1 new fan' : `${n} new fans`),
    none: 'No new fans yet.',
  },
  definitionTitle: 'Who counts as a new fan',
  loading: 'Loading…',
  failed: 'Could not load the panel. It retries on its own.',
} as const
