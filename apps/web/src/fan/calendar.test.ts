import { expect, test } from 'vitest'
import { calendarFile } from './calendar'

test('a concert becomes a calendar event in UTC, with a reminder 20 minutes before', () => {
  const file = calendarFile(
    [{ id: 's-08', title: 'Nova Kairo at Aurora', place: 'Main Stage, Aurora', start: '2027-07-10T22:00:00+03:00', end: '2027-07-10T23:15:00+03:00' }],
    '2027-07-06T15:00:00Z',
  )
  expect(file.split('\r\n')).toEqual(
    expect.arrayContaining(['BEGIN:VCALENDAR', 'DTSTART:20270710T190000Z', 'DTEND:20270710T201500Z', 'SUMMARY:Nova Kairo at Aurora', 'LOCATION:Main Stage\\, Aurora', 'TRIGGER:-PT20M']),
  )
})
