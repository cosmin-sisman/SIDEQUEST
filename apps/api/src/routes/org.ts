import { PatchConcertRequest, SetClockRequest } from '@sidequest/contracts';
import { get, patch, post } from './route';

export const orgRoutes = [
  get('/api/org/density', ['organizer'], 'org', 'density'),
  patch('/api/org/sets/:concertId', ['organizer'], 'org', 'moveConcert', { body: PatchConcertRequest }),
  get('/api/org/clock', ['organizer'], 'org', 'clock'),
  post('/api/org/clock', ['organizer'], 'org', 'setClock', { body: SetClockRequest }),
];
