import { CheckinRequest, RedeemRequest } from '@sidequest/contracts';
import { get, post } from './route';

export const checkinRoutes = [
  post('/api/checkins', 'fan', 'checkin', (input) => ('token' in input ? 'scan' : 'code'), { body: CheckinRequest }),
  get('/api/rewards', 'fan', 'checkin', 'rewards'),
  post('/api/rewards/:rewardId/claim', 'fan', 'checkin', 'claimReward'),
  post('/api/redeem', ['staff', 'organizer'], 'checkin', 'redeemReward', { body: RedeemRequest }),
  get('/api/stations/:stationId/qr', ['staff', 'organizer'], 'checkin', 'station'),
];
