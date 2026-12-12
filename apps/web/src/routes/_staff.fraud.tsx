import type { FraudFlagView } from '@sidequest/contracts'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Button, Chip } from '@/ds'
import { fraud as copy } from '@/copy/fraud'
import { useDecideFraud, useFestival, useFraudFlags } from '@/console/api'
import { Panel, Pending, StaffFrame, WriteError } from '@/console/StaffFrame'
import { formatTime } from '@/console/time'

export const Route = createFileRoute('/_staff/fraud')({
  component: FraudScreen,
})

/** Flagged check-ins (B16): points stay until a person cancels them (with a reason) or ignores the flag. */
function FraudScreen() {
  const festival = useFestival()
  const flags = useFraudFlags()
  const timeZone = festival.data?.timezone
  return (
    <StaffFrame title={copy.title}>
      <p className="Body-M console__muted">{copy.lead}</p>
      {flags.data && timeZone ? (
        <div className="console__stack">
          <Panel eyebrow={copy.open}>
            <FlagList flags={flags.data.filter((f) => !f.decision)} timeZone={timeZone} empty={copy.none} />
          </Panel>
          <Panel eyebrow={copy.decided}>
            <FlagList flags={flags.data.filter((f) => f.decision)} timeZone={timeZone} empty={copy.noneDecided} />
          </Panel>
        </div>
      ) : (
        <Pending error={festival.error ?? flags.error} />
      )}
    </StaffFrame>
  )
}

function FlagList({ flags, timeZone, empty }: { flags: FraudFlagView[]; timeZone: string; empty: string }) {
  if (flags.length === 0) return <p className="Body-M console__muted">{empty}</p>
  return (
    <ul className="console__list">
      {flags.map((flag) => (
        <FlagRow key={flag.flagId} flag={flag} timeZone={timeZone} />
      ))}
    </ul>
  )
}

function FlagRow({ flag, timeZone }: { flag: FraudFlagView; timeZone: string }) {
  const decide = useDecideFraud()
  const [reason, setReason] = useState('')
  const stop = (s: FraudFlagView['from']) => `${s.name} ${formatTime(s.festivalTime, timeZone)}`
  const canCancel = reason.trim().length >= 3 && !decide.isPending

  return (
    <li className="console__quest">
      <div className="console__zonehead">
        <span className="Title-M">{flag.nickname ?? copy.unknownFan}</span>
        <Chip kind="paper">{copy.kind}</Chip>
      </div>
      <p className="Body-M">{copy.route(stop(flag.from), stop(flag.to))}</p>
      <p className="Body-S console__muted">
        {copy.apart(flag.minutesApart, flag.walkMinutes)} · {copy.points(flag.points)}
      </p>
      {flag.decision ? (
        <p className="Body-S">{flag.decision.action === 'cancel' ? copy.cancelled(flag.points, flag.decision.reason) : copy.ignored}</p>
      ) : (
        <div className="console__row">
          <label className="console__field">
            <span className="Label console__muted">{copy.reason}</span>
            <input
              className="console__input"
              value={reason}
              maxLength={200}
              placeholder={copy.reasonHint}
              onChange={(e) => setReason(e.target.value)}
            />
          </label>
          <Button kind="primary" icon={false} disabled={!canCancel} onClick={() => decide.mutate({ flagId: flag.flagId, action: 'cancel', reason })}>
            {copy.cancel}
          </Button>
          <Button kind="ink" icon={false} disabled={decide.isPending} onClick={() => decide.mutate({ flagId: flag.flagId, action: 'ignore' })}>
            {copy.ignore}
          </Button>
        </div>
      )}
      <WriteError error={decide.error} />
    </li>
  )
}
