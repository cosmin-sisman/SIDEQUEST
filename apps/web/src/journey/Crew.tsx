import type { JourneyView } from '@sidequest/contracts'
import { Link } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { journey } from '@/copy/journey'
import { Avatar, Button, Points } from '@/ds'
import { stepError, useCreateCrew, useJoinCrew } from './data'
import './journey.css'

const copy = journey.people
const COLORS = ['violet', 'coral', 'sky', 'sun'] as const

/** The people the fan comes with. `compact` (home) links to People instead of showing the forms. */
export function CrewCard({ road, compact = false }: { road: JourneyView; compact?: boolean }) {
  const { crew } = road
  if (!crew) {
    return (
      <section className="fan-card">
        <div className="fan-between">
          <h2 className="Title-S">{copy.crew}</h2>
          <Points value={50} />
        </div>
        <p className="Body-M fan-muted">{copy.crewLead}</p>
        {compact ? (
          <Link to="/people" className="fan-link">
            {copy.create}
          </Link>
        ) : (
          <CrewForms />
        )}
      </section>
    )
  }
  return (
    <section className="fan-card">
      <p className="Label fan-eyebrow">{copy.crew}</p>
      <div>
        <h2 className="Title-M">{crew.name}</h2>
        <p className="Body-S fan-points">{copy.together(crew.points)}</p>
      </div>
      <ul className="road__members">
        {crew.members.map((m, i) => (
          <li key={i}>
            <Avatar initials={m.nickname.slice(0, 2)} color={COLORS[i % COLORS.length]} label={m.nickname} />
            <span className="Body-S">{m.me ? copy.you : m.nickname}</span>
          </li>
        ))}
      </ul>
      {road.phase !== 'after' && (
        <div className="road__code">
          <span className="Body-S fan-muted">{copy.share}</span>
          <span className="Mono-XL">{crew.code}</span>
        </div>
      )}
      <p className="Body-S fan-muted">{crew.members.length === 1 ? copy.alone : copy.shareHint}</p>
    </section>
  )
}

function CrewForms() {
  const create = useCreateCrew()
  const join = useJoinCrew()
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const error = stepError(create.error ?? join.error)
  const onCreate = (event: FormEvent) => {
    event.preventDefault()
    create.mutate({ name: name.trim() || copy.crewPlaceholder })
  }
  const onJoin = (event: FormEvent) => {
    event.preventDefault()
    if (code.length === 4) join.mutate({ code })
  }
  return (
    <>
      <form className="fan-stack road__form" onSubmit={onCreate}>
        <input className="fan-input" value={name} maxLength={24} placeholder={copy.crewPlaceholder} aria-label={copy.crewName} onChange={(e) => setName(e.target.value)} />
        <Button type="submit" icon="users" block disabled={create.isPending}>
          {copy.create}
        </Button>
      </form>
      <p className="Body-S fan-muted road__or">{copy.or}</p>
      <form className="road__inline" onSubmit={onJoin}>
        <input
          className="fan-input fan-input--code"
          value={code}
          maxLength={4}
          placeholder="ABCD"
          aria-label={copy.codeLabel}
          onChange={(e) => setCode(e.target.value.replace(/[^a-z]/gi, '').toUpperCase())}
        />
        <Button type="submit" kind="secondary" icon={false} disabled={code.length !== 4 || join.isPending}>
          {copy.join}
        </Button>
      </form>
      {error && <p className="Body-S fan-note fan-note--error">{error}</p>}
    </>
  )
}
