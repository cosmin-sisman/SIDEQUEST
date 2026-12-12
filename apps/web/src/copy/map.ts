// The zone map's words, on the console's Zones screen and the fan's Map screen.
export const map = {
  label: (festival: string) => `${festival} schematic map`,
  minutes: (n: number) => `${n} min`,
  percent: (n: number) => `${n}%`,
  youAreHere: 'You are here',
  notToScale: 'Schematic, not to scale. Times are walking minutes between zone centres.',
  console: { nav: 'Zones', title: 'Zones' },
  fan: { link: 'Map', title: 'Festival map', back: 'Back to Now', pickZone: 'Pick where you are on Now to see yourself on the map.' },
}
