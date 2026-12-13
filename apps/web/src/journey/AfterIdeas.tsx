import { JourneyStep, type IdeaAnswer } from '@sidequest/contracts'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { api } from '@/api/client'
import { journey } from '@/copy/journey'
import { Button, Chip, Icon, Points } from '@/ds'
import { stepError } from './data'
import { rankIdeas, useCloseness, useIdeas } from './rankIdeas'

const copy = journey.ideas
const SHOWN = 3

/** Things to do after the festival, picked from what this fan did, each with the reason why. */
export function Ideas() {
  const queryClient = useQueryClient()
  const { data } = useIdeas()
  const reader = useCloseness()
  // Left out on this phone only: it changes the picks, not the fan's history.
  const [ignored, setIgnored] = useState<ReadonlySet<string>>(new Set())
  const answer = useMutation({
    mutationFn: ({ id, value }: { id: string; value: IdeaAnswer | null }) => api.post(`/api/me/ideas/${id}`, { answer: value }, JourneyStep),
    onSettled: () => queryClient.invalidateQueries(),
  })
  const near = reader.data?.near ?? null
  const picks = useMemo(() => (data && !reader.isPending ? rankIdeas(data, ignored, near) : []), [data, reader.isPending, ignored, near])
  if (!data) return null

  const mine = data.ideas.filter((i) => i.answer === 'yes' || i.answer === 'done')
  const refused = data.ideas.filter((i) => i.answer === 'no')
  const say = (id: string, value: IdeaAnswer | null) => answer.mutate({ id, value })
  const toggle = (id: string) =>
    setIgnored((before) => {
      const next = new Set(before)
      if (!next.delete(id)) next.add(id)
      return next
    })

  return (
    <section className="fan-section" aria-busy={reader.isPending}>
      <div>
        <div className="fan-between">
          <h2 className="Title-M">{copy.title}</h2>
          {data.points !== null && <Points value={data.points} />}
        </div>
        <p className="Body-M fan-muted">{copy.lead}</p>
      </div>

      {data.signals.length === 0 ? (
        <p className="Body-M fan-card">{copy.noSignals}</p>
      ) : (
        <details className="fan-card ideas__known">
          <summary className="Title-S">{copy.known(data.signals.length - data.signals.filter((s) => ignored.has(s.id)).length)}</summary>
          <p className="Body-M fan-muted">{copy.knownLead}</p>
          <div className="fan-row">
            {data.signals.map((s) => (
              <button key={s.id} type="button" className="ideas__signal Body-M" aria-pressed={!ignored.has(s.id)} onClick={() => toggle(s.id)}>
                {s.text}
              </button>
            ))}
          </div>
        </details>
      )}

      {reader.isPending && data.signals.length > 0 && <p className="Body-M fan-muted">{copy.reading}</p>}
      {picks.slice(0, SHOWN).map(({ idea, because }) => (
        <article key={idea.id} className="fan-card ideas__pick">
          <p className="Label fan-eyebrow">{idea.time}</p>
          <h3 className="Title-M">{idea.title}</h3>
          <p className="Body-M">{idea.text}</p>
          <ul className="road__why">
            {because.map((s) => (
              <li key={s.id} className="Body-M fan-muted">
                <Icon name="sparkle" size={18} /> {s.text}
              </li>
            ))}
          </ul>
          <div className="ideas__answers">
            <Button icon="check" disabled={answer.isPending} onClick={() => say(idea.id, 'yes')}>
              {copy.yes}
            </Button>
            <Button kind="secondary" icon="x" disabled={answer.isPending} onClick={() => say(idea.id, 'no')}>
              {copy.no}
            </Button>
          </div>
        </article>
      ))}
      {!reader.isPending && data.signals.length > 0 && picks.length === 0 && <p className="Body-M fan-card">{ignored.size > 0 ? copy.allIgnored : copy.noMore}</p>}
      {answer.error && <p className="Body-S fan-note fan-note--error">{stepError(answer.error)}</p>}

      {mine.length > 0 && (
        <div className="fan-card">
          <p className="Label fan-eyebrow">{copy.mine}</p>
          {mine.map((idea) => (
            <div key={idea.id} className="fan-between ideas__mine">
              <p className="Title-S">{idea.title}</p>
              {idea.answer === 'done' ? (
                <Chip kind="selected">{copy.done}</Chip>
              ) : (
                <Button kind="secondary" icon="check" disabled={answer.isPending} onClick={() => say(idea.id, 'done')}>
                  {copy.didIt}
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
      {refused.length > 0 && (
        <button type="button" className="fan-link ideas__undo" disabled={answer.isPending} onClick={() => say(refused.at(-1)!.id, null)}>
          {copy.undo(refused.at(-1)!.title)}
        </button>
      )}
      <p className="Caption fan-muted">{near ? copy.ai : reader.isPending ? '' : copy.noAi}</p>
    </section>
  )
}
