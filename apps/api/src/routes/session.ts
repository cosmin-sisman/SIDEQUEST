import { get, post } from './route';

// The session slice parses the join body itself, so both hosts refuse the same input.
export const sessionRoutes = [
  post('/api/users', 'public', 'session', 'join'),
  get('/api/me', 'fan', 'session', 'me'),
];
