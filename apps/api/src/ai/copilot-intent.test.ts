import type { CopilotIntent } from '@sidequest/contracts';
import { MockLanguageModelV4 } from 'ai/test';
import { describe, expect, it } from 'vitest';
import { fanRoutes } from '../routes/fan';
import type { DomainApp } from '../routes/route';
import { Ai, modelsFromEnv, type ModelSource } from './index';

// No test reaches a real provider: the model is a MockLanguageModelV4, or there is none.

const text = 'I have 40 minutes, want food and Nova Kairo';
const sets = [
  { setId: 's-06', artistName: 'Ostra', start: '2027-07-10T21:00:00+03:00' },
  { setId: 's-08', artistName: 'Nova Kairo', start: '2027-07-10T22:00:00+03:00' },
];
const keywords: CopilotIntent = { minutes: 40, wants: ['food'], mustAttendSetId: 's-08', maxWalkMin: null };

const answer = (reply: string) =>
  new MockLanguageModelV4({
    doGenerate: async () => ({
      content: [{ type: 'text', text: reply }],
      finishReason: { unified: 'stop', raw: undefined },
      usage: {
        inputTokens: { total: 10, noCache: 10, cacheRead: undefined, cacheWrite: undefined },
        outputTokens: { total: 20, text: 20, reasoning: undefined },
      },
      warnings: [],
    }),
  });
const only = (google: MockLanguageModelV4): ModelSource => ({ has: (p) => p === 'google', model: () => google });

describe('Ai.copilotIntent', () => {
  it('without a key, answers with the keyword reading', async () => {
    expect(await new Ai(modelsFromEnv({})).copilotIntent({ text, sets, keywords })).toEqual(keywords);
  });

  it('takes a model JSON that passes the schema and the guards; the prompt lists the sets', async () => {
    const google = answer('```json\n{"minutes":40,"wants":["food","quiet"],"mustAttendSetId":"s-08","maxWalkMin":null}\n```');
    expect(await new Ai(only(google)).copilotIntent({ text, sets, keywords })).toEqual({ ...keywords, wants: ['food', 'quiet'] });
    const prompt = JSON.stringify(google.doGenerateCalls[0]!.prompt);
    expect(prompt).toContain('s-08 | Nova Kairo | 22:00');
  });

  it('refuses an invented number, an unknown set or a wrong shape, and keeps the keyword reading', async () => {
    for (const reply of [
      '{"minutes":45,"wants":["food"],"mustAttendSetId":"s-08","maxWalkMin":null}',
      '{"minutes":40,"wants":["food"],"mustAttendSetId":"s-99","maxWalkMin":null}',
      '{"minutes":40,"wants":["pizza"],"mustAttendSetId":null,"maxWalkMin":null}',
      'Sure! You want food.',
    ]) {
      expect(await new Ai(only(answer(reply))).copilotIntent({ text, sets, keywords })).toEqual(keywords);
    }
  });
});

describe('POST /api/copilot', () => {
  it('reads the sentence through the domain, then the AI layer', async () => {
    const app = { fan: { copilot: async () => ({ intent: keywords, sets }) } } as unknown as DomainApp;
    const route = fanRoutes.find((r) => r.url === '/api/copilot')!;
    expect(await route.call!(app, { kind: 'fan', id: 'f1' }, { text }, new Ai(modelsFromEnv({})))).toEqual(keywords);
  });
});
