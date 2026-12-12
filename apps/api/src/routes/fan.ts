import { GetQuestsQuery, InviteActionRequest, PutScheduleRequest, PutZoneRequest } from '@sidequest/contracts';
import { get, post, put } from './route';

export const fanRoutes = [
  get('/api/festival', 'public', 'org', 'festival'),
  get('/api/now', 'fan', 'fan', 'now'),
  get('/api/quests', 'fan', 'fan', 'quests', { query: GetQuestsQuery }),
  put('/api/me/schedule', 'fan', 'fan', 'setSchedule', { body: PutScheduleRequest }),
  put('/api/me/zone', 'fan', 'fan', 'setZone', { body: PutZoneRequest }),
  post('/api/quests/:questId/start', 'fan', 'campaign', 'startQuest'),
  post('/api/quests/:questId/cancel', 'fan', 'campaign', 'cancelQuest'),
  post('/api/quests/:questId/complete', 'fan', 'fan', 'completeQuest'),
  post('/api/invites/:waveId', 'fan', 'campaign', 'answerInvite', { body: InviteActionRequest }),
];
