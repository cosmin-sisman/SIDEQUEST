import { UgcModerateRequest, UgcSubmitRequest } from '@sidequest/contracts';
import { get, post, type Route } from './route';

/** UGC missions (F18): the fan's moments and the organizer's moderation queue. Files go through `/api/media`. */
export const ugcRoutes: Route[] = [
  post('/api/quests/:questId/ugc', 'fan', 'ugc', 'submit', { body: UgcSubmitRequest }),
  get('/api/me/ugc', 'fan', 'ugc', 'mine'),
  post('/api/me/ugc/:submissionId/withdraw', 'fan', 'ugc', 'withdraw'),
  get('/api/org/ugc', ['organizer'], 'ugc', 'queue'),
  post('/api/org/ugc/:submissionId/moderate', ['organizer'], 'ugc', 'moderate', { body: UgcModerateRequest }),
];
