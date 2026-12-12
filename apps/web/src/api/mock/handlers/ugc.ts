// UGC missions (F18): the fan's moments and the organizer's moderation queue, as the API serves them.
// The files themselves stay in the browser (`@/media`), so only their ids reach these handlers.
import { UgcModerateRequest, UgcSubmitRequest } from '@sidequest/contracts'
import { actorOf, mockApp } from '../host'
import { parseBody } from '../parse'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'POST /api/quests/:questId/ugc': (c) =>
    mockApp().ugc.submit(actorOf(c), { ...parseBody(UgcSubmitRequest, c.body), questId: c.params.questId! }),
  'GET /api/me/ugc': (c) => mockApp().ugc.mine(actorOf(c), undefined),
  'POST /api/me/ugc/:submissionId/withdraw': (c) =>
    mockApp().ugc.withdraw(actorOf(c), { submissionId: c.params.submissionId! }),
  'GET /api/org/ugc': (c) => mockApp().ugc.queue(actorOf(c), undefined),
  'POST /api/org/ugc/:submissionId/moderate': (c) =>
    mockApp().ugc.moderate(actorOf(c), { ...parseBody(UgcModerateRequest, c.body), submissionId: c.params.submissionId! }),
})
