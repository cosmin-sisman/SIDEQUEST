import { describe, expect, it } from 'vitest';
import {
  CheckinRequest,
  CheckinResult,
  ErrorBody,
  NowResponse,
  PatchZoneRequest,
  RedeemResponse,
  SetClockRequest,
} from './api';

const now = {
  generatedAt: '2027-07-11T18:20:00Z',
  festivalTime: '2027-07-11T21:20:00+03:00',
  speed: 1,
  zoneId: 'B',
  nextConcert: {
    concertId: 's-31',
    artistName: 'Nova Kairo',
    stageId: 'main',
    stageName: 'Main Stage',
    start: '2027-07-11T22:00:00+03:00',
    walkMin: 6,
  },
  items: [
    {
      questId: 'q-smoothie',
      title: 'Smoothie at Pulse',
      zoneId: 'D',
      brandId: 'b-pulse',
      points: 40,
      multiplier: 2,
      pointsShown: 80,
      walkMin: 3,
      slackMin: 12,
      score: 87.5,
      reasons: ['2× points: quiet zone right now'],
    },
  ],
  paused: [{ questId: 'q-taco', reason: 'zone_full', zoneId: 'B' }],
  activeQuest: null,
  invite: null,
  personalized: true,
};

describe('api', () => {
  it('accepts a Now response and rejects one without festival time', () => {
    expect(NowResponse.parse(now).items).toHaveLength(1);
    const { festivalTime: _, ...rest } = now;
    expect(NowResponse.safeParse(rest).success).toBe(false);
  });

  it('accepts a check-in by token or 6-character code, not a short code', () => {
    expect(CheckinRequest.safeParse({ token: 'st-pulse.12345.abcdefabcdef' }).success).toBe(true);
    expect(CheckinRequest.safeParse({ code: 'K3X9QP' }).success).toBe(true);
    expect(CheckinRequest.safeParse({ code: 'K3X' }).success).toBe(false);
  });

  it('accepts a check-in result and rejects an unknown fraud flag', () => {
    const result = {
      questId: 'q-smoothie',
      stationId: 'st-pulse',
      pointsAwarded: 80,
      multiplier: 2,
      totalPoints: 220,
      chainProgress: { chainId: 'pre-main', done: 4, total: 6 },
      rewardUnlocked: null,
      fraudFlag: null,
    };
    expect(CheckinResult.safeParse(result).success).toBe(true);
    expect(CheckinResult.safeParse({ ...result, fraudFlag: 'cheater' }).success).toBe(false);
    // a self-confirmed quest has no station
    expect(CheckinResult.safeParse({ ...result, stationId: null }).success).toBe(true);
  });

  it('requires at least one field on the clock and zone patches', () => {
    expect(SetClockRequest.safeParse({ speed: 10 }).success).toBe(true);
    expect(SetClockRequest.safeParse({ speed: 61 }).success).toBe(false);
    expect(SetClockRequest.safeParse({}).success).toBe(false);
    expect(PatchZoneRequest.safeParse({ maxPeople: null }).success).toBe(true);
    expect(PatchZoneRequest.safeParse({}).success).toBe(false);
  });

  it('keeps the fixed error body', () => {
    expect(ErrorBody.safeParse({ error: { code: 'no_places', message: 'No places left' } }).success).toBe(true);
    expect(ErrorBody.safeParse({ code: 'no_places' }).success).toBe(false);
  });

  it('gives the stand the nickname and the stock left on a redemption (scenario C5)', () => {
    const redeemed = { rewardId: 'r-smoothie', rewardName: 'Free smoothie', redeemedAt: '2027-07-11T21:25:00+03:00' };
    expect(RedeemResponse.safeParse({ ...redeemed, nickname: 'Mara', stockLeft: 399 }).success).toBe(true);
    expect(RedeemResponse.safeParse({ ...redeemed, nickname: null, stockLeft: 0 }).success).toBe(true);
    expect(RedeemResponse.safeParse(redeemed).success).toBe(false);
  });
});
