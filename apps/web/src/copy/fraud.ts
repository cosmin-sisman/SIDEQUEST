// The fraud screen (scenario B16): flagged check-ins wait for a person's decision.

const minutes = (n: number) => `${n} min`

export const fraud = {
  nav: 'Fraud',
  title: 'Fraud',
  lead: 'A flag never blocks a fan: the points stay until you decide. Every decision is recorded.',
  open: 'To review',
  decided: 'Decided',
  none: 'No flagged check-ins.',
  noneDecided: 'Nothing decided yet.',
  kind: 'Impossible travel',
  unknownFan: 'Unknown fan',
  route: (from: string, to: string) => `${from} → ${to}`,
  apart: (apart: number, walk: number) => `${minutes(apart)} apart · walking takes ${minutes(walk)}`,
  points: (n: number) => `${n} points`,
  reason: 'Reason',
  reasonHint: 'Required to cancel points',
  cancel: 'Cancel points',
  ignore: 'Ignore',
  cancelled: (n: number, reason: string | null) => `Points cancelled (${n})${reason ? `: ${reason}` : ''}`,
  ignored: 'Ignored, points kept',
}
