// Orders the ideas for after the festival by meaning. The server says what the fan did and which ideas
// could follow; the text model on the phone compares the two, so nothing about the fan leaves it. What
// they said yes or no to moves the rest. Without the model the order is the content's own rule.
import { MyIdeas, type IdeaAnswer, type IdeaView, type Signal } from '@sidequest/contracts'
import { useQuery } from '@tanstack/react-query'
import { loadReader } from '@/ai/meaning'
import { api } from '@/api/client'

/** The only part of the model this needs, so a test can stand in for it. */
export type Closeness = (a: string, b: string) => number
export type Suggestion = { idea: IdeaView; because: Signal[]; score: number }

/** An idea written for a kind of fact is closer to it than words alone say. */
const WRITTEN_FOR = 0.15
/** How far an answer moves the ideas that mean something similar. A no says more than a yes. */
const LIKED = 0.5
const REFUSED = 1
const REASONS = 2

const closest = (near: Closeness, meaning: string, idea: IdeaView) => Math.max(...idea.about.map((a) => near(meaning, a)))
/** How much closer than usual: any two sentences are a little alike, and only the rest says something. */
function closerThanUsual(near: Closeness, meaning: string, ideas: IdeaView[]): (idea: IdeaView) => number {
  const all = new Map(ideas.map((idea) => [idea.id, closest(near, meaning, idea)]))
  const usual = [...all.values()].reduce((sum, v) => sum + v, 0) / all.size
  return (idea) => all.get(idea.id)! - usual
}

export function rankIdeas({ ideas, signals }: Pick<MyIdeas, 'ideas' | 'signals'>, ignored: ReadonlySet<string>, near: Closeness | null): Suggestion[] {
  const used = signals.filter((s) => !ignored.has(s.id))
  const answered = (...which: IdeaAnswer[]) => ideas.filter((i) => i.answer !== null && which.includes(i.answer))
  const byFact = used.map((signal) => ({ signal, closeness: near ? closerThanUsual(near, signal.meaning, ideas) : () => 0 }))
  const likeThose = (others: IdeaView[]) => {
    const each = near ? others.map((o) => closerThanUsual(near, o.about[0]!, ideas)) : []
    return (idea: IdeaView) => Math.max(0, ...each.map((closeness) => closeness(idea)))
  }
  const [liked, refused] = [likeThose(answered('yes', 'done')), likeThose(answered('no'))]
  const ranked = ideas
    .filter((idea) => idea.answer === null)
    .map((idea) => {
      const links = byFact
        .map(({ signal, closeness }) => ({ signal, pull: signal.weight * (closeness(idea) + (idea.fits.includes(signal.kind) ? WRITTEN_FOR : 0)) }))
        .filter((l) => l.pull > 0)
        .sort((a, b) => b.pull - a.pull)
      const [first, second] = links
      const score = (first?.pull ?? 0) + (second?.pull ?? 0) / 2 + LIKED * liked(idea) - REFUSED * refused(idea)
      // The reasons shown are the facts that moved it most; a faint second one would only be noise.
      const because = links.slice(0, REASONS).filter((l) => l.pull >= first!.pull * 0.6)
      return { idea, because: because.map((l) => l.signal), score }
    })
    .filter((s) => s.because.length > 0)
    .sort((a, b) => b.score - a.score)
  // The best idea of each kind of fact, then the second best: three picks speak of three sides of the fan.
  const seen = new Map<string, number>()
  const turn = new Map(
    ranked.map(({ idea, because }) => {
      const kind = because[0]!.kind
      seen.set(kind, (seen.get(kind) ?? -1) + 1)
      return [idea.id, seen.get(kind)!]
    }),
  )
  return ranked.sort((a, b) => turn.get(a.idea.id)! - turn.get(b.idea.id)! || b.score - a.score)
}

export const useIdeas = () => useQuery({ queryKey: ['me', 'ideas'], queryFn: () => api.get('/api/me/ideas', MyIdeas) })

/** The model's sense of how close two texts are; `null` when this phone cannot run it. */
export const useCloseness = () =>
  useQuery({
    queryKey: ['reader'],
    queryFn: async (): Promise<{ near: Closeness | null }> => {
      const reader = await loadReader().catch(() => null)
      return { near: reader && ((a, b) => reader.similarity(reader.embed(a), reader.embed(b))) }
    },
    staleTime: Infinity,
  })
