// Messages to fans and the fan's notification list (notify slice).
import { AskBroadcastRequest, BroadcastDraft, DecideBroadcastRequest, NotificationPrefs, SendBroadcastRequest } from '@sidequest/contracts'
import { actorOf, mockApp } from '../host'
import { parseBody } from '../parse'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'GET /api/org/broadcasts': (c) => mockApp().notify.board(actorOf(c), undefined),
  'POST /api/org/broadcasts': (c) => mockApp().notify.send(actorOf(c), parseBody(SendBroadcastRequest, c.body)),
  'POST /api/org/broadcasts/reach': (c) => mockApp().notify.reach(actorOf(c), parseBody(BroadcastDraft.pick({ kind: true, audience: true, push: true }), c.body)),
  'POST /api/org/broadcasts/:id/decide': (c) => mockApp().notify.decide(actorOf(c), { ...parseBody(DecideBroadcastRequest, c.body), broadcastId: c.params.id! }),
  'POST /api/org/broadcasts/:id/stop': (c) => mockApp().notify.stop(actorOf(c), { broadcastId: c.params.id! }),

  'GET /api/brands/:id/broadcasts': (c) => mockApp().notify.asked(actorOf(c), { brandId: c.params.id! }),
  'POST /api/brands/:id/broadcasts': (c) => mockApp().notify.ask(actorOf(c), { ...parseBody(AskBroadcastRequest, c.body), brandId: c.params.id! }),
  'GET /api/artists/:id/broadcasts': (c) => mockApp().notify.asked(actorOf(c), { artistId: c.params.id! }),
  'POST /api/artists/:id/broadcasts': (c) => mockApp().notify.ask(actorOf(c), { ...parseBody(AskBroadcastRequest, c.body), artistId: c.params.id! }),

  'GET /api/me/notifications': (c) => mockApp().notify.inbox(actorOf(c), undefined),
  'PUT /api/me/notifications': (c) => mockApp().notify.setPrefs(actorOf(c), parseBody(NotificationPrefs, c.body)),
  'POST /api/me/notifications/read': (c) => mockApp().notify.read(actorOf(c), undefined),
  'POST /api/me/notifications/:id/open': (c) => mockApp().notify.open(actorOf(c), { itemId: c.params.id! }),
})
