import { CampaignDraft, CopilotIntent, type BrandStats, type FanRecap, type NightRecap } from '@sidequest/contracts';
import { assistant } from '@sidequest/domain';
import { z } from 'zod';
import { campaignProposalsSystem } from './prompts/campaign-proposals';
import { brandSummarySystem } from './prompts/brand-summary';
import { copilotIntentSystem } from './prompts/copilot-intent';
import { momentsEditSystem } from './prompts/moments-edit';
import { nightRecapSystem } from './prompts/night-recap';
import type { AiFunction } from './router';

/** What brandSummary reads: the numbers of the brand panel. */
export type BrandSummaryInput = Pick<BrandStats, 'funnel' | 'perHour' | 'segments'>;

/** The festival's wall clock (the content's times are Bucharest time), such as 21:00, whatever offset the timestamp has. */
const festivalClock = (iso: string) =>
  new Date(iso).toLocaleTimeString('en-GB', { timeZone: 'Europe/Bucharest', hour: '2-digit', minute: '2-digit', hour12: false });

/** The facts, one per line, in the words the model and the stub both use. Only these numbers may appear in a summary. */
export function brandFacts({ funnel, perHour, segments }: BrandSummaryInput): string[] {
  const percent = (part: number, whole: number) => (whole > 0 ? ` (${Math.round((part / whole) * 100)}% of them)` : '');
  const facts = [
    `Fans shown the quest: ${funnel.shown}`,
    `Fans who accepted it: ${funnel.accepted}${percent(funnel.accepted, funnel.shown)}`,
    `Fans who checked in: ${funnel.checkedIn}${percent(funnel.checkedIn, funnel.accepted)}`,
    `Fans who completed it: ${funnel.completed}`,
    `Rewards claimed: ${funnel.claimed}`,
  ];
  const total = perHour.reduce((sum, h) => sum + h.checkins, 0);
  facts.push(`Check-ins in the window: ${total}`);
  const busiest = perHour.reduce<(typeof perHour)[number] | null>((best, h) => (h.checkins > (best?.checkins ?? 0) ? h : best), null);
  if (busiest) facts.push(`Busiest hour: ${festivalClock(busiest.hour)} with ${busiest.checkins} check-in${busiest.checkins === 1 ? '' : 's'}`);
  const largest = [...segments].sort((a, b) => b.users - a.users)[0];
  if (largest) facts.push(`Largest fan segment: ${largest.genre} with ${largest.users} fans`);
  return facts;
}

/** Every number written in a text: 38, 38%, 21:00 (21 and 00 → 0), 2.5. */
export const numbersIn = (text: string): number[] => (text.match(/\d+(?:\.\d+)?/g) ?? []).map(Number);

/** The number guard: a summary may only repeat numbers that are in the facts. */
export function onlyKnownNumbers(text: string, facts: readonly string[]): boolean {
  const known = new Set(numbersIn(facts.join('\n')));
  return numbersIn(text).every((n) => known.has(n));
}

export const brandSummary: AiFunction<BrandSummaryInput> = {
  name: 'brandSummary',
  // Tried in order; a provider without a key in env is skipped. Small, fast models: it is a short text.
  routes: [
    { model: 'google:gemini-3.8-flash', reasoning: 'low', maxOutputTokens: 400 },
    { model: 'openai:gpt-5.4-mini', reasoning: 'low', maxOutputTokens: 400 },
    { model: 'anthropic:claude-haiku-5-5', reasoning: 'low', maxOutputTokens: 400 },
  ],
  system: brandSummarySystem,
  prompt: (input) => `Facts:\n${brandFacts(input).map((f) => `- ${f}`).join('\n')}`,
  accept: (text, input) => onlyKnownNumbers(text, brandFacts(input)),
  stub: ({ funnel, perHour }) => {
    // Fans can check in without being shown the quest (they walk up to the stand), so each count stands alone.
    if (Object.values(funnel).every((n) => n === 0)) return 'No fan activity on the quest yet.';
    const facts = brandFacts({ funnel, perHour, segments: [] });
    const busiest = facts.find((f) => f.startsWith('Busiest hour: '))?.replace('Busiest hour: ', '');
    return [
      funnel.shown > 0 ? `${funnel.shown} fans were shown the quest and ${funnel.accepted} accepted it.` : '',
      `${funnel.checkedIn} checked in, ${funnel.completed} completed it and ${funnel.claimed} claimed a reward.`,
      busiest ? `Check-ins peaked at ${busiest}.` : '',
    ]
      .filter(Boolean)
      .join(' ');
  },
};

