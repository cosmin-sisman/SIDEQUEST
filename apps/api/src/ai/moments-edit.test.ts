import type { FanRecap } from '@sidequest/contracts';
import { MockLanguageModelV4 } from 'ai/test';
import { describe, expect, it } from 'vitest';
import { fanRecapRoutes } from '../routes/fan-recap';
import type { DomainApp } from '../routes/route';
import { Ai, higgsfieldTitleCards, modelsFromEnv, noTitleCards, type ModelSource } from './index';
import { titleCardPrompt } from './title-card';

// No test reaches a real provider: the model is a MockLanguageModelV4, Higgsfield a fake fetch, or there is none.

const moment = (id: string, minute: number, caption: string): FanRecap['moments'][number] => ({
  submissionId: id,
  questId: 'q-ugc-ostra',
  kind: 'clip',
  mediaId: `media-${id}`,
  artistId: 'ostra',
  stageZoneId: 'F',
  festivalTime: `2027-07-10T18:${String(minute).padStart(2, '0')}:00.000Z`,
  caption,
});

const recap: FanRecap = {
  audience: 'artist',
  artistId: 'ostra',
  title: "Ostra: your fans' night",
  tagline: "Let's share the hype together.",
  moments: [moment('m1', 25, 'Clip from Forest Stage, 21:25'), moment('m2', 40, 'Clip from Forest Stage, 21:40'), moment('m3', 55, 'Clip from Forest Stage, 21:55')],
  shared: 3,
  aiEdited: false,
  titleCard: null,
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
const json = (moments: { id: string; caption: string }[]) => JSON.stringify({ moments });

describe('Ai.fanRecap (momentsEdit)', () => {
  it('keeps the time order and template captions, not AI-edited, when no key is set', async () => {
    expect(await new Ai(modelsFromEnv({})).fanRecap(recap, 'indie')).toEqual(recap);
  });

  it("takes the model's choice, order and captions when they pass the guards, and labels them AI-edited", async () => {
    const google = answer(json([
      { id: 'm3', caption: 'The Forest roars at 21:55' },
      { id: 'm1', caption: 'Where it all started' },
    ]));
    const result = await new Ai(only(google)).fanRecap(recap, 'indie');
    expect(result.aiEdited).toBe(true);
    expect(result.moments.map((m) => [m.submissionId, m.caption])).toEqual([
      ['m3', 'The Forest roars at 21:55'],
      ['m1', 'Where it all started'],
    ]);
    expect(result.moments[0]!.mediaId).toBe('media-m3');
    expect(JSON.stringify(google.doGenerateCalls[0]!.prompt)).toContain('m2 | Clip from Forest Stage, 21:40');
  });

  it('refuses an unknown or repeated id, too few moments, a long caption or an invented number', async () => {
    const refused = [
      json([{ id: 'm9', caption: 'Who?' }, { id: 'm1', caption: 'Hi' }]),
      json([{ id: 'm1', caption: 'Once' }, { id: 'm1', caption: 'Twice' }]),
      json([{ id: 'm1', caption: 'Only one of three' }]),
      json([{ id: 'm1', caption: 'x'.repeat(61) }, { id: 'm2', caption: 'ok' }]),
      json([{ id: 'm1', caption: '5000 fans went wild' }, { id: 'm2', caption: 'ok' }]),
      'not json',
    ];
    for (const text of refused) expect(await new Ai(only(answer(text))).fanRecap(recap, 'indie')).toEqual(recap);
  });

  it('asks nothing for an empty recap', async () => {
    const google = answer(json([]));
    const empty = { ...recap, moments: [], shared: 0 };
    expect(await new Ai(only(google)).fanRecap(empty, 'indie')).toEqual(empty);
    expect(google.doGenerateCalls).toHaveLength(0);
  });
});

describe('Higgsfield title cards', () => {
  it('never calls without a key', () => {
    expect(higgsfieldTitleCards({ key: undefined })).toBe(noTitleCards);
  });

  it('asks once per recap for an abstract 9:16 image, then gives its URL', async () => {
    const calls: { url: string; init?: RequestInit }[] = [];
    const fake = (async (url: string, init?: RequestInit) => {
      calls.push({ url, init });
      const body = url.endsWith('/z-image/turbo')
        ? { status: 'queued', request_id: 'r1', status_url: 'https://api.higgsfield.ai/requests/r1/status' }
        : { status: 'completed', images: [{ url: 'https://cdn.example.test/card.png' }] };
      return new Response(JSON.stringify(body), { status: 200 });
    }) as typeof fetch;
    const cards = higgsfieldTitleCards({ key: 'id:secret', fetch: fake, pollMs: 1 });

    expect(cards.get('artist:ostra', 'indie')).toBeNull();
    expect(cards.get('artist:ostra', 'indie')).toBeNull();
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(cards.get('artist:ostra', 'indie')).toBe('https://cdn.example.test/card.png');

    const submits = calls.filter((c) => c.url.endsWith('/z-image/turbo'));
    expect(submits).toHaveLength(1);
    expect(submits[0]!.init!.headers).toMatchObject({ Authorization: 'Key id:secret' });
    expect(JSON.parse(String(submits[0]!.init!.body))).toEqual({ prompt: titleCardPrompt('indie'), aspect_ratio: '9:16', resolution: '1k' });
    expect(titleCardPrompt('indie')).toContain('No people, no faces');
  });

  it('a failed generation leaves the plain card and is not retried', async () => {
    let submits = 0;
    const fake = (async () => {
      submits++;
      return new Response('{}', { status: 500 });
    }) as unknown as typeof fetch;
    const cards = higgsfieldTitleCards({ key: 'id:secret', fetch: fake, pollMs: 1 });
    cards.get('festival:festival', 'night');
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(cards.get('festival:festival', 'night')).toBeNull();
    expect(submits).toBe(1);
  });
});

describe('GET fan recaps', () => {
  it('the artist route edits the domain recap and adds the title card', async () => {
    const app = { fanRecap: { artistFanRecap: async () => recap } } as unknown as DomainApp;
    const cards = { get: () => 'https://cdn.example.test/card.png' };
    const body = await fanRecapRoutes[0]!.call!(app, { kind: 'artist', id: 'ostra' }, { artistId: 'ostra' }, new Ai(modelsFromEnv({}), () => {}, cards));
    expect(body).toEqual({ ...recap, titleCard: { url: 'https://cdn.example.test/card.png' } });
  });
});
