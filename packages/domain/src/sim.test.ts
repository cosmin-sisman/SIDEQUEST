import { aurora } from '@sidequest/content';
import { describe, expect, test } from 'vitest';
import { createApp } from './kernel';
import { createMemoryLog } from './memory-log';
import { simReport } from './sim';

// The simulator on the Aurora content (scenario B18, demo minute 3:20). The numbers are a model's,
// pinned so a change to the model or the content shows up here on purpose.

describe('sim', () => {
  test('pins the evening: without notifications vs c = 0.10 / 0.25 / 0.40', () => {
    const report = simReport(aurora);
    const row = (r: (typeof report)['baseline']) => [
      r.compliance,
      r.brandVisits,
      r.minutesOver85BetweenSets,
      r.minutesOver85AtStages,
      r.newFans,
      r.started,
    ];
    expect(report.betweenSetsZones).toEqual(['Entrance', 'Food trucks', 'Pulse Zone', 'Food court']);
    expect(row(report.baseline)).toEqual([0, 2138, 65, 203, 0, 0]);
    expect(report.withWaves.map(row)).toEqual([
      [0.1, 2921, 65, 203, 3, 455],
      [0.25, 4033, 62, 203, 5, 1050],
      [0.4, 5011, 47, 203, 10, 1408],
    ]);
    // Arrivals are capped at a full zone, so no zone passes ρ = 1.
    expect(report.baseline.peak.rho).toBe(1);
  });

  test('is deterministic: the same content gives the same report', () => {
    expect(simReport(aurora)).toEqual(simReport(aurora));
  });

  test('only the organizer can run it', async () => {
    const app = createApp({ log: createMemoryLog(), content: aurora, secret: 's', now: () => 0, newId: () => 'x' });
    await expect(app.sim.report({ kind: 'fan', id: 'f-1' }, undefined)).rejects.toMatchObject({ code: 'forbidden' });
    const report = await app.sim.report({ kind: 'organizer' }, undefined);
    expect(report.label).toBe('SIMULATION');
    expect(report.focusArtist).toBe('Ostra');
    expect(report.headline).toBe(0.25);
  });
});