/** The facts of a fan's night, one per line; the nickname stays out (the model needs no name of a person). */
export function nightFacts(r: NightRecap): string[] {
  const list = (items: string[]) => (items.length > 0 ? items.join(', ') : 'none');
  return [
    `Festival: ${r.festivalName}`,
    `Day: ${r.day}`,
    `Artists seen: ${list(r.artists.map((a) => `${a.name} at ${a.stageName}`))}`,
    `Artist discovered: ${r.discovered ? `${r.discovered.name}${r.discovered.genres.length ? ` (${r.discovered.genres.join(', ')})` : ''}` : 'none'}`,
    `Quests done: ${r.questsDone}`,
    `Points: ${r.points}`,
    `Rewards: ${list(r.rewards.map((x) => x.name))}`,
    `Brand stands visited: ${list(r.brands.map((b) => b.name))}`,
  ];
}

/** The model's answer as the three titles, or null when it is not exactly three short lines. */
export function titleLines(text: string): NightRecap['titles'] | null {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length !== 3 || lines.some((l) => l.length > 60)) return null;
  const [opening, quests, closing] = lines as [string, string, string];
  return { opening, quests, closing };
}

export const nightRecap: AiFunction<NightRecap> = {
  name: 'nightRecap',
  // Tried in order; a provider without a key in env is skipped. Three short lines: small, fast models.
  routes: [
    { model: 'google:gemini-3.8-flash', reasoning: 'low', maxOutputTokens: 200 },
    { model: 'openai:gpt-5.4-mini', reasoning: 'low', maxOutputTokens: 200 },
    { model: 'anthropic:claude-haiku-5-5', reasoning: 'low', maxOutputTokens: 200 },
  ],
  system: nightRecapSystem,
  prompt: (input) => `Facts:\n${nightFacts(input).map((f) => `- ${f}`).join('\n')}`,
  accept: (text, input) => titleLines(text) !== null && onlyKnownNumbers(text, nightFacts(input)),
  // Without a model, the domain's template titles stand.
  stub: ({ titles }) => [titles.opening, titles.quests, titles.closing].join('\n'),
};

/** What campaignProposals reads: the brand's objective and what the domain allows it to draft from. */
export type CampaignInput = { objective: string; context: assistant.CampaignContext };

const ThreeDrafts = z.array(CampaignDraft).length(3);

/** The facts the model drafts from: ids, names and limits only. */
function campaignFacts({ context }: CampaignInput) {
  const { brand, stations, zones, rewards, festival } = context;
  return {
    brand: { id: brand.id, name: brand.name, category: brand.category, sellsAlcohol: brand.isAlcohol },
    stations,
    zones,
    rewards,
    festivalHours: { opens: festival.opens, closes: festival.closes, utcOffset: festival.offset },
  };
}

/**
 * The model's 3 drafts, or null. The guard: the JSON must match the contracts' schema, and every
 * draft must pass the domain's rules (known zone, the brand's own station in that zone, a reward with
 * stock for every place, 18+ for alcohol, a window inside the festival hours).
 */
export function draftsOf(text: string, input: CampaignInput): CampaignDraft[] | null {
  const json = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  let value: unknown;
  try {
    value = JSON.parse(json);
  } catch {
    return null;
  }
  const parsed = ThreeDrafts.safeParse(value);
  if (!parsed.success) return null;
  return parsed.data.every((d) => assistant.problemsOf(d, input.context).length === 0) ? parsed.data : null;
}

export const campaignProposals: AiFunction<CampaignInput> = {
  name: 'campaignProposals',
  // Tried in order; a provider without a key in env is skipped. Structured JSON for 3 quests: a little more room.
  routes: [
    { model: 'google:gemini-3.8-flash', reasoning: 'low', maxOutputTokens: 2000 },
    { model: 'openai:gpt-5.4-mini', reasoning: 'low', maxOutputTokens: 2000 },
    { model: 'anthropic:claude-haiku-5-5', reasoning: 'low', maxOutputTokens: 2000 },
  ],
  system: campaignProposalsSystem,
  prompt: (input) => `Objective: ${input.objective}\n\nFacts:\n${JSON.stringify(campaignFacts(input), null, 2)}`,
  accept: (text, input) => draftsOf(text, input) !== null,
  // Without a model, the domain's templates for the brand's category.
  stub: ({ context }) => JSON.stringify(context.templates),
};

