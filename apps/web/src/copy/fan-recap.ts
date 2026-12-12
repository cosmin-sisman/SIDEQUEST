// English copy of the recaps made from fans' moments (#75): the artist panel's section and the organizer's screen.

export const fanRecapCopy = {
  nav: 'Fan recap',
  title: 'Fan recap',
  artistSection: "Your fans' night",
  festivalSection: 'The festival, by its fans',
  label: (title: string) => `${title}, a story from fans' moments`,
  /** Only when a model chose, ordered and captioned the moments. */
  aiEdited: "AI-edited from fans' clips",
  /** The template: time order and plain captions. */
  fromFans: "Made from fans' clips",
  shared: (n: number) => (n === 1 ? '1 moment shared by fans' : `${n} moments shared by fans`),
  picked: (shown: number, shared: number) => `The story shows ${shown} of the ${shared} moments fans shared with you.`,
  consentNote: 'Only moments a moderator approved and the fan agreed, at upload, to share with this audience.',
  empty: "No shared moments yet. Fans add theirs with one tap: let's share the hype together.",
  mediaMissing: 'This moment is not available on this device.',
  loading: 'Loading the fans’ moments…',
  failed: 'Could not load the fans’ moments. It retries on its own.',
}
