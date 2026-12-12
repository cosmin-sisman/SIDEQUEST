// The brand's campaign assistant (F17): the brand writes an objective, gets 3 proposals, the organizer decides.

export const campaignAssistant = {
  title: 'Campaign assistant',
  lead: 'Say what you want in your own words. The assistant proposes 3 quests; the organizer approves them before any fan sees one.',
  objective: 'Your objective',
  placeholder: '300 visits between 15 and 18, hip-hop audience, 200 prizes',
  propose: 'Propose 3 quests',
  proposing: 'Proposing…',
  tooShort: 'Write at least 10 characters.',
  none: 'No proposals yet.',
  source: { ai: 'AI-assisted', template: 'From a template', brand: 'Written by the brand' },
  status: { proposed: 'Waiting for the organizer', approved: 'Approved', dismissed: 'Dismissed' },
  simulation: 'SIMULATION',
  estimate: (visits: number, extra: number, from: string, to: string) =>
    `${visits} visits to your stands ${from} → ${to} (${extra >= 0 ? '+' : ''}${extra} with this quest)`,
  points: (n: number) => `${n} points`,
  minutes: (n: number) => `${n} min`,
  places: (n: number | null) => (n === null ? 'No limit' : `${n} places`),
  anyTime: 'Any time',
  selfConfirmed: 'Fan confirms',
  adults: '18+',
  problems: 'Breaks a rule',
  // The organizer's side, in the quest editor.
  pendingTitle: 'Brand proposals',
  pendingNone: 'No proposals waiting.',
  approve: 'Approve',
  dismiss: 'Dismiss',
  from: (brand: string) => `From ${brand}`,
  objectiveQuote: (objective: string) => `“${objective}”`,
}