/** What copilotIntent reads: the fan's sentence, the upcoming sets it may name, and the keyword reading (the stub). */
export type CopilotIntentInput = {
  text: string;
  sets: readonly { setId: string; artistName: string; start: string }[];
  keywords: CopilotIntent;
};

/** The model's JSON as a CopilotIntent, or null when it is not one (a code fence around it is tolerated). */
export function parseIntentJson(text: string): CopilotIntent | null {
  const body = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  try {
    const parsed = CopilotIntent.safeParse(JSON.parse(body));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

/** The guards: valid JSON for the schema, a set from the list, and only numbers the fan wrote. */
export function acceptIntent(text: string, input: CopilotIntentInput): boolean {
  const intent = parseIntentJson(text);
  if (!intent) return false;
  if (intent.mustAttendSetId !== null && !input.sets.some((s) => s.setId === intent.mustAttendSetId)) return false;
  const written = new Set(numbersIn(input.text));
  // "an hour" and "nearby" carry no digit: a model may turn them into 60 and 5, as the keyword parser does.
  const allowed = (n: number | null, extra: readonly number[]) => n === null || written.has(n) || extra.includes(n);
  return allowed(intent.minutes, [60, 90, 120]) && allowed(intent.maxWalkMin, [5]);
}

export const copilotIntent: AiFunction<CopilotIntentInput> = {
  name: 'copilotIntent',
  // Tried in order; a provider without a key in env is skipped. A short JSON answer: small, fast models.
  routes: [
    { model: 'google:gemini-3.8-flash', reasoning: 'low', maxOutputTokens: 200 },
    { model: 'openai:gpt-5.4-mini', reasoning: 'low', maxOutputTokens: 200 },
    { model: 'anthropic:claude-haiku-5-5', reasoning: 'low', maxOutputTokens: 200 },
  ],
  system: copilotIntentSystem,
  prompt: ({ text, sets }) =>
    `Upcoming sets:\n${sets.map((s) => `${s.setId} | ${s.artistName} | ${festivalClock(s.start)}`).join('\n')}\n\nFan: ${text}`,
  accept: acceptIntent,
  // Without a model, the domain's keyword reading stands.
  stub: ({ keywords }) => JSON.stringify(keywords),
};

/** The facts of a fans' recap: its title, then one moment per line as `id | template caption`. */
export function momentFacts(r: FanRecap): string[] {
  return [`Story: ${r.title}`, ...r.moments.map((m) => `${m.submissionId} | ${m.caption}`)];
}

const MomentsEditJson = z.object({
  moments: z.array(z.object({ id: z.string(), caption: z.string().trim().min(1).max(60) })).min(1),
});

/**
 * The model's JSON as the recap's moments in its order with its captions, or null when it breaks a
 * guard: an id not in the recap or twice, fewer than half the moments, a caption over 60 characters,
 * or a number that is not in the facts.
 */
export function editedMoments(text: string, input: FanRecap): FanRecap['moments'] | null {
  const body = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  let parsed;
  try {
    parsed = MomentsEditJson.safeParse(JSON.parse(body));
  } catch {
    return null;
  }
  if (!parsed.success) return null;
  const byId = new Map(input.moments.map((m) => [m.submissionId, m]));
  const ids = parsed.data.moments.map((m) => m.id);
  if (new Set(ids).size !== ids.length || ids.some((id) => !byId.has(id))) return null;
  if (ids.length < Math.ceil(input.moments.length / 2)) return null;
  if (!onlyKnownNumbers(parsed.data.moments.map((m) => m.caption).join('\n'), momentFacts(input))) return null;
  return parsed.data.moments.map((m) => ({ ...byId.get(m.id)!, caption: m.caption }));
}

export const momentsEdit: AiFunction<FanRecap> = {
  name: 'momentsEdit',
  // Tried in order; a provider without a key in env is skipped. A short JSON answer over at most 8 lines.
  routes: [
    { model: 'google:gemini-3.8-flash', reasoning: 'low', maxOutputTokens: 600 },
    { model: 'openai:gpt-5.4-mini', reasoning: 'low', maxOutputTokens: 600 },
    { model: 'anthropic:claude-haiku-5-5', reasoning: 'low', maxOutputTokens: 600 },
  ],
  system: momentsEditSystem,
  prompt: (input) => momentFacts(input).join('\n'),
  accept: (text, input) => editedMoments(text, input) !== null,
  // Without a model, the domain's time order and template captions stand.
  stub: ({ moments }) => JSON.stringify({ moments: moments.map((m) => ({ id: m.submissionId, caption: m.caption })) }),
};
