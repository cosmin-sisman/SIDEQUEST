// A brand and the festival: limits, boosts, the brand's page, messages (partners slice).
import { BrandPage, CampaignDraft, DecideRequest, PatchBrandPolicyRequest, RequestBoostRequest, SendMessageRequest } from '@sidequest/contracts'
import { actorOf, mockApp } from '../host'
import { parseBody } from '../parse'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'GET /api/brand-pages': (c) => mockApp().partners.pages(actorOf(c), undefined),

  'GET /api/brands/:id/admin': (c) => mockApp().partners.admin(actorOf(c), { brandId: c.params.id! }),
  'POST /api/brands/:id/quest-requests': (c) =>
    mockApp().assistant.propose(actorOf(c), { brandId: c.params.id!, objective: '', drafts: [parseBody(CampaignDraft, c.body)], source: 'brand' }),
  'POST /api/brands/:id/boosts': (c) => mockApp().partners.requestBoost(actorOf(c), { ...parseBody(RequestBoostRequest, c.body), brandId: c.params.id! }),
  'POST /api/brands/:id/page': (c) => mockApp().partners.sendPage(actorOf(c), { ...parseBody(BrandPage, c.body), brandId: c.params.id! }),
  'POST /api/brands/:id/messages': (c) => mockApp().partners.sendMessage(actorOf(c), { ...parseBody(SendMessageRequest, c.body), brandId: c.params.id! }),

  'GET /api/org/brands': (c) => mockApp().partners.list(actorOf(c), undefined),
  'PATCH /api/org/brands/:id': (c) => mockApp().partners.setPolicy(actorOf(c), { ...parseBody(PatchBrandPolicyRequest, c.body), brandId: c.params.id! }),
  'POST /api/org/brands/:id/page/decide': (c) => mockApp().partners.decidePage(actorOf(c), { ...parseBody(DecideRequest, c.body), brandId: c.params.id! }),
  'POST /api/org/boosts/:id/decide': (c) => mockApp().partners.decideBoost(actorOf(c), { ...parseBody(DecideRequest, c.body), boostId: c.params.id! }),
})
