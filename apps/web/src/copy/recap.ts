// "Your night" (F14): the fan's story of the night, built only from their own check-ins.

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

export const recap = {
  link: 'Your night',
  label: 'Your night story',
  loading: 'Putting your night together…',
  error: 'Could not load your night. Try again.',
  close: 'Close',
  previous: 'Previous card',
  next: 'Next card',
  card: (i: number, total: number) => `Card ${i} of ${total}`,

  artistsTitle: 'You saw',
  noArtists: 'No sets checked in yet. Scan a stage code at the next set.',
  set: (stage: string, time: string) => `${stage} · ${time}`,
  discoveredTitle: 'New for you',
  discoveredLead: 'An artist you did not pick at the start.',
  questsLine: (n: number) => plural(n, 'quest'),
  pointsLine: (n: number) => plural(n, 'point'),
  rewardsTitle: 'Rewards',
  brandsTitle: 'Stands you visited',
  aiAssisted: 'AI-assisted',

  share: 'Share',
  copied: 'Link copied',
  copyFailed: 'Could not copy the link',
  shareText: (festival: string, quests: number, points: number) =>
    `My night at ${festival}: ${plural(quests, 'quest')}, ${plural(points, 'point')}. Join in on SIDEQUEST.`,
}
