// "Ask for a quest": the fan says it in their words, the AI on the phone finds the closest open quests.
import type { QuestPhase, QuestView } from '@sidequest/contracts'
import { useMutation } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { phone } from '@/copy/phone'
import { Button, Chip, QuestCard } from '@/ds'
import { lookups, tileColor, useFestival, useMySchedule } from './data'
import { findQuests } from './search'

const copy = phone.search

export function QuestSearch({ quests, phase }: { quests: readonly QuestView[]; phase: QuestPhase }) {
  const festival = useFestival().data
  const zoneId = useMySchedule().data?.zoneId ?? null
  const [text, setText] = useState('')
  const search = useMutation({ mutationFn: (asked: string) => findQuests(asked, quests, festival!, zoneId) })
  if (!festival) return null
  const look = lookups(festival)
  const ask = (asked: string) => {
    setText(asked)
    if (asked.trim()) search.mutate(asked.trim())
  }
  const submit = (event: FormEvent) => {
    event.preventDefault()
    ask(text)
  }
  const result = search.data

  return (
    <section className="fan-card">
      <h2 className="Title-S">{copy.title}</h2>
      <form className="phone-ask" onSubmit={submit}>
        <input className="fan-input" value={text} maxLength={200} placeholder={copy.placeholder} aria-label={copy.label} onChange={(e) => setText(e.target.value)} />
        <Button type="submit" icon="search" disabled={search.isPending || !text.trim()}>
          {copy.go}
        </Button>
      </form>
      {!result && !search.isPending && (
        <div className="fan-row">
          {copy.examples[phase].map((example) => (
            <Chip key={example} onClick={() => ask(example)}>
              {example}
            </Chip>
          ))}
        </div>
      )}
      <div aria-live="polite" className="fan-stack" style={{ gap: 'var(--space-12)' }}>
        {search.isPending && <p className="Body-M">{copy.thinking}</p>}
        {result && !search.isPending && (
          <>
            <div className="fan-between">
              <p className="Label fan-eyebrow">{copy.results}</p>
              <button
                type="button"
                className="fan-link"
                onClick={() => {
                  setText('')
                  search.reset()
                }}
              >
                {copy.clear}
              </button>
            </div>
            {result.matches.length === 0 && <p className="Body-M">{copy.none}</p>}
            {result.matches.map(({ quest: q }) => (
              <Link key={q.id} to="/quests/$questId" params={{ questId: q.id }} className="fan-quest-link">
                <QuestCard
                  title={q.title}
                  meta={q.location.kind === 'zone' ? (look.zoneName(q.location.zoneId) ?? '') : phone.place(q)}
                  icon="zap"
                  color={tileColor(q.id)}
                  points={q.points}
                  multiplier={q.multiplier > 1 ? q.multiplier : undefined}
                />
              </Link>
            ))}
            {result.understood && <p className="Body-S fan-muted">{copy.understood(result.understood)}</p>}
          </>
        )}
      </div>
      <p className="Caption fan-muted">{result && !result.ai ? copy.without : copy.note}</p>
    </section>
  )
}
