// The fan slice's routes (apps/api/src/routes/fan.ts, the `fan` rows), plus the two reads the fan
// screens need (GET /api/me/schedule, GET /api/me/chains). Festival, start, cancel and invites
// are in org.ts and campaign.ts.
import { actorOf, mockApp } from '../host'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  // Now through the artist slice, which records the artist quests it recommends (§10.1).
  'GET /api/now': (c) => mockApp().artist.now(actorOf(c), undefined),
  'GET /api/quests': (c) =>
    mockApp().fan.quests(actorOf(c), { phase: (c.query.get('phase') ?? undefined) as 'pre' | 'festival' | undefined }),
  'GET /api/me/schedule': (c) => mockApp().fan.schedule(actorOf(c), undefined),
  'GET /api/me/chains': (c) => mockApp().fan.chains(actorOf(c), undefined),
  'PUT /api/me/schedule': (c) => mockApp().fan.setSchedule(actorOf(c), c.body as { concertIds: string[] }),
  'POST /api/me/notices/:concertId/dismiss': (c) => mockApp().fan.dismissNotice(actorOf(c), { concertId: c.params.concertId! }),
  'PUT /api/me/zone': (c) => mockApp().fan.setZone(actorOf(c), c.body as { zoneId: string }),
  'POST /api/quests/:questId/complete': (c) => mockApp().fan.completeQuest(actorOf(c), { questId: c.params.questId! }),
})
