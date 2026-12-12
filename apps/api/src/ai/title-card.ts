/**
 * An optional generated background for a fans' recap's first card (#75), from Higgsfield's
 * text-to-image API (docs.higgsfield.ai: `POST /z-image/turbo`, then poll the request's
 * `status_url`; auth `Authorization: Key <id>:<secret>`). Abstract only: the prompt asks for no
 * people, faces, text or logos. It is paid per image, so each recap asks once per process: the
 * first read starts the request and shows the plain card; a later read gets the image when ready.
 * Without `HIGGSFIELD_API_KEY` nothing is ever called.
 */
import { randomUUID } from 'node:crypto';

const API = 'https://api.higgsfield.ai';
const TERMINAL = new Set(['completed', 'failed', 'nsfw', 'canceled']);

export type TitleCards = {
  /** The image URL for this recap when ready, else null (and the first call starts it). */
  get(recapKey: string, mood: string): string | null;
};

export const noTitleCards: TitleCards = { get: () => null };

/** Abstract, no people: the only description the provider gets. */
export const titleCardPrompt = (mood: string) =>
  `Abstract vertical poster background for a music festival night recap, ${mood}. ` +
  'Neon stage lights, soft haze, confetti and bokeh, rich night colours. ' +
  'No people, no faces, no hands, no silhouettes, no text, no letters, no logos.';

type Options = {
  /** `<key id>:<key secret>`, as the Higgsfield console gives them. */
  key: string | undefined;
  fetch?: typeof fetch;
  log?: (message: string) => void;
  pollMs?: number;
  timeoutMs?: number;
};

export function higgsfieldTitleCards({ key, fetch: http = fetch, log = () => {}, pollMs = 3_000, timeoutMs = 120_000 }: Options): TitleCards {
  if (!key) return noTitleCards;
  const cards = new Map<string, { url: string | null }>();
  const headers = { Authorization: `Key ${key}`, 'Content-Type': 'application/json' };

  async function generate(mood: string): Promise<string | null> {
    const submit = await http(`${API}/z-image/turbo`, {
      method: 'POST',
      headers: { ...headers, 'Idempotency-Key': randomUUID() },
      body: JSON.stringify({ prompt: titleCardPrompt(mood), aspect_ratio: '9:16', resolution: '1k' }),
    });
    if (!submit.ok) throw new Error(`submit ${submit.status}`);
    const { status_url: statusUrl } = (await submit.json()) as { status_url?: string };
    if (!statusUrl) throw new Error('no status_url');
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, pollMs));
      const poll = await http(statusUrl, { headers });
      if (!poll.ok) throw new Error(`status ${poll.status}`);
      const body = (await poll.json()) as { status?: string; images?: { url?: string }[] };
      if (body.status && TERMINAL.has(body.status)) {
        if (body.status !== 'completed') throw new Error(`ended ${body.status}`);
        return body.images?.[0]?.url ?? null;
      }
    }
    throw new Error('timed out');
  }

  return {
    get(recapKey, mood) {
      const card = cards.get(recapKey);
      if (card) return card.url;
      const entry = { url: null as string | null };
      cards.set(recapKey, entry);
      // A failure keeps the plain card for this process: no retry loop on a paid API.
      generate(mood).then(
        (url) => (entry.url = url),
        (error: unknown) => log(`title card for ${recapKey}: ${error instanceof Error ? error.message : String(error)}`),
      );
      return null;
    },
  };
}
