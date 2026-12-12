// The organizer's quest editor (quests slice, B5): the same three routes as apps/api.
import { CreateQuestRequest, UpdateQuestRequest } from '@sidequest/contracts'
import { actorOf, mockApp } from '../host'
import { parseBody } from '../parse'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'GET /api/admin/editor/quests': (c) => mockApp().quests.list(actorOf(c), undefined),
  'POST /api/admin/editor/quests': (c) => mockApp().quests.createQuest(actorOf(c), parseBody(CreateQuestRequest, c.body)),
  'PATCH /api/admin/editor/quests/:questId': (c) =>
    mockApp().quests.updateQuest(actorOf(c), { ...parseBody(UpdateQuestRequest, c.body), questId: c.params.questId! }),
})
