import type { JourneyView } from '@sidequest/contracts'
import { useState, type FormEvent } from 'react'
import { genreName, journey, sentence } from '@/copy/journey'
import { Button, Icon, Points } from '@/ds'
import { lookups, useFestival } from '@/fan/data'
import { stepError, useKeepMate, useMeetMate, useWantMate } from './data'
import './journey.css'

const copy = journey.people

/** Meeting somebody new: both opt in, find each other, trade codes, and may keep each other. */
export function MateCard({ road }: { road: JourneyView }) {
  const want = useWantMate()
  const meet = useMeetMate()
  const keep = useKeepMate()
  const [code, setCode] = useState('')
  const look = lookups(useFestival().data)
  const { mate } = road
  const name = mate.nickname ?? ''
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (code.length === 3) meet.mutate({ code }, { onSuccess: () => setCode('') })
  }

  if (mate.status === 'met') {
    return (
      <section className="fan-card road__mate road__mate--met">
        <h2 className="Display-L">{copy.met(name)}</h2>
        <p className="Body-M">{copy.metLead}</p>
        {mate.bothKeep ? (
          <p className="Body-Strong fan-note fan-note--good">{copy.kept(name)}</p>
        ) : mate.iKeep ? (
          <p className="Body-M fan-note">{copy.waiting(name)}</p>
        ) : (
          <>
            <Button icon="link" block disabled={keep.isPending} onClick={() => keep.mutate()}>
              {copy.keep(name)}
            </Button>
            <p className="Body-S fan-muted">{copy.keepNote}</p>
          </>
        )}
      </section>
    )
  }

  if (mate.status === 'paired') {
    return (
      <section className="fan-card road__mate">
        <p className="Label fan-eyebrow">{copy.mate}</p>
        <h2 className="Title-M">{copy.found(name)}</h2>
        {mate.shared.length > 0 && <p className="Body-M">{copy.both(sentence(mate.shared.map(genreName)))}</p>}
        <p className="Body-Strong road__place">
          <Icon name="map" size={20} /> {copy.meetAt(look.zoneName(mate.zoneId) ?? '')}
        </p>
        <blockquote className="road__ask">
          <span className="Label">{copy.ask}</span>
          <span className="Title-S">{mate.icebreaker}</span>
        </blockquote>
        <div className="road__codes">
          <div>
            <span className="Body-S fan-muted">{copy.myCode}</span>
            <span className="road__digits">{mate.myCode}</span>
          </div>
          <form onSubmit={submit}>
            <label className="Body-S fan-muted" htmlFor="mate-code">
              {copy.theirCode}
            </label>
            <input
              id="mate-code"
              className="fan-input road__digits"
              value={code}
              maxLength={3}
              inputMode="numeric"
              autoComplete="off"
              placeholder="···"
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            />
            <Button type="submit" icon="check" block disabled={code.length !== 3 || meet.isPending}>
              {copy.confirm}
            </Button>
          </form>
        </div>
        {meet.error && <p className="Body-S fan-note fan-note--error">{stepError(meet.error)}</p>}
        {mate.demoCode && <p className="Caption fan-muted">{copy.demoCode(name, mate.demoCode)}</p>}
      </section>
    )
  }

  if (road.phase === 'after') return null
  return (
    <section className="fan-card road__mate">
      <div className="fan-between">
        <h2 className="Title-M">{copy.mate}</h2>
        <Points value={100} />
      </div>
      {road.phase === 'before' ? (
        <p className="Body-M fan-muted">{copy.mateBefore}</p>
      ) : mate.status === 'looking' ? (
        <div className="road__looking" role="status">
          <span className="road__radar" aria-hidden="true" />
          <p className="Body-Strong">{copy.looking}</p>
          <p className="Body-S fan-muted">{copy.lookingNote}</p>
        </div>
      ) : (
        <>
          <p className="Body-M fan-muted">{copy.mateLead}</p>
          <Button icon="users" block disabled={want.isPending} onClick={() => want.mutate()}>
            {copy.mateStart}
          </Button>
        </>
      )}
    </section>
  )
}
