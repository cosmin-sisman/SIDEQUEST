// Fraud flags (B16): the organizer's list and decision, as the API serves them.
import { FraudDecideRequest } from '@sidequest/contracts'
import { actorOf, mockApp } from '../host'
import { parseBody } from '../parse'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'GET /api/admin/fraud': (c) => mockApp().fraud.flags(actorOf(c), undefined),
  'POST /api/admin/fraud/:flagId/decide': (c) =>
    mockApp().fraud.decide(actorOf(c), { ...parseBody(FraudDecideRequest, c.body), flagId: c.params.flagId! }),
})
