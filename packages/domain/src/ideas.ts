/**
 * Ideas for after the festival. The fan's facts come from what they did over the whole road (quests,
 * songs, people, words, hours); each is shown to the fan as it is. Which idea fits which fact is first
 * a rule of the content, then the fan's phone orders them by meaning, and by what they said no to.
 */
import type { AnswerIdeaRequest, IdeaAnswer, IdeaView, JourneyStep, MoodWord, MyIdeas, Signal, StoredEvent } from '@sidequest/contracts';
import * as checkin from './checkin';
import * as journey from './journey';
import { DomainError, newEvent, payloadOf, type Command, type Ctx, type Query, type ReduceCtx } from './kernel';
import * as reports from './reports';
import type { State } from './state';

const QUEST = 'q-after-idea';

export interface IdeasState {
  /** Each fan's answer to each idea. */
  answers: Record<string, Record<string, IdeaAnswer>>;
}
export const initial: IdeasState = { answers: {} };

export function reduce(state: IdeasState, event: StoredEvent, _ctx: ReduceCtx): IdeasState {
  const said = payloadOf(event, 'idea_answered');
  if (!said) return state;
  const { [said.ideaId]: _before, ...others } = state.answers[said.fanId] ?? {};
  return { answers: { ...state.answers, [said.fanId]: said.answer ? { ...others, [said.ideaId]: said.answer } : others } };
}

// ─── What the fan's road says ────────────────────────────────────────────────

const MOOD_MEANS: Record<MoodWord, string> = {
  together: 'being together with friends, community, sharing a moment',
  free: 'feeling free, dancing, no plans',
  alive: 'energy, dancing, loud live music',
  surprised: 'discovering something unexpected and new',
  understood: 'deep conversations, feeling understood, reflection',
  brave: 'courage, trying something for the first time',
  calm: 'calm, rest, silence, quiet evenings',
  myself: 'being yourself, time alone, writing, creating',
};
const LATE = 21;

/** What fills the {names} of an idea. An idea whose name is missing is not offered. */
type Names = Partial<Record<'genre' | 'artist' | 'friend' | 'crew' | 'chapter', string>>;

function roadOf(state: State, ctx: Ctx, fanId: string): { signals: Signal[]; names: Names } {
  const facts = reports.factsAbout(state, ctx, fanId);
  if (!facts) throw new DomainError('unauthorized', 'Join the festival first');
  const { content } = ctx;
  const found = journey.taste(state, ctx, fanId, facts.profile).foundArtists;
  const crew = state.journey.crews.find((c) => c.fanIds.includes(fanId));
  const friend = journey.pairedWith(state, fanId);
  const chapter = content.chapters?.find((c) => c.id === state.journey.chapter[fanId]);
  const done = facts.quests.flatMap((c) => content.quests.find((q) => q.id === c.questId) ?? []);
  const brandOf = (id: string | null) => content.brands.find((b) => b.id === id)?.category ?? '';
  const isFood = (category: string) => category === 'food' || category === 'drinks';
  const food = done.filter((q) => isFood(brandOf(q.brandId)));
  const green = done.filter((q) => /cup|refill|bottle/i.test(q.title));
  const photos = facts.lines.filter((l) => l.what === 'photo').length + done.filter((q) => q.action === 'share').length;
  const live = facts.lines.filter((l) => journey.partAt(ctx, l.atMs) === 'live' && reports.isOwn(l));
  const hour = (ms: number) => Number(new Intl.DateTimeFormat('en-GB', { timeZone: content.timezone, hour: '2-digit', hourCycle: 'h23' }).format(ms));
  const late = live.filter((l) => hour(l.atMs) >= LATE || hour(l.atMs) < 6).length;
  const named = new Set([...food, ...green].map((q) => q.id));
  // Any other quest speaks for itself: its own words are what the model reads.
  const others = done.filter((q) => q.phase === 'festival' && q.type !== 'crew' && !named.has(q.id) && !q.artistId && q.action !== 'share').slice(-3);
  const times = (n: number, one: string, many: string) => (n === 1 ? one : many.replace('#', String(n)));

  const signals: Signal[] = [
    ...found.slice(0, 2).map((a): Signal => ({ id: `artist:${a.artistId}`, kind: 'artist', text: a.how === 'seen' ? `You were at ${a.name}’s set` : `You liked ${a.name} before you knew the name`, meaning: `discovering a new artist, ${a.genres.join(' and ')} music, live concerts`, weight: a.how === 'seen' ? 1 : 0.8 })),
    ...facts.foundGenres.slice(0, 1).map((g): Signal => ({ id: `genre:${g}`, kind: 'genre', text: `You found ${journey.genreWords(g)} here`, meaning: `${g} music, a genre that is new to them`, weight: 0.8 })),
    ...(friend ? [{ id: 'friend', kind: 'friend', text: `You met ${friend}`, meaning: 'a new friend, keeping in touch with somebody they just met', weight: 1 }] : []),
    ...(crew ? [{ id: 'crew', kind: 'crew', text: times(crew.fanIds.length, `You started ${crew.name}`, `You were # in ${crew.name}`), meaning: 'a group of friends doing things together', weight: crew.fanIds.length > 1 ? 0.9 : 0.5 }] : []),
    ...(food.length ? [{ id: 'food', kind: 'food', text: times(food.length, `You did “${food[0]!.title}”`, 'You did # quests with food and drinks'), meaning: 'street food, tasting new dishes and drinks', weight: Math.min(1, 0.6 + food.length * 0.2) }] : []),
    ...(green.length ? [{ id: 'green', kind: 'green', text: `You did “${green[0]!.title}”`, meaning: 'reusing cups and bottles, less waste, helping out', weight: 0.8 }] : []),
    ...(photos ? [{ id: 'photo', kind: 'photo', text: times(photos, 'You shared a moment', 'You shared # moments'), meaning: 'taking photos and sharing memories', weight: Math.min(1, 0.6 + photos * 0.2) }] : []),
    ...(live.length >= 4 && late * 2 > live.length ? [{ id: 'night', kind: 'night', text: `Most of your festival happened after ${LATE}:00`, meaning: 'late nights, dancing, going out', weight: 0.6 }] : []),
    ...(state.journey.moods[fanId] ?? []).map((w): Signal => ({ id: `mood:${w}`, kind: `mood:${w}`, text: `You said it felt “${w}”`, meaning: MOOD_MEANS[w], weight: 1 })),
    ...(chapter ? [{ id: 'chapter', kind: 'chapter', text: `You picked ${chapter.name} as your next festival`, meaning: 'planning a trip to the next festival', weight: 0.9 }] : []),
    ...others.map((q): Signal => ({ id: `quest:${q.id}`, kind: 'quest', text: `You did “${q.title}”`, meaning: `${q.title}. ${q.description}`, weight: 0.5 })),
  ];
  return { signals, names: { genre: facts.foundGenres[0] && journey.genreWords(facts.foundGenres[0]), artist: found[0]?.name, friend: friend ?? undefined, crew: crew?.name, chapter: chapter?.name } };
}

