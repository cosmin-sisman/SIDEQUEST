import type { BrandStats } from '@sidequest/contracts';
import { brandSummarySystem } from './prompts/brand-summary';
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
