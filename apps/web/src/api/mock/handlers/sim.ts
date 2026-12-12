// The crowd simulator (sim slice): the evening without and with notifications. A SIMULATION.
import { actorOf, mockApp } from '../host'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'GET /api/sim': (c) => mockApp().sim.report(actorOf(c), undefined),
})
