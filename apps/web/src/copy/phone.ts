// English copy of the quests that use the rest of the phone, the photo quests, the crowd quests and
// the quest search. No real app or brand is named: the fan's own apps open, whichever they are.
import type { QuestAction, QuestPhase, QuestView } from '@sidequest/contracts'

export const phone = {
  open: 'Open the quest',
  /** Where a quest without a zone happens, on its card. */
  place: (q: QuestView): string => {
    if (q.location.kind === 'city') return `In the city · ${q.location.address.split(',')[0]}`
    if (q.verification === 'photo_ai') return 'Photo, checked by AI on your phone'
    if (q.action) return phone.actions[q.action].place
    if (q.phase === 'festival' && q.type !== 'crew' && q.type !== 'ugc') return 'Anywhere at the festival'
    return 'In the app'
  },
  actions: {
    map: { place: 'In the city' },
    ride: { place: 'Entrance' },
    calendar: { place: 'With your calendar' },
    wallet: { place: 'With your phone wallet' },
    music: { place: 'With your music app' },
    cashless: { place: 'Food court · wristband' },
    share: { place: 'On your own feed' },
  } satisfies Record<QuestAction, { place: string }>,

  map: { open: 'Open in maps', note: 'Opens your map app with the way there.' },
  ride: {
    title: 'Going your way',
    riders: [
      { name: 'Ilinca', to: 'Piața Romană', at: '02:15' }, // english-check: allow — a proper name keeps its Romanian spelling
      { name: 'Radu', to: 'Piața Victoriei', at: '02:30' }, // english-check: allow — a proper name keeps its Romanian spelling
      { name: 'Sara', to: 'Tineretului', at: '02:30' },
    ],
    leaves: (to: string, at: string) => `to ${to}, around ${at}`,
    demo: 'Demo: these three fans are simulated.',
    open: 'Open a ride app',
    note: 'A car cannot be checked, so it earns nothing. The shuttle does: scan the QR next to its door.',
  },
  calendar: {
    add: (n: number) => (n === 1 ? 'Add 1 concert' : `Add ${n} concerts`),
    none: 'Your schedule is empty. Pick a few concerts first.',
    pick: 'Choose concerts',
    note: 'A real calendar file. It opens in whatever calendar you use.',
    event: (artist: string) => `${artist} at Aurora`,
  },
  wallet: {
    title: 'Aurora 2027',
    fan: 'Fan pass',
    points: 'points',
    add: 'Add to phone wallet',
    added: 'In your wallet',
    note: 'Demo: the card is only shown here. A real one is signed with the festival’s wallet account.',
  },
  music: {
    connect: 'Connect your music',
    reading: 'Reading what you play…',
    title: 'You would love these',
    because: (genres: string) => `because you play ${genres}`,
    follow: 'Great, remember them',
    none: 'Everyone who fits is in your schedule already. Try the blind listen instead.',
    note: 'Demo: it reads the tastes you picked in SIDEQUEST, not a real music account.',
  },
  cashless: {
    title: 'Your wristband',
    balance: (lei: number) => `${lei} lei`,
    pay: 'Pay 18 lei for a lemonade',
    paid: 'Paid. The till confirmed it.',
    note: 'Demo: no real money. At the festival, the till sends the confirmation.',
  },
  share: {
    line: 'I let a festival give me quests tonight. #AuroraQuest',
    edit: 'Your words',
    go: 'Share it',
    copied: 'Copied. Paste it wherever your people are.',
  },

  photo: {
    title: 'Show it to your phone',
    note: 'The AI runs on this phone and only looks for the object. It does not know brands, and it does not look at who is in the picture.',
    take: 'Take or choose a photo',
    again: 'Try another photo',
    loading: 'Waking the AI up. The first time takes a few seconds.',
    looking: 'Looking…',
    found: (label: string, percent: number) => `I see a ${label}, ${percent}% sure.`,
    other: (label: string) => `I see a ${label}, but not what the quest asks for.`,
    nothing: 'I am not sure what this is.',
    wants: (labels: string[]) => `Looking for: ${labels.join(', ')}`,
    get: 'Get the points',
    send: 'Let a person check it',
    sent: 'Sent to the festival team. You get the points if they say yes.',
    failed: 'The AI did not load. Let a person check the photo.',
    unreadable: 'We could not open this photo. Try another one.',
    approvedByAi: 'Checked by the AI on your phone.',
    approvedByPerson: 'A person looked and said yes.',
  },

  crowd: {
    eyebrow: 'Just opened',
    title: (zones: string[]) => `${zones.join(' and ')} ${zones.length === 1 ? 'is' : 'are'} full right now`,
    lead: 'These are where there is room. They close when the crowd spreads.',
    more: (n: number) => `${n} more in Quests`,
    group: 'Open because of the crowd',
  },

  groups: { crowd: 'Open because of the crowd', photo: 'With your camera', phone: 'With your phone', city: 'In the city', rest: 'At the festival', pre: 'On the road', after: 'After' },

  search: {
    title: 'Ask for a quest',
    placeholder: 'In your words',
    label: 'What do you feel like doing?',
    go: 'Find',
    thinking: 'Waking the AI up…',
    note: 'The AI runs on your phone and reads the meaning, not the words. What you type stays here.',
    without: 'Found by keywords: the AI did not load.',
    none: 'Nothing like that right now. Try other words.',
    results: 'Closest to what you said',
    understood: (line: string) => `Also took into account: ${line}`,
    clear: 'Clear',
    examples: {
      pre: ['surprise me with music', 'something to see in the city', 'what should I pack', 'go with my friends'],
      festival: ['I am hungry and I hate queues', 'something calm, away from people', 'how do I get home tonight', 'meet somebody new'],
      after: ['a calm walk in the park', 'share my weekend', 'what is next'],
    } satisfies Record<QuestPhase, string[]>,
  },

  moderation: {
    saw: (label: string, percent: number) => `AI on the phone saw: ${label}, ${percent}%`,
    sawNothing: 'AI on the phone saw nothing it was asked for',
    byAi: 'by the AI on the phone',
  },
  errors: { no_anchor: 'Scan the QR at the stand first: that is how we know the cup is from there.' } as Record<string, string>,
} as const
