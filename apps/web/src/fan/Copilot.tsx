// The copilot "Tell us what you want" on Now (F16, §11.1): a sentence or a chip becomes an
// intent; the planner on the server does the rest. The Understood line is the server's.
import type { CopilotIntent, NowResponse } from '@sidequest/contracts'
import { useState, type FormEvent } from 'react'
import { copilot as copy, type CopilotChip } from '@/copy/copilot'
import { Button, Chip } from '@/ds'
import { useCopilotRead, useFestival } from '@/fan/data'

const EMPTY: CopilotIntent = { minutes: null, wants: [], mustAttendSetId: null, maxWalkMin: null }

const isEmpty = (i: CopilotIntent) => i.minutes === null && i.wants.length === 0 && i.mustAttendSetId === null && i.maxWalkMin === null

/** A chip adds to what the fan already asked: its wants join, its other values replace. */
function withChip(current: CopilotIntent | null, add: Partial<CopilotIntent>): CopilotIntent {
  const base = current ?? EMPTY
  return {
    minutes: add.minutes ?? base.minutes,
    wants: [...new Set([...base.wants, ...(add.wants ?? [])])],
    mustAttendSetId: add.mustAttendSetId ?? base.mustAttendSetId,
    maxWalkMin: add.maxWalkMin ?? base.maxWalkMin,
  }
}

/** The text field and the chips, below the top 3. */
export function CopilotAsk({ now, intent, onIntent }: { now: NowResponse; intent: CopilotIntent | null; onIntent: (i: CopilotIntent | null) => void }) {
  const festival = useFestival()
  const read = useCopilotRead()
  const [text, setText] = useState('')
  const [nothing, setNothing] = useState(false)

  /** The upcoming set of the chip's artist, from the festival content. */
  const setOf = (chip: CopilotChip): string | null => {
    if (!chip.beforeArtist) return null
    const artist = festival.data?.artists.find((a) => a.name === chip.beforeArtist)
    const set = festival.data?.concerts
      .filter((c) => c.artistId === artist?.id && Date.parse(c.start) > Date.parse(now.festivalTime))
      .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))[0]
    return set?.id ?? null
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!text.trim()) return
    read.mutate(text.trim(), {
      onSuccess: (answer) => {
        setNothing(isEmpty(answer))
        if (!isEmpty(answer)) onIntent(answer)
      },
    })
  }

  return (
    <section className="fan-section fan-now__copilot">
      <p className="Label fan-eyebrow">{copy.title}</p>
      <div className="fan-card">
        <p className="Body-S fan-muted">{copy.lead}</p>
        <form className="fan-stack fan-copilot__form" onSubmit={submit}>
          <input
            className="fan-input"
            value={text}
            maxLength={300}
            placeholder={copy.placeholder}
            aria-label={copy.label}
            onChange={(e) => setText(e.target.value)}
          />
          <Button type="submit" disabled={read.isPending || !text.trim()}>
            {read.isPending ? copy.thinking : copy.submit}
          </Button>
        </form>
        {read.isError && <p className="Body-S fan-note fan-note--error">{copy.failed}</p>}
        {nothing && !read.isPending && <p className="Body-S fan-muted">{copy.nothing}</p>}
        <div className="fan-row fan-copilot__chips">
          {copy.chips.map((chip) => {
            const setId = setOf(chip)
            if (chip.beforeArtist && !setId) return null
            return (
              <Chip key={chip.label} onClick={() => onIntent(withChip(intent, setId ? { ...chip.intent, mustAttendSetId: setId } : chip.intent))}>
                {chip.label}
              </Chip>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/** "Understood: 40 min · food · Nova Kairo 22:00", with × to go back to the plain plan. */
export function CopilotUnderstood({ now, onClear }: { now: NowResponse; onClear: () => void }) {
  if (!now.copilot) return null
  return (
    <div className="fan-card fan-card--accent fan-between fan-copilot__understood" aria-live="polite">
      <span className="Body-Strong">{copy.understood(now.copilot.understood)}</span>
      <button type="button" className="fan-link fan-copilot__clear" aria-label={copy.clear} onClick={onClear}>
        ×
      </button>
    </div>
  )
}
