// English copy of the brand panel.

export const brandCopy = {
  eyebrow: 'Brand panel',
  gate: {
    title: 'Brand access',
    body: 'Enter your brand key to open your panel.',
    mockHint: (brandId: string) => `Demo mode: the key is the brand id, “${brandId}”.`,
    label: 'Brand key',
    submit: 'Open the panel',
  },
  window: (from: string, to: string) => `${from} to ${to}, festival time`,
  totals: {
    shown: 'Saw a quest',
    accepted: 'Started',
    checkedIn: 'Check-ins',
    completed: 'Completed',
    claimed: 'Rewards claimed',
  },
  quest: {
    asked: (n: number) => `Asked for ${n} ${n === 1 ? 'person' : 'people'} at the stand`,
    noLimit: 'No place limit',
    notified: 'Notified',
    opened: 'Opened',
    started: 'Started',
    arrived: 'Arrived',
    fromOtherZone: 'From another zone',
    median: (min: number | null) => (min === null ? 'No arrivals yet' : `Median ${Math.round(min)} min to the stand`),
  },
  perHour: {
    title: 'Check-ins per hour and crowding',
    simulated: 'Zone density is simulated',
    checkins: (n: number) => (n === 1 ? '1 check-in' : `${n} check-ins`),
  },
  rewards: {
    title: 'Rewards',
    claimed: 'Claimed',
    redeemed: 'Handed out',
    left: 'Stock left',
    none: 'This brand has no reward.',
  },
  noQuests: 'No festival quest for this brand yet.',
  loading: 'Loading…',
  failed: 'Could not load the panel. It retries on its own.',
} as const
