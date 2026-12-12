// One message in a list: who wrote it, how far it got, and the button that stops it.
import type { Broadcast, Festival } from '@sidequest/contracts'
import type { ReactNode } from 'react'
import { messagesCopy as copy } from '@/copy/notify'
import { Chip } from '@/ds'
import { audienceName } from './messages'
import { formatDayTime } from './time'

export function JournalRow({ broadcast: b, festival, children }: { broadcast: Broadcast; festival: Festival; children?: ReactNode }) {
  const left = b.status === 'sending' || b.status === 'sent' || b.status === 'stopped'
  return (
    <li className="console__quest">
      <div className="access__row">
        <span className="access__grow">
          <span className="Title-S">{b.title}</span>
          <br />
          <span className="Body-S console__muted">
            {copy.kinds[b.kind]} · {audienceName(festival, b.audience)} · {copy.by(b.who, formatDayTime(b.at, festival.timezone))}
          </span>
        </span>
        <Chip kind={b.status === 'sent' ? 'selected' : b.status === 'sending' || b.status === 'waiting' ? 'boost' : 'paper'} icon={false}>
          {copy.status[b.status]}
        </Chip>
      </div>
      {b.body && <p className="Body-M">{b.body}</p>}
      {b.reason && <p className="Body-S">{copy.partner.because(b.reason)}</p>}
      {left && (
        <>
          <div className="console__bar" role="meter" aria-label={b.title} aria-valuemin={0} aria-valuemax={b.people} aria-valuenow={b.delivered}>
            <div className="console__barfill console__barfill--ink" style={{ width: `${(b.delivered / Math.max(1, b.people)) * 100}%` }} />
          </div>
          <p className="Body-S console__muted">
            {[copy.delivered(b.delivered, b.people), copy.opened(b.opened), ...(b.push ? [copy.onPhone(b.phones)] : []), ...(b.simulated > 0 ? [copy.reachNotes.simulated(b.simulated)] : [])].join(' · ')}
          </p>
        </>
      )}
      {children}
    </li>
  )
}
