import { describe, expect, it } from 'vitest';
import { Festival, IsoDateTime, Quest } from './content';

const quest = {
  id: 'q-smoothie',
  phase: 'festival',
  type: 'visit',
  brandId: 'b-pulse',
  artistId: null,
  title: 'Smoothie at Pulse',
  description: 'Grab a smoothie at the Pulse stand.',
  location: { kind: 'zone', zoneId: 'D' },
  stationId: 'st-pulse',
  points: 40,
  durationMin: 5,
  tags: ['house'],
  window: { start: '2027-07-11T16:00:00+03:00', end: '2027-07-12T02:00:00+03:00' },
  stock: 300,
  minAge: 0,
  verification: 'rotating_qr',
  verificationTarget: null,
  chainId: null,
  rewardId: 'r-smoothie',
};

const festival = {
  id: 'aurora',
  name: 'Aurora',
  timezone: 'Europe/Bucharest',
  days: ['2027-07-10', '2027-07-11', '2027-07-12', '2027-07-13'],
  demoOpensAt: '2027-07-11T21:20:00+03:00',
  zones: [
    { id: 'C', name: 'Main Stage', capacity: 6000, baseRho: 0.3 },
    { id: 'D', name: 'Pulse Zone', capacity: 1200, baseRho: 0.3 },
  ],
  stages: [{ id: 'main', name: 'Main Stage', zoneId: 'C' }],
  stations: [{ id: 'st-pulse', name: 'Pulse stand', zoneId: 'D', brandId: 'b-pulse' }],
  brands: [{ id: 'b-pulse', name: 'Pulse Drinks', category: 'drinks', isAlcohol: false, targetCheckinsPerHour: 40 }],
  artists: [{ id: 'a-nova', name: 'Nova Kairo', genres: ['house'] }],
  concerts: [
    { id: 's-31', artistId: 'a-nova', stageId: 'main', start: '2027-07-11T22:00:00+03:00', end: '2027-07-11T23:30:00+03:00', popularity: 0.9 },
  ],
  quests: [quest],
  rewards: [{ id: 'r-tee', name: 'Volta T-shirt', description: '', kind: 'claim', stock: 50, brandId: null }],
  chains: [{ id: 'pre-main', name: 'Warm-up', phase: 'pre', rewardId: 'r-tee' }],
  walkMinutes: { C: { C: 0, D: 3 }, D: { C: 3, D: 0 } },
};

describe('content', () => {
  it('accepts a festival', () => {
    expect(Festival.parse(festival).quests[0]?.id).toBe('q-smoothie');
  });

  it('rejects a quest without points or with a bad location', () => {
    expect(Quest.safeParse({ ...quest, points: 0 }).success).toBe(false);
    expect(Quest.safeParse({ ...quest, location: { kind: 'zone' } }).success).toBe(false);
  });

  it('requires an offset or Z on times', () => {
    expect(IsoDateTime.safeParse('2027-07-11T21:20:00+03:00').success).toBe(true);
    expect(IsoDateTime.safeParse('2027-07-11T21:20').success).toBe(false);
  });
});
