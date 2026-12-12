// Places and notifications (campaign slice): limits, waves, the funnel, and a fan's start, cancel and invite answer.
import { CampaignRequest, InviteActionRequest, PatchQuestRequest, PatchZoneRequest, type PatchZoneResponse } from '@sidequest/contracts'
import { actorOf, mockApp } from '../host'
import { parseBody } from '../parse'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  // One PATCH sets the place limit (campaign), the density override (org), or both, as the API does.
  'PATCH /api/admin/zones/:zoneId': async (c): Promise<PatchZoneResponse> => {
    const app = mockApp()
    const actor = actorOf(c)
    const zoneId = c.params.zoneId!
    const body = parseBody(PatchZoneRequest, c.body)
    if (body.maxPeople !== undefined) await app.campaign.setZoneLimit(actor, { zoneId, maxPeople: body.maxPeople })
    if (body.densityOverride !== undefined) await app.org.setZoneDensity(actor, { zoneId, rho: body.densityOverride })
    const flow = await app.campaign.flow(actor, undefined)
    const density = (await app.org.density(actor, undefined)).find((d) => d.zoneId === zoneId)
    return {
      zoneId,
      maxPeople: flow.zones.find((z) => z.zoneId === zoneId)?.maxPeople ?? null,
      densityOverride: density?.overridden ? density.rho : null,
    }
  },
  'PATCH /api/admin/quests/:questId': (c) =>
    mockApp().campaign.setQuestLimit(actorOf(c), { ...parseBody(PatchQuestRequest, c.body), questId: c.params.questId! }),
  'POST /api/admin/quests/:questId/campaign': (c) =>
    mockApp().campaign.setCampaign(actorOf(c), { ...parseBody(CampaignRequest, c.body), questId: c.params.questId! }),
  'GET /api/admin/flow': (c) => mockApp().campaign.flow(actorOf(c), undefined),
  'GET /api/admin/overview': (c) => mockApp().campaign.overview(actorOf(c), undefined),

  'POST /api/quests/:questId/start': (c) => mockApp().campaign.startQuest(actorOf(c), { questId: c.params.questId! }),
  'POST /api/quests/:questId/cancel': (c) => mockApp().campaign.cancelQuest(actorOf(c), { questId: c.params.questId! }),
  'POST /api/invites/:waveId': (c) =>
    mockApp().campaign.answerInvite(actorOf(c), { ...parseBody(InviteActionRequest, c.body), waveId: c.params.waveId! }),
})
