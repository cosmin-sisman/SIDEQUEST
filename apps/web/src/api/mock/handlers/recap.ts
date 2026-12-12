// The fan's night recap (F14). In mock mode the titles stay the domain's template; the API adds AI titles.
import { actorOf, mockApp } from '../host'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'GET /api/me/recap': (c) => mockApp().recap.mine(actorOf(c), undefined),
})
