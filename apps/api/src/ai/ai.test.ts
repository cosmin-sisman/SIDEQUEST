import type { BrandStats } from '@sidequest/contracts';
import { MockLanguageModelV4 } from 'ai/test';
import { describe, expect, it } from 'vitest';
import { HttpError } from '../errors';
import { brandRoutes } from '../routes/brand';
import type { DomainApp } from '../routes/route';
import { brandFacts, brandSummary, onlyKnownNumbers, type BrandSummaryInput } from './functions';
import { Ai, modelsFromEnv, type ModelSource } from './index';
import { runAi } from './router';

// No test reaches a real provider: every model here is a MockLanguageModelV4, or there is none.

const stats: BrandSummaryInput = {
  funnel: { shown: 120, accepted: 45, checkedIn: 30, completed: 22, claimed: 12 },
  perHour: [
    { hour: '2027-07-10T20:00:00+03:00', checkins: 9, zoneRhoAvg: 1.2 },
    { hour: '2027-07-10T21:00:00+03:00', checkins: 14, zoneRhoAvg: 2.1 },
  ],
  segments: [{ genre: 'electronic', users: 18 }],
};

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
const failing = () =>
  new MockLanguageModelV4({
    doGenerate: async () => {
      throw new Error('provider down');
    },
  });

/** A model source from mocks keyed by provider name (the provider part of `provider:model`). */
function source(models: Record<string, MockLanguageModelV4>): ModelSource {
  return { has: (provider) => provider in models, model: (id) => models[id.split(':')[0]!]! };
}

const good = '120 fans saw the quest and 45 accepted it; check-ins peaked at 21:00 with 14.';

describe('runAi over brandSummary', () => {
  it('fails over to the next configured model when one throws', async () => {
    const google = failing();
    const openai = answer(good);
    const result = await runAi(source({ google, openai }), brandSummary, stats);
    expect(result).toEqual({ text: good, model: 'openai:gpt-5.4-mini' });
    expect(google.doGenerateCalls).toHaveLength(1);
  });

  it('skips providers without a key and passes the route effort and token cap', async () => {
    const anthropic = answer(good);
    const result = await runAi(source({ anthropic }), brandSummary, stats);
    expect(result.model).toBe('anthropic:claude-haiku-5-5');
    expect(anthropic.doGenerateCalls[0]).toMatchObject({ maxOutputTokens: 400, reasoning: 'low' });
    const prompt = JSON.stringify(anthropic.doGenerateCalls[0]!.prompt);
    expect(prompt).toContain('Use only numbers from the facts');
    expect(prompt).toContain('Fans shown the quest: 120');
  });

  it('refuses a text with a number that is not in the facts, then answers with the stub', async () => {
    const google = answer('120 fans saw it and 77% accepted.');
    const result = await runAi(source({ google }), brandSummary, stats);
    expect(result.model).toBe('stub');
    expect(onlyKnownNumbers(result.text, brandFacts(stats))).toBe(true);
  });

  it('answers with the stub when no key is set', async () => {
    const result = await runAi(modelsFromEnv({}), brandSummary, stats);
    expect(result).toEqual({
      model: 'stub',
      text: '120 fans were shown the quest and 45 accepted it. 30 checked in, 22 completed it and 12 claimed a reward. Check-ins peaked at 21:00 with 14 check-ins.',
    });
  });
});

describe('the brandSummary stub', () => {
  it('reports walk-up check-ins when no fan was shown the quest', () => {
    // The API may send the hour in UTC: the summary still says the festival's 21:00.
    const walkUp = {
      ...stats,
      funnel: { shown: 0, accepted: 0, checkedIn: 1, completed: 1, claimed: 0 },
      perHour: [{ hour: '2027-07-10T18:00:00.000Z', checkins: 1, zoneRhoAvg: null }],
    };
    expect(brandSummary.stub(walkUp)).toBe('1 checked in, 1 completed it and 0 claimed a reward. Check-ins peaked at 21:00 with 1 check-in.');
    expect(brandSummary.stub({ ...stats, funnel: { shown: 0, accepted: 0, checkedIn: 0, completed: 0, claimed: 0 }, perHour: [] })).toBe(
      'No fan activity on the quest yet.',
    );
  });
});

describe('the number guard', () => {
  it('accepts the facts numbers, including percentages and the hour', () => {
    expect(onlyKnownNumbers('45 accepted (38% of them), busiest at 21:00.', brandFacts(stats))).toBe(true);
    expect(onlyKnownNumbers('46 accepted.', brandFacts(stats))).toBe(false);
  });
});

describe('Ai', () => {
  it('asks a model once for the same numbers', async () => {
    const google = answer(good);
    const ai = new Ai(source({ google }));
    const [a, b] = await Promise.all([ai.brandSummary(stats), ai.brandSummary(stats)]);
    await ai.brandSummary(stats);
    expect(a).toEqual({ text: good, numbersVerified: true });
    expect(b).toEqual(a);
    expect(google.doGenerateCalls).toHaveLength(1);
  });

  it('registers only the providers whose key is set', () => {
    const models = modelsFromEnv({ OPENAI_API_KEY: 'not-a-real-key-for-tests' });
    expect(['google', 'openai', 'anthropic'].filter((p) => models.has(p))).toEqual(['openai']);
  });
});

describe('GET /api/brands/:brandId/stats', () => {
  const route = brandRoutes[0]!;
  const actor = { kind: 'organizer' } as const;

  it('fills aiSummary after the domain call', async () => {
    const fromDomain = { brandId: 'pulse', ...stats, aiSummary: null } as unknown as BrandStats;
    const app = { brand: { stats: async () => fromDomain } } as unknown as DomainApp;
    const body = (await route.call!(app, actor, { brandId: 'pulse' }, new Ai(modelsFromEnv({})))) as BrandStats;
    expect(body.brandId).toBe('pulse');
    expect(body.aiSummary).toEqual({ text: expect.stringContaining('120 fans were shown the quest'), numbersVerified: true });
  });

  it('answers 501 while the domain has no brand.stats', async () => {
    const error = await route.call!({ brand: {} }, actor, { brandId: 'pulse' }, new Ai(modelsFromEnv({}))).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(HttpError);
    expect((error as HttpError).code).toBe('not_implemented');
  });
});
