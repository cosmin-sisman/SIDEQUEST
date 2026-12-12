// The brand panel (brand slice).
import { actorOf, mockApp } from '../host'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'GET /api/brands/:brandId/stats': (c) => mockApp().brand.stats(actorOf(c), { brandId: c.params.brandId! }),
})
