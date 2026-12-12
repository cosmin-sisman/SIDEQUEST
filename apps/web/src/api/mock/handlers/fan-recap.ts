// The recaps from fans' moments (#75): the artist's and the festival's. The model edit runs only in the API.
import { actorOf, mockApp } from '../host'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'GET /api/artists/:artistId/fan-recap': (c) => mockApp().fanRecap.artistFanRecap(actorOf(c), { artistId: c.params.artistId! }),
  'GET /api/org/fan-recap': (c) => mockApp().fanRecap.festivalFanRecap(actorOf(c), undefined),
})