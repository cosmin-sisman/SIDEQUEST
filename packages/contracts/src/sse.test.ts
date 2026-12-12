import { describe, expect, it } from 'vitest';
import { SseMessage } from './sse';

describe('sse', () => {
  it('accepts a checkin message without fan data', () => {
    const msg = {
      seq: 42,
      type: 'checkin',
      data: { questId: 'q-smoothie', stationId: 'st-pulse', zoneId: 'D', brandId: 'b-pulse', pointsAwarded: 80 },
    };
    expect(SseMessage.parse(msg).type).toBe('checkin');
  });

  it('accepts a clock message and rejects one without a seq', () => {
    const msg = { seq: 7, type: 'clock', data: { festivalTime: '2027-07-11T21:20:00+03:00', speed: 30 } };
    expect(SseMessage.safeParse(msg).success).toBe(true);
    const { seq: _, ...rest } = msg;
    expect(SseMessage.safeParse(rest).success).toBe(false);
  });

  it('rejects an unknown message type', () => {
    expect(SseMessage.safeParse({ seq: 1, type: 'crew_progress', data: {} }).success).toBe(false);
  });
});
