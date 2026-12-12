import { CreateQuestRequest, UpdateQuestRequest } from '@sidequest/contracts';
import { get, patch, post } from './route';

/** The organizer's quest editor (B5): every quest with its status, a new visit quest, and edits. */
export const questRoutes = [
  get('/api/admin/editor/quests', ['organizer'], 'quests', 'list'),
  post('/api/admin/editor/quests', ['organizer'], 'quests', 'createQuest', { body: CreateQuestRequest }),
  patch('/api/admin/editor/quests/:questId', ['organizer'], 'quests', 'updateQuest', { body: UpdateQuestRequest }),
];
