import { FraudDecideRequest } from '@sidequest/contracts';
import { get, post } from './route';

/** Fraud flags (B16): the organizer reviews them and decides. */
export const fraudRoutes = [
  get('/api/admin/fraud', ['organizer'], 'fraud', 'flags'),
  post('/api/admin/fraud/:flagId/decide', ['organizer'], 'fraud', 'decide', { body: FraudDecideRequest }),
];
