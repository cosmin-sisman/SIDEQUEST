import type { NightRecap } from '@sidequest/contracts';
import { MockLanguageModelV4 } from 'ai/test';
import { describe, expect, it } from 'vitest';
import { recapRoutes } from '../routes/recap';
import type { DomainApp } from '../routes/route';
import { Ai, modelsFromEnv, type ModelSource } from './index';

// No test reaches a real provider: the model is a MockLanguageModelV4, or there is none.

const recap: NightRecap = {
  nickname: 'Mara',
  festivalName: 'Aurora Fest',
  day: 'Saturday',
  artists: [{ artistId: 'ostra', name: 'Ostra', stageName: 'Forest Stage', start: '2027-07-10T21:00:00+03:00' }],
  discovered: { artistId: 'ostra', name: 'Ostra', genres: ['techno'] },
  questsDone: 2,
  points: 150,
  rewards: [{ rewardId: 'smoothie', name: 'Free smoothie' }],
  brands: [{ brandId: 'pulse', name: 'Pulse', stationName: 'Pulse stand' }],
  titles: { opening: 'Your Saturday at Aurora Fest', quests: '2 quests, 150 points', closing: 'You found Ostra. See you next year' },
  aiAssisted: false,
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
const only = (google: MockLanguageModelV4): ModelSource => ({ has: (p) => p === 'google', model: () => google });

describe('Ai.nightRecap', () => {
  it('keeps the template titles, not AI-assisted, when no key is set', async () => {
    expect(await new Ai(modelsFromEnv({})).nightRecap(recap)).toEqual(recap);
  });

  it('takes three short lines that pass the number guard and labels them AI-assisted', async () => {
    const google = answer('Saturday at Aurora Fest was yours\nTwo quests down, 150 points up\nOstra is yours now. Until next summer');
    const result = await new Ai(only(google)).nightRecap(recap);
    expect(result.titles).toEqual({
      opening: 'Saturday at Aurora Fest was yours',
      quests: 'Two quests down, 150 points up',
      closing: 'Ostra is yours now. Until next summer',
    });
    expect(result.aiAssisted).toBe(true);
    expect(result.artists).toEqual(recap.artists);
    // The model sees the facts but not the fan's nickname.
    const prompt = JSON.stringify(google.doGenerateCalls[0]!.prompt);
    expect(prompt).toContain('Points: 150');
    expect(prompt).not.toContain('Mara');
  });

  it('refuses an invented number or a wrong shape and keeps the template', async () => {
    for (const text of ['Your Saturday\n2 quests, 900 points\nSee you', 'One line only']) {
      expect(await new Ai(only(answer(text))).nightRecap(recap)).toEqual(recap);
    }
  });
});

describe('GET /api/me/recap', () => {
  it('fills the titles after the domain call', async () => {
    const app = { recap: { mine: async () => recap } } as unknown as DomainApp;
    const body = await recapRoutes[0]!.call!(app, { kind: 'fan', fanId: 'f1' } as never, {}, new Ai(modelsFromEnv({})));
    expect(body).toEqual(recap);
  });
});
