// Joining and the fan's own profile (lane A's session slice).
import { actorOf, mockApp } from '../host'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'POST /api/users': (c) => mockApp().session.join(actorOf(c), c.body),
  'GET /api/me': (c) => mockApp().session.me(actorOf(c), undefined),
})
