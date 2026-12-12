// English copy of the moved-concert banner on Now (scenario B15). Times come in as "22:00".

export const fanNotices = {
  label: 'Schedule change',
  moved: (artist: string, from: string, to: string, stage: string) => `${artist} moved: ${from} → ${to} · ${stage}`,
  dismiss: (artist: string) => `Close the notice about ${artist}`,
} as const
