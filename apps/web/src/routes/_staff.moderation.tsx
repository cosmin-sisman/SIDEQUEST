import type { UgcSubmission } from '@sidequest/contracts'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { useFestival, useModerateUgc, useUgcQueue } from '@/console/api'
import { Panel, Pending, StaffFrame, WriteError } from '@/console/StaffFrame'
import { formatTime } from '@/console/time'
import { phone } from '@/copy/phone'
import { ugc as ugcCopy } from '@/copy/ugc'
import { Button, Chip } from '@/ds'
import { MediaView } from '@/fan/Ugc'

const copy = ugcCopy.moderation

export const Route = createFileRoute('/_staff/moderation')({
  component: ModerationScreen,
})

/** UGC moments (F18, F19): approve gives the points; a rejection carries a reason the fan sees. */
function ModerationScreen() {
  const festival = useFestival()
  const queue = useUgcQueue()
  const timeZone = festival.data?.timezone
  const pending = queue.data?.filter((s) => s.status === 'pending') ?? []
  const decided = queue.data?.filter((s) => s.status !== 'pending') ?? []
  return (
    <StaffFrame title={copy.title}>
      <p className="Body-M console__muted">{copy.lead}</p>
      {queue.data && timeZone ? (
        <div className="console__stack">
          <Panel eyebrow={copy.pending(pending.length)}>
            <MomentList moments={pending} timeZone={timeZone} empty={copy.empty} />
          </Panel>
          {decided.length > 0 && (
            <Panel eyebrow={copy.done}>
              <MomentList moments={decided} timeZone={timeZone} empty="" />
            </Panel>
          )}
        </div>
      ) : (
        <Pending error={festival.error ?? queue.error} />
      )}
    </StaffFrame>
  )
}

function MomentList({ moments, timeZone, empty }: { moments: UgcSubmission[]; timeZone: string; empty: string }) {
  if (moments.length === 0) return <p className="Body-M console__muted">{empty}</p>
  return (
    <ul className="console__list">
      {moments.map((m) => (
        <MomentRow key={m.submissionId} moment={m} timeZone={timeZone} />
      ))}
    </ul>
  )
}

function MomentRow({ moment: m, timeZone }: { moment: UgcSubmission; timeZone: string }) {
  const moderate = useModerateUgc()
  const [reason, setReason] = useState('')
  const canReject = reason.trim().length >= 3 && !moderate.isPending
  const anchorTime = m.anchor.checkinTime ? formatTime(m.anchor.checkinTime, timeZone) : null

  return (
    <li className="console__quest console__moment">
      <div className="console__zonehead">
        <span className="Title-M">{copy.by(m.nickname)}</span>
        <Chip kind="paper">{m.questTitle}</Chip>
      </div>
      <MediaView mediaId={m.mediaId} kind={m.kind} className="console__media" />
      <p className="Body-S">{copy.anchor(m.anchor.stationName, anchorTime)}</p>
      {m.seen !== undefined && (
        <p className="Body-Strong">{m.seen ? phone.moderation.saw(m.seen.label, Math.round(m.seen.score * 100)) : phone.moderation.sawNothing}</p>
      )}
      <p className="Body-S console__muted">
        {copy.sent(formatTime(m.submittedTime, timeZone))} · {copy.consent(m.consent.artist, m.consent.festival)}
      </p>
      {m.status === 'pending' ? (
        <div className="console__row">
          <Button kind="primary" icon={false} disabled={moderate.isPending} onClick={() => moderate.mutate({ submissionId: m.submissionId, decision: 'approved' })}>
            {copy.approve}
          </Button>
          <label className="console__field">
            <span className="Label console__muted">{copy.reason}</span>
            <input
              className="console__input"
              value={reason}
              maxLength={200}
              placeholder={copy.reasonPlaceholder}
              onChange={(e) => setReason(e.target.value)}
            />
          </label>
          <Button
            kind="ink"
            icon={false}
            disabled={!canReject}
            onClick={() => moderate.mutate({ submissionId: m.submissionId, decision: 'rejected', reason: reason.trim() })}
          >
            {copy.reject}
          </Button>
        </div>
      ) : (
        <p className="Body-S">
          {ugcCopy.fan.status[m.status]}
          {m.decidedBy === 'ai' ? ` · ${phone.moderation.byAi}` : ''}
          {m.reason ? ` · ${m.reason}` : ''}
          {m.pointsAwarded !== null ? ` · ${ugcCopy.fan.points(m.pointsAwarded)}` : ''}
        </p>
      )}
      <WriteError error={moderate.error} />
    </li>
  )
}
