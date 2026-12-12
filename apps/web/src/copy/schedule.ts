// English copy of the fan's Schedule screen, beside the shared strings in copy/fan.ts (fan.schedule).

export const scheduleCopy = {
  mine: 'My schedule',
  mineEmpty: 'Nothing yet. Add the concerts you don’t want to miss.',
  remove: 'Remove',
  lineup: 'Line-up',
  done: 'Five concerts chosen',
  /** "Sat 10 Jul" for a festival day. */
  day: (isoDate: string) =>
    new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(
      Date.parse(`${isoDate}T12:00:00Z`),
    ),
}
