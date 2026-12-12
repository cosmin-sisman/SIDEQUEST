// Mock API of the check-in slice: one-line calls into @sidequest/domain (architecture v2).

import { actorOf, mockApp } from '../host'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'GET /api/stations/:id/qr': (c) => mockApp().checkin.station(actorOf(c), { stationId: c.params.id! }),
  'POST /api/checkins': (c) => {
    const body = c.body as { token?: string; code?: string }
    return body.token !== undefined
      ? mockApp().checkin.scan(actorOf(c), { token: body.token })
      : mockApp().checkin.code(actorOf(c), { code: String(body.code ?? '') })
  },
  'GET /api/rewards': (c) => mockApp().checkin.rewards(actorOf(c), undefined),
  'POST /api/rewards/:id/claim': (c) => mockApp().checkin.claimReward(actorOf(c), { rewardId: c.params.id! }),
  'POST /api/redeem': (c) => mockApp().checkin.redeemReward(actorOf(c), { code: String((c.body as { code?: string }).code ?? '') }),
})
