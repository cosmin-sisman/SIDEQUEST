import { PatchConcertRequest, SetClockRequest } from '@sidequest/contracts';
import { get, patch, post } from './route';

export const orgRoutes = [
  get('/api/org/density', ['organizer'], 'org', 'density'),
  patch('/api/org/sets/:concertId', ['organizer'], 'org', 'moveSet', { body: PatchConcertRequest }),
  post('/api/org/clock', ['organizer'], 'org', 'setClock', { body: SetClockRequest }),
];
