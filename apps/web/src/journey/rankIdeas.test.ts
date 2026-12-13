import type { IdeaView, Signal } from '@sidequest/contracts'
import { expect, it } from 'vitest'
import { rankIdeas, type Closeness } from './rankIdeas'

const idea = (id: string, about: string, fits: string[] = [], answer: IdeaView['answer'] = null): IdeaView => ({ id, title: id, text: '', about: [about], fits, time: '', answer })
const signal = (id: string, meaning: string, weight = 1): Signal => ({ id, kind: id, text: id, meaning, weight })
/** Stands in for the model: shared words. */
const near: Closeness = (a, b) => {
  const words = new Set(a.split(' '))
  return b.split(' ').filter((w) => words.has(w)).length / 4
}
const ids = (list: { idea: IdeaView }[]) => list.map((s) => s.idea.id)
const food = signal('food', 'tacos street food')
const calm = signal('calm', 'quiet evening rest', 0.8)
const ideas = [idea('album', 'quiet evening album'), idea('cook', 'tacos at home'), idea('market', 'street food market'), ...['letter', 'photos', 'trip', 'dance'].map((id) => idea(id, id))]

it('puts first what is closest to what the fan did, and says which fact it was', () => {
  const picks = rankIdeas({ ideas, signals: [food, calm] }, new Set(), near)
  expect(ids(picks)).toEqual(['market', 'album', 'cook'])
  expect(picks[0]!.because).toEqual([food])
})

it('a fact the fan leaves out no longer counts', () => {
  expect(ids(rankIdeas({ ideas, signals: [food, calm] }, new Set(['food']), near))).toEqual(['album'])
})

it('a no takes the idea away and pushes the similar ones down', () => {
  const said = ideas.map((i) => (i.id === 'market' ? { ...i, answer: 'no' as const, about: ['tacos street food market'] } : i))
  const before = rankIdeas({ ideas, signals: [food] }, new Set(), near).find((s) => s.idea.id === 'cook')!
  const after = rankIdeas({ ideas: said, signals: [food] }, new Set(), near)
  expect(ids(after)).toEqual(['cook'])
  expect(after[0]!.score).toBeLessThan(before.score)
})

it('without the model, the ideas written for what the fan did still come, strongest fact first', () => {
  const written = [idea('album', '', ['calm']), idea('cook', '', ['food']), idea('other', '', ['photo'])]
  expect(ids(rankIdeas({ ideas: written, signals: [food, calm] }, new Set(), null))).toEqual(['cook', 'album'])
})
