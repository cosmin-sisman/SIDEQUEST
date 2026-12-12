import { GetQuestsQuery, InviteActionRequest, PutScheduleRequest, PutZoneRequest } from '@sidequest/contracts';
import { get, post, put } from './route';

export const fanRoutes = [
  get('/api/festival', 'public', 'org', 'festival'),
  // Now through the artist slice, which records the artist quests it recommends (§10.1).
  get('/api/now', 'fan', 'artist', 'now'),
  get('/api/quests', 'fan', 'fan', 'quests', { query: GetQuestsQuery }),
  get('/api/me/schedule', 'fan', 'fan', 'schedule'),
  get('/api/me/chains', 'fan', 'fan', 'chains'),
  put('/api/me/schedule', 'fan', 'fan', 'setSchedule', { body: PutScheduleRequest }),
  put('/api/me/zone', 'fan', 'fan', 'setZone', { body: PutZoneRequest }),
  // Closes a moved-concert banner (B15).
  post('/api/me/notices/:concertId/dismiss', 'fan', 'fan', 'dismissNotice'),
  post('/api/quests/:questId/start', 'fan', 'campaign', 'startQuest'),
  post('/api/quests/:questId/cancel', 'fan', 'campaign', 'cancelQuest'),
  post('/api/quests/:questId/complete', 'fan', 'fan', 'completeQuest'),
  post('/api/invites/:waveId', 'fan', 'campaign', 'answerInvite', { body: InviteActionRequest }),
];
