// The copilot "Tell us what you want" (F16, §11.1) without a model: a small keyword parser that
// turns the fan's sentence into a CopilotIntent, and the "Understood" line the Now screen shows.
// The API tries a model first and falls back to this; the web mock uses only this.
import type { CopilotIntent, CopilotWant } from '@sidequest/contracts';
import type { Ctx } from './kernel';
import * as org from './org';
import type { State } from './state';

/** A concert the fan may name, as the copilot sees it. */
export type CopilotSet = { setId: string; artistName: string; start: string };

/** What the parser read, with the upcoming sets it chose from (the API's model gets the same list). */
export type CopilotDraft = { intent: CopilotIntent; sets: CopilotSet[] };

export const NO_INTENT: CopilotIntent = { minutes: null, wants: [], mustAttendSetId: null, maxWalkMin: null };

/** "nearby" with no number: a short walk. */
const NEARBY_WALK_MIN = 5;

// Words per want, English first, then Romanian without diacritics (the text is folded before matching).
const WANT_WORDS: Record<CopilotWant, RegExp> = {
  food: /\b(food|eat|eating|hungry|snack|lunch|dinner|taco|tacos|burger|mananc|mancare|foame)\b/, // english-check: allow — Romanian keywords the fan may type
  drink: /\b(drink|drinks|thirsty|smoothie|juice|beer|coffee|bautura|sete|suc)\b/, // english-check: allow — Romanian keywords the fan may type
  merch: /\b(merch|t-?shirt|shirt|hoodie|souvenir|tricou)\b/, // english-check: allow — Romanian keywords the fan may type
  artist: /\b(discover|new music|new artist|artists?|descopar\w*)\b/, // english-check: allow — Romanian keywords the fan may type
  quiet: /\b(quiet|calm|chill|less crowded|not crowded|empty|liniste|linistit\w*)\b/, // english-check: allow — Romanian keywords the fan may type
};
const WANTS = Object.keys(WANT_WORDS) as CopilotWant[];

/** Lowercase, without diacritics (combining marks), so a Romanian word typed with or without them matches. */
const fold = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** The festival's upcoming sets (moved ones at their new time), earliest first. */
export function upcomingSets(state: State, ctx: Ctx): CopilotSet[] {
  const name = (id: string) => ctx.content.artists.find((a) => a.id === id)?.name ?? id;
  return org
    .concerts(state, ctx)
    .filter((c) => Date.parse(c.start) > ctx.festivalNowMs)
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))
    .map((c) => ({ setId: c.id, artistName: name(c.artistId), start: c.start }));
}

/** The keyword reading of a sentence: numbers with "min"/"h", want words, and an artist's name from the upcoming sets. */
export function parseIntent(text: string, sets: readonly CopilotSet[]): CopilotIntent {
  let rest = fold(text);

  // "max 5 min walk", "5 minutes away", "within 5 min on foot": a walk limit, read before the time budget.
  let maxWalkMin: number | null = null;
  const walk = /(\d+)\s*(?:de\s*)?min(?:ute|utes|s)?\.?\s*(?:walk|walking|away|on foot|de mers|pe jos)/.exec(rest); // english-check: allow — Romanian phrases the fan may type
  if (walk) {
    maxWalkMin = Number(walk[1]);
    rest = rest.replace(walk[0], ' ');
  } else if (/\b(nearby|close by|near me|aproape)\b/.test(rest)) {
    maxWalkMin = NEARBY_WALK_MIN;
  }

  let minutes: number | null = null;
  const mins = /(\d+)\s*(?:de\s*)?(?:min|mins|minute|minutes)\b/.exec(rest);
  const hours = /(\d+(?:\.\d+)?)\s*(?:h|hr|hrs|hour|hours|ore|ora)\b/.exec(rest); // english-check: allow — Romanian words the fan may type
  if (mins) minutes = Number(mins[1]);
  else if (hours) minutes = Math.round(Number(hours[1]) * 60);

  const named = sets.find((s) => rest.includes(fold(s.artistName)));
  return {
    minutes: minutes && minutes > 0 && minutes <= 600 ? minutes : null,
    wants: WANTS.filter((want) => WANT_WORDS[want].test(rest)),
    mustAttendSetId: named?.setId ?? null,
    maxWalkMin: maxWalkMin && maxWalkMin > 0 && maxWalkMin <= 60 ? maxWalkMin : null,
  };
}

/** True when the intent asks for nothing. */
export const isEmptyIntent = (i: CopilotIntent) => i.minutes === null && i.wants.length === 0 && i.mustAttendSetId === null && i.maxWalkMin === null;

const WANT_LABEL: Record<CopilotWant, string> = { food: 'food', drink: 'drinks', merch: 'merch', artist: 'artists', quiet: 'quiet zone' };

/** "40 min · food · Nova Kairo 22:00 · max 5 min walk": what the copilot understood, in the festival's clock. */
export function understood(intent: CopilotIntent, sets: readonly { setId: string; artistName: string; start: string }[], timeZone: string): string {
  const clock = (iso: string) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone }).format(Date.parse(iso));
  const set = intent.mustAttendSetId ? sets.find((s) => s.setId === intent.mustAttendSetId) : undefined;
  return [
    intent.minutes !== null ? `${intent.minutes} min` : null,
    ...intent.wants.map((w) => WANT_LABEL[w]),
    set ? `${set.artistName} ${clock(set.start)}` : null,
    intent.maxWalkMin !== null ? `max ${intent.maxWalkMin} min walk` : null,
  ]
    .filter((part): part is string => part !== null)
    .join(' · ');
}
