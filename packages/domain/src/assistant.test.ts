import { aurora } from '@sidequest/content';
import type { Actor, CampaignDraft } from '@sidequest/contracts';
import { describe, expect, it } from 'vitest';
import { createApp } from './kernel';
import { createMemoryLog } from './memory-log';

const REAL_NOW = Date.parse('2026-12-12T15:00:00Z'); // festival Saturday 21:20
const organizer: Actor = { kind: 'organizer' };
const pulse: Actor = { kind: 'brand', id: 'pulse' };
const OBJECTIVE = '300 visits between 15 and 18, hip-hop audience, 200 prizes';

function setup() {
  let n = 0;
  return createApp({
    log: createMemoryLog(),
    content: aurora,
    secret: 'test-secret',
    now: () => REAL_NOW,
    newId: () => `id-${++n}`,
  });
}

describe('campaign assistant (F17)', () => {
  it('drafts 3 valid proposals for Pulse from the objective, each with a SIMULATION estimate', async () => {
    const app = setup();
    const started = performance.now();
    const proposals = await app.assistant.propose(pulse, { brandId: 'pulse', objective: OBJECTIVE });
    const ms = performance.now() - started;

    expect(proposals).toHaveLength(3);
    for (const p of proposals) {
      expect(p).toMatchObject({ brandId: 'pulse', source: 'template', status: 'proposed', problems: [], questId: null });
      expect(p.estimate.label).toBe('SIMULATION');
      expect(p.estimate.brandVisits).toBeGreaterThanOrEqual(p.estimate.extraVisits);
      // Simulated over the objective's hours, the quest brings visits the same evening without it lacks.
      expect(p.estimate.extraVisits).toBeGreaterThan(0);
      expect(Date.parse(p.estimate.from)).toBe(Date.parse('2027-07-11T15:00:00+03:00'));
    }
    // The objective's hours and prizes: 15:00 → 18:00 has ended by Sat 21:20, so Sunday's; 200 places (the smoothie stock is 400).
    const [first] = proposals;
    expect(Date.parse(first!.draft.window!.start)).toBe(Date.parse('2027-07-11T15:00:00+03:00'));
    expect(Date.parse(first!.draft.window!.end)).toBe(Date.parse('2027-07-11T18:00:00+03:00'));
    expect(first!.draft).toMatchObject({ stationId: 'st-pulse', rewardId: 'r-smoothie', maxPeople: 200 });
    expect(ms).toBeLessThan(5_000);

    expect((await app.assistant.mine(pulse, { brandId: 'pulse' })).map((p) => p.id)).toEqual(proposals.map((p) => p.id));
    expect(await app.assistant.pending(organizer, undefined)).toHaveLength(3);
  });

  it('publishes nothing until the organizer approves; an approved proposal reaches the fans', async () => {
    const app = setup();
    const [first, second] = await app.assistant.propose(pulse, { brandId: 'pulse', objective: OBJECTIVE });
    const fan = await app.session.join({ kind: 'fan' }, { nickname: 'Mara', genres: ['hiphop'], artistIds: [], isAdult: true });
    const mara = { kind: 'fan' as const, id: fan.fan.id };
    const titles = async () => (await app.fan.quests(mara, { phase: 'festival' })).map((q) => q.title);

    expect(await titles()).not.toContain(first!.draft.title);

    const created = await app.assistant.approve(organizer, { proposalId: first!.id });
    expect(created).toMatchObject({ source: 'organizer', maxPeople: 200, quest: { brandId: 'pulse', title: first!.draft.title } });
    expect(await titles()).toContain(first!.draft.title);

    await app.assistant.dismiss(organizer, { proposalId: second!.id });
    const mine = await app.assistant.mine(pulse, { brandId: 'pulse' });
    expect(mine.find((p) => p.id === first!.id)).toMatchObject({ status: 'approved', questId: created.quest.id });
    expect(mine.find((p) => p.id === second!.id)).toMatchObject({ status: 'dismissed' });
    expect((await app.assistant.pending(organizer, undefined)).map((p) => p.id)).toEqual([expect.any(String)]);
    await expect(app.assistant.approve(organizer, { proposalId: first!.id })).rejects.toMatchObject({ code: 'already_done' });
  });

  it('flags drafts that break the rules, and such a proposal cannot be approved', async () => {
    const app = setup();
    const bad: CampaignDraft = {
      type: 'visit',
      title: 'Smoothie at the Taco stand',
      description: '',
      zoneId: 'B',
      stationId: 'st-taco',
      points: 40,
      durationMin: 5,
      window: { start: '2027-07-09T15:00:00+03:00', end: '2027-07-09T18:00:00+03:00' },
      maxPeople: 900,
      rewardId: 'r-smoothie',
    };
    const [p] = await app.assistant.propose(pulse, { brandId: 'pulse', objective: OBJECTIVE, drafts: [bad], source: 'ai' });
    expect(p!.source).toBe('ai');
    expect(p!.problems).toEqual([
      "Station st-taco is not one of Pulse Drinks's stations.",
      '900 places but only 400 Free smoothie left.',
      'The window is outside the festival hours.',
    ]);
    await expect(app.assistant.approve(organizer, { proposalId: p!.id })).rejects.toMatchObject({ code: 'bad_request' });
  });

  it('keeps each brand to its own assistant, and decisions to the organizer', async () => {
    const app = setup();
    await expect(app.assistant.propose({ kind: 'brand', id: 'volta' }, { brandId: 'pulse', objective: OBJECTIVE })).rejects.toMatchObject({ code: 'forbidden' });
    const [p] = await app.assistant.propose(pulse, { brandId: 'pulse', objective: OBJECTIVE });
    await expect(app.assistant.approve(pulse, { proposalId: p!.id })).rejects.toMatchObject({ code: 'forbidden' });
    await expect(app.assistant.pending(pulse, undefined)).rejects.toMatchObject({ code: 'forbidden' });
  });
});
