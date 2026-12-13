// The fan's concerts as a calendar file (RFC 5545), made in the browser.
export type CalendarEvent = { id: string; title: string; place: string; start: string; end: string }

const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '')
const text = (value: string) => value.replace(/[\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')

export function calendarFile(events: readonly CalendarEvent[], nowIso: string): string {
  const lines = events.flatMap((e) => [
    'BEGIN:VEVENT',
    `UID:${e.id}@sidequest`,
    `DTSTAMP:${stamp(nowIso)}`,
    `DTSTART:${stamp(e.start)}`,
    `DTEND:${stamp(e.end)}`,
    `SUMMARY:${text(e.title)}`,
    `LOCATION:${text(e.place)}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${text(e.title)}`,
    'TRIGGER:-PT20M',
    'END:VALARM',
    'END:VEVENT',
  ])
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SIDEQUEST//Aurora//EN', ...lines, 'END:VCALENDAR', ''].join('\r\n')
}

export function downloadCalendar(events: readonly CalendarEvent[]) {
  const url = URL.createObjectURL(new Blob([calendarFile(events, new Date().toISOString())], { type: 'text/calendar' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'aurora.ics'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
