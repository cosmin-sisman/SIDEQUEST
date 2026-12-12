// The organizer's console (org slice): the festival with its moved sets, the clock, zone density.
import { PatchConcertRequest, SetClockRequest } from '@sidequest/contracts'
import { actorOf, mockApp } from '../host'
import { defineHandlers } from '../registry'
import { parseBody } from '../parse'

export const handlers = defineHandlers({
  'GET /api/festival': (c) => mockApp().org.festival(actorOf(c), undefined),
  'GET /api/org/clock': (c) => mockApp().org.clock(actorOf(c), undefined),
  'POST /api/org/clock': (c) => mockApp().org.setClock(actorOf(c), parseBody(SetClockRequest, c.body)),
  'GET /api/org/density': (c) => mockApp().org.density(actorOf(c), undefined),
  'PATCH /api/org/sets/:concertId': (c) =>
    mockApp().org.moveConcert(actorOf(c), { ...parseBody(PatchConcertRequest, c.body), concertId: c.params.concertId! }),
})
