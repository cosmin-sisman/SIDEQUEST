// Ranks the open quests against what the fan typed. The meaning comes from the text model on the
// phone; the hard facts in the sentence ("20 minutes", "max 5 min walk", food, drinks) from the
// copilot's keyword reading, which only filters or nudges.
import type { CopilotIntent, Festival, QuestView } from '@sidequest/contracts'
import { copilot } from '@sidequest/domain'
import { loadReader } from '@/ai/meaning'

export type QuestMatch = { quest: QuestView; score: number }
export type SearchResult = { matches: QuestMatch[]; understood: string; ai: boolean }

const MAX_RESULTS = 3
/** A match this much weaker than the best one is another subject. */
const CLOSE_TO_BEST = 0.05
const KEYWORD_NUDGE = 0.1

const CATEGORY = { food: 'food', drink: 'drinks', merch: 'merch' } as const
const WANT_WORDS = { food: /dinner|eat|dish|taco|food|table/i, drink: /smoothie|coffee|lemonade|drink|water/i, merch: /t-shirt|merch/i, artist: /artist|concert|set|stage|song/i, quiet: /quiet|calm|breathe|empty|room/i } as const

const words = (text: string) => new Set(text.toLowerCase().match(/[a-z]{4,}/g) ?? [])

function wantsIt(quest: QuestView, intent: CopilotIntent, festival: Festival): boolean {
  const category = festival.brands.find((b) => b.id === quest.brandId)?.category
  return intent.wants.some((want) => (want in CATEGORY && category === CATEGORY[want as keyof typeof CATEGORY]) || WANT_WORDS[want].test(`${quest.title} ${quest.description}`))
}

function fits(quest: QuestView, intent: CopilotIntent, festival: Festival, zoneId: string | null): boolean {
  const walk = quest.location.kind === 'zone' && zoneId && zoneId !== quest.location.zoneId ? (festival.walkMinutes[zoneId]?.[quest.location.zoneId] ?? 10) : 0
  if (intent.maxWalkMin !== null && walk > intent.maxWalkMin) return false
  return intent.minutes === null || walk + quest.durationMin <= intent.minutes
}

export async function findQuests(text: string, quests: readonly QuestView[], festival: Festival, zoneId: string | null): Promise<SearchResult> {
  const intent = copilot.parseIntent(text, [])
  const open = quests.filter((q) => q.status !== 'completed' && q.unavailableReason === null && fits(q, intent, festival, zoneId))
  const reader = await loadReader().catch(() => null)
  const asked = words(text)
  const score = (q: QuestView) => {
    const body = `${q.title}. ${q.description}`
    const phrases = [...(q.asks ?? []), q.title]
    const nudge = wantsIt(q, intent, festival) ? KEYWORD_NUDGE : 0
    if (reader) return Math.max(...phrases.map((p) => reader.similarity(reader.embed(text), reader.embed(p)))) + nudge
    return [...words([body, ...phrases].join(' '))].filter((w) => asked.has(w)).length * 0.1 + nudge
  }
  const ranked = open.map((quest) => ({ quest, score: score(quest) })).sort((a, b) => b.score - a.score)
  const best = ranked[0]?.score ?? 0
  return {
    matches: ranked.filter((m) => m.score > 0 && m.score >= best - CLOSE_TO_BEST).slice(0, MAX_RESULTS),
    understood: copilot.isEmptyIntent(intent) ? '' : copilot.understood(intent, [], festival.timezone),
    ai: reader !== null,
  }
}
