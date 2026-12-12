// The artist panel (artist slice). GET /api/now, which records what it recommends, is in fan.ts.
import { actorOf, mockApp } from '../host'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'GET /api/artists/:artistId/stats': (c) => mockApp().artist.stats(actorOf(c), { artistId: c.params.artistId! }),
})
