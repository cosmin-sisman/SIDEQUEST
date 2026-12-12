// The simulator screen (scenario B18, demo minute 3:20). Every number on it is a model's.

const pct = (x: number) => `${Math.round(x * 100)}%`

export const simulator = {
  nav: 'Simulator',
  title: 'Simulator',
  label: 'SIMULATION',
  lead: 'A model with assumptions, not a measurement. Saturday 18:00–24:00, the same simulated crowd run twice: without notifications and with them.',
  without: 'Without notifications',
  with: (c: number) => `With notifications · c = ${c.toFixed(2)}`,
  hypotheses: 'If a different share follows a notification (c)',
  hypothesis: (c: number) => `c = ${c.toFixed(2)}`,

  visits: 'Brand stand visits',
  crowdMinutes: 'Minutes over 85%, between sets',
  crowdMinutesHint: (zones: string[]) => `Zone-minutes in ${zones.join(', ')}: where people go between sets.`,
  newFans: (artist: string) => `New fans for ${artist}`,
  newFansHint: 'No hip-hop in their taste, not in their plan; did a quest at the Forest Stage, then stayed 15+ minutes of the set.',
  peak: 'Busiest zone',
  peakValue: (name: string, rho: number) => `${name} · ${pct(rho)}`,
  stages: (minutes: number) =>
    `At the stages: ${minutes} zone-minutes over 85% in every run. Concert crowds; notifications don't move people out of a set.`,

  assumptionsTitle: 'Assumptions',
  assumptions: (a: {
    agents: number
    attendance: number
    adoption: number
    firstWaveStartRate: number
    placesPerWave: number
    waveEveryMin: number
    seed: number
  }) => [
    `${a.attendance.toLocaleString('en-GB')} people, simulated as ${a.agents.toLocaleString('en-GB')} agents, 1-minute steps, seed ${a.seed}`,
    `${pct(a.adoption)} have the app (a); c is unknown, so three values`,
    `Waves every ${a.waveEveryMin} min, ${a.placesPerWave} places per quest, the first wave assuming ${pct(a.firstWaveStartRate)} start`,
    'Followers take the planner’s first pick and avoid zones over 85%; others only stop at a full zone',
  ],
  notified: (notified: number, started: number) => `${notified.toLocaleString('en-GB')} notified · ${started.toLocaleString('en-GB')} started`,
  loading: 'Running the simulation…',
} as const
