// UI copy for UGC missions (F18): the fan's upload, their moments, and the organizer's moderation.
import type { UgcConsent, UgcStatus } from '@sidequest/contracts'

export const ugc = {
  fan: {
    title: 'Your moment',
    pickPhoto: 'Take or choose a photo',
    pickClip: 'Film or choose a clip',
    clipRule: (min: number | null, max: number | null) => `${min ?? 1} to ${max ?? 15} seconds. It plays without sound.`,
    anchorRule: (station: string) => `Scan ${station} first: your moment counts within 30 minutes of it.`,
    change: 'Choose another',
    shareTitle: "Let's share the hype together",
    shareLine: 'Tick who may show it.',
    shareWhy: "It's optional: without a tick it stays yours. You can take it back at any time.",
    consentArtist: "The artist's fan recap",
    consentFestival: 'The festival recap',
    consentBrand: (brand: string) => `${brand} may see it and share it on its own pages`,
    send: 'Send my moment',
    sending: 'Sending…',
    sent: 'Sent. The festival team checks it; the points come when it is approved.',
    unreadable: 'We could not read how long this clip is. Film it again, or choose another one.',
    tooLong: (min: number | null, max: number | null) => `The clip must be ${min ?? 1} to ${max ?? 15} seconds long.`,
    status: {
      pending: 'Waiting for review',
      approved: 'Approved',
      rejected: 'Not approved',
      withdrawn: 'Taken back',
    } satisfies Record<UgcStatus, string>,
    rejectedBecause: (reason: string) => `Why: ${reason}`,
    points: (n: number) => `+${n} points`,
    sharedWith: ({ artist, festival, brand }: UgcConsent) => {
      const who = [artist && 'the artist', festival && 'the festival', brand && 'the brand'].filter(Boolean)
      return who.length > 0 ? `Shared with ${who.join(' and ')}` : 'Only you'
    },
    withdraw: 'Take it back',
    tryAgain: 'Send another one',
  },
  recap: {
    eyebrow: 'Your moment',
    caption: (quest: string) => quest,
  },
  moderation: {
    eyebrow: 'UGC moments',
    title: 'Moderation',
    lead: 'Approve a moment to give its points. Reject it with a reason the fan will see. Faces up close of people outside the crew are rejected.',
    pending: (n: number) => `Waiting (${n})`,
    done: 'Decided',
    empty: 'No moments waiting.',
    by: (nickname: string | null) => nickname ?? 'A fan',
    anchor: (station: string | null, time: string | null) => (station && time ? `${station}, check-in ${time}` : 'No anchor needed'),
    sent: (time: string) => `Sent ${time}`,
    consent: ({ artist, festival, brand }: UgcConsent) =>
      `Consent: artist ${artist ? 'yes' : 'no'} · festival ${festival ? 'yes' : 'no'} · brand ${brand ? 'yes' : 'no'}`,
    approve: 'Approve',
    reject: 'Reject',
    reason: 'Reason for the fan',
    reasonPlaceholder: 'e.g. faces up close',
    missingFile: 'The file is not on this device.',
  },
  errors: {
    no_anchor: 'Scan the QR at the station first: the moment counts within 30 minutes of it.',
    bad_media: 'This does not fit the mission: check the photo or the clip length.',
    already_done: 'You already sent a moment for this mission.',
    outside_window: 'This mission is not open right now.',
  } as Record<string, string>,
}
