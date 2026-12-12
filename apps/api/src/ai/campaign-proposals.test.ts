import { aurora } from '@sidequest/content';
import { createApp, createMemoryLog } from '@sidequest/domain';
import { MockLanguageModelV4 } from 'ai/test';
import { describe, expect, it } from 'vitest';
import type { CampaignInput } from './functions';
import { Ai, modelsFromEnv, type ModelSource } from './index';

// No test reaches a real provider: every model here is a MockLanguageModelV4, or there is none.

const objective = '300 visits between 15 and 18, hip-hop audience, 200 prizes';

async function input(): Promise<CampaignInput> {
  const app = createApp({ log: createMemoryLog(), content: aurora, secret: 's', now: () => Date.parse('2026-12-12T15:00:00Z'), newId: () => 'x' });
  return { objective, context: await app.assistant.context({ kind: 'organizer' }, { brandId: 'pulse', objective }) };
}

const answer = (text: string) =>
  new MockLanguageModelV4({
    doGenerate: async () => ({
      content: [{ type: 'text', text }],
      finishReason: { unified: 'stop', raw: undefined },
      usage: {
        inputTokens: { total: 10, noCache: 10, cacheRead: undefined, cacheWrite: undefined },
        outputTokens: { total: 20, text: 20, reasoning: undefined },
      },
      warnings: [],
    }),
  });
const only = (model: MockLanguageModelV4): ModelSource => ({ has: (p) => p === 'google', model: () => model });

const draft = (title: string, stationId: string | null, extra: object = {}) => ({
  type: 'visit',
  title,
  description: 'Scan the QR at the Pulse stand.',
  zoneId: 'D',
  stationId,
  points: 60,
  durationMin: 5,
  window: { start: '2027-07-11T15:00:00+03:00', end: '2027-07-11T18:00:00+03:00' }, // Sunday: still ahead at Sat 21:20
  maxPeople: 200,
  rewardId: 'r-smoothie',
  minAge: 0,
  ...extra,
});

describe('campaignProposals', () => {
  it("uses a model's 3 drafts when they match the schema and the rules (fenced JSON is fine)", async () => {
    const i = await input();
    const zone = i.context.stations[0]!.zoneId;
    const three = [draft('Pulse tasting', 'st-pulse'), draft('Pulse break', 'st-pulse'), draft('Pulse with friends', null, { rewardId: null })].map((d) => ({ ...d, zoneId: zone }));
    const result = await new Ai(only(answer('```json\n' + JSON.stringify(three) + '\n```'))).campaignProposals(i);
    expect(result.source).toBe('ai');
    expect(result.drafts?.map((d) => d.title)).toEqual(['Pulse tasting', 'Pulse break', 'Pulse with friends']);
  });

  it("refuses drafts that use another brand's station, more places than the stock or an ended window, and falls back to the templates", async () => {
    const i = await input();
    const zone = i.context.stations[0]!.zoneId;
    const bad = [draft('A', 'st-taco'), draft('B', 'st-pulse', { maxPeople: 5000 }), draft('C', null)].map((d) => ({ ...d, zoneId: zone }));
    expect(await new Ai(only(answer(JSON.stringify(bad)))).campaignProposals(i)).toEqual({ source: 'template' });
    const ended = { start: '2027-07-10T15:00:00+03:00', end: '2027-07-10T18:00:00+03:00' }; // over by Sat 21:20
    const past = [draft('A', 'st-pulse', { window: ended }), draft('B', 'st-pulse'), draft('C', null)].map((d) => ({ ...d, zoneId: zone }));
    expect(await new Ai(only(answer(JSON.stringify(past)))).campaignProposals(i)).toEqual({ source: 'template' });
    expect(await new Ai(only(answer('Here are three ideas: ...'))).campaignProposals(i)).toEqual({ source: 'template' });
  });

  it('answers with the templates when no key is set', async () => {
    expect(await new Ai(modelsFromEnv({})).campaignProposals(await input())).toEqual({ source: 'template' });
  });
});