const mine: Query<void, MyIdeas> = (state, ctx, actor) => {
  if (actor.kind !== 'fan' || !actor.id) throw new DomainError('unauthorized', 'Join the festival first');
  const fanId = actor.id;
  const { signals, names } = roadOf(state, ctx, fanId);
  const answers = state.ideas.answers[fanId] ?? {};
  const byRule = (fits: string[]) => signals.reduce((sum, s) => (fits.includes(s.kind) ? sum + s.weight : sum), 0);
  const ideas = (ctx.content.ideas ?? []).flatMap((idea): IdeaView[] => {
    let complete = true;
    const title = idea.title.replace(/\{(\w+)\}/g, (_, name: keyof Names) => names[name] ?? ((complete = false), ''));
    return complete ? [{ ...idea, title, answer: answers[idea.id] ?? null }] : [];
  });
  const points = checkin.completed(state, fanId).has(QUEST) ? null : (ctx.content.quests.find((q) => q.id === QUEST)?.points ?? null);
  return { signals, ideas: ideas.sort((a, b) => byRule(b.fits) - byRule(a.fits)), points };
};
export const queries = { mine } satisfies Record<string, Query<any, any>>;

/** The first idea a fan says they did gives the points of its quest, once. */
const answer: Command<AnswerIdeaRequest & { ideaId: string }, JourneyStep> = (state, ctx, actor, { ideaId, answer: said }) => {
  if (actor.kind !== 'fan' || !actor.id) throw new DomainError('unauthorized', 'Join the festival first');
  if (!ctx.content.ideas?.some((i) => i.id === ideaId)) throw new DomainError('not_found', `No idea ${ideaId}`);
  if (journey.phaseOf(ctx).phase !== 'after') throw new DomainError('outside_window', 'These open after the last concert');
  const fanId = actor.id;
  const awards = said === 'done' && !checkin.completed(state, fanId).has(QUEST) ? checkin.award(state, ctx, fanId, QUEST, 'self') : [];
  const pointsAwarded = awards.reduce((sum, e) => sum + Number(e.payload.pointsAwarded), 0);
  return { events: [newEvent('idea_answered', actor, { fanId, ideaId, answer: said }), ...awards], result: { pointsAwarded } };
};
export const commands = { answer } satisfies Record<string, Command<any, any>>;
