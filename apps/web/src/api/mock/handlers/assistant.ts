// The brand's campaign assistant (assistant slice, F17). Mock mode has no model: the domain's templates answer.
import { CampaignObjectiveRequest } from '@sidequest/contracts'
import { actorOf, mockApp } from '../host'
import { parseBody } from '../parse'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'POST /api/brands/:brandId/campaign-proposals': (c) =>
    mockApp().assistant.propose(actorOf(c), { ...parseBody(CampaignObjectiveRequest, c.body), brandId: c.params.brandId! }),
  'GET /api/brands/:brandId/campaign-proposals': (c) => mockApp().assistant.mine(actorOf(c), { brandId: c.params.brandId! }),
  'GET /api/admin/editor/proposals': (c) => mockApp().assistant.pending(actorOf(c), undefined),
  'POST /api/admin/editor/proposals/:proposalId/approve': (c) =>
    mockApp().assistant.approve(actorOf(c), { proposalId: c.params.proposalId! }),
  'POST /api/admin/editor/proposals/:proposalId/dismiss': (c) =>
    mockApp().assistant.dismiss(actorOf(c), { proposalId: c.params.proposalId! }),
})
