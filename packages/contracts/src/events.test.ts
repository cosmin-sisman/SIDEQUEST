import { describe, expect, it } from 'vitest';
import { AppEvent, DomainEvent, StoredEvent } from './events';

const stored = {
  seq: 1,
  at: '2026-12-12T12:00:00.000Z',
  type: 'fan_joined',
  actor: { kind: 'fan', id: 'f-1' },
  payload: { fanId: 'f-1', nickname: 'mara', tokenHash: 'sha256:abc' },
};

describe('events', () => {
  it('accepts the fixed stored event and rejects an unknown actor kind', () => {
    expect(StoredEvent.safeParse(stored).success).toBe(true);
    expect(StoredEvent.safeParse({ ...stored, actor: { kind: 'robot' } }).success).toBe(false);
  });

  it('checks a payload against its type', () => {
    expect(AppEvent.parse(stored).type).toBe('fan_joined');
    expect(
      DomainEvent.safeParse({ type: 'clock_set', payload: { festivalTime: '2027-07-11T21:20:00+03:00', speed: 10 } })
        .success,
    ).toBe(true);
    expect(DomainEvent.safeParse({ type: 'clock_set', payload: { festivalTime: '21:20', speed: 10 } }).success).toBe(
      false,
    );
  });

  it('accepts a self-confirmed completion and rejects an unknown method', () => {
    const done = { type: 'quest_completed', payload: { fanId: 'f-1', questId: 'q-ostra', method: 'self', pointsAwarded: 20 } };
    expect(DomainEvent.safeParse(done).success).toBe(true);
    expect(DomainEvent.safeParse({ ...done, payload: { ...done.payload, method: 'gps' } }).success).toBe(false);
  });

  it('rejects an unknown event type', () => {
    expect(DomainEvent.safeParse({ type: 'fan_left', payload: {} }).success).toBe(false);
  });
});
