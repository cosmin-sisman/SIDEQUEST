// English copy of the big screen (demo minute 0:00: the jury scans and joins).

export const screenCopy = {
  scan: 'Scan to join',
  scanAlt: 'QR code that opens the join page',
  orOpen: 'or open',
  joined: (n: number) => (n === 1 ? 'fan joined' : 'fans joined'),
  mockNote: 'Demo mode: this screen and each phone keep their own data.',
  unlock: 'Organizer key, for the clock and the live count',
  unlockSubmit: 'Show',
} as const
