import type { CheckinResult, QuestAction, QuestView } from '@sidequest/contracts'
import { Link } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { ApiError } from '@/api/client'
import { errorText, fan as copy } from '@/copy/fan'
import { phone } from '@/copy/phone'
import { Button, Chip } from '@/ds'
import { useCancelQuest, useCheckinCode, useCompleteQuest, useStartQuest } from './data'
import { opensOnly, PhonePanel } from './PhoneQuest'
import { PhotoQuest } from './PhotoQuest'
import { UgcMission } from './Ugc'

const errorOf = (error: unknown) => errorText(error instanceof ApiError ? error.code : undefined)

/** What a check-in or a "Done" earned: points, the chain step and an unlocked reward. */
export function Earned({ result }: { result: CheckinResult }) {
  return (
    <div className="fan-note fan-note--good Body-S" role="status">
      <p className="Body-Strong">{copy.quests.earned(result.pointsAwarded, result.totalPoints)}</p>
      {result.multiplier > 1 && <p>{copy.quests.doublePoints}</p>}
      {result.chainProgress && <p>{copy.quests.chainStep('Chain', result.chainProgress.done, result.chainProgress.total)}</p>}
      {result.rewardUnlocked && <p>{copy.quests.unlocked(result.rewardUnlocked.name)}</p>}
    </div>
  )
}

/**
 * The action a quest offers now: done, a held place, Start quest, "I did it", or a UGC moment to send.
 * In a list (`compact`), a quest that needs room (a photo, a map, a pass) only links to its page.
 */
export function QuestActions({ quest, compact = false }: { quest: QuestView; compact?: boolean }) {
  const needsRoom = quest.verification === 'photo_ai' || quest.action !== undefined
  if (compact && needsRoom && quest.status !== 'completed') {
    return (
      <Link to="/quests/$questId" params={{ questId: quest.id }} className="fan-link">
        {phone.open}
      </Link>
    )
  }
  if (quest.verification === 'photo_ai' && !compact) return <PhotoQuest quest={quest} />
  if (quest.action && !compact) return <PhoneQuest quest={quest} action={quest.action} />
  if (quest.verification === 'ugc_review') return <UgcMission quest={quest} />
  if (quest.verification === 'app' && quest.status !== 'completed') return <RoadStep questId={quest.id} />
  return <QuestButtons quest={quest} />
}

/** What the quest opens on the phone, then its proof: the panel itself, the QR, or "I did it". */
function PhoneQuest({ quest, action }: { quest: QuestView; action: QuestAction }) {
  const complete = useCompleteQuest()
  return (
    <>
      <PhonePanel action={action} quest={quest} busy={complete.isPending} finish={() => complete.mutate(quest.id)} />
      {opensOnly(action) ? (
        <QuestButtons quest={quest} />
      ) : (
        <>
          {complete.data && <Earned result={complete.data} />}
          {complete.error && <p className="Body-S fan-note fan-note--error">{errorOf(complete.error)}</p>}
          {quest.status === 'completed' && !complete.data && <Chip kind="selected">{copy.quests.done}</Chip>}
        </>
      )}
    </>
  )
}

/** The road's steps complete by themselves, on the screen where they happen. */
const STEP_SCREEN: Record<string, '/blind' | '/people' | '/now'> = { 'q-blind': '/blind', 'q-crew': '/people', 'q-mate': '/people', 'q-after-mood': '/now', 'q-after-next': '/now', 'q-after-idea': '/now' }

function RoadStep({ questId }: { questId: string }) {
  const to = STEP_SCREEN[questId]
  if (!to) return <p className="Body-S fan-muted">{copy.quests.moment}</p>
  return (
    <Link to={to} className="fan-link">
      {copy.quests.open[to]}
    </Link>
  )
}

function QuestButtons({ quest }: { quest: QuestView }) {
  const complete = useCompleteQuest()
  const start = useStartQuest()
  const cancel = useCancelQuest()
  const error = complete.error ?? start.error ?? cancel.error

  if (quest.status === 'completed' && !complete.data) return <Chip kind="selected">{copy.quests.done}</Chip>

  return (
    <div className="fan-stack" style={{ gap: 'var(--space-8)' }}>
      {complete.data && <Earned result={complete.data} />}
      {error && <p className="Body-S fan-note fan-note--error">{errorOf(error)}</p>}
      {quest.status !== 'completed' && quest.verification === 'self' && (
        <Button icon="check" disabled={complete.isPending || quest.unavailableReason !== null} onClick={() => complete.mutate(quest.id)}>
          {copy.quests.markDone}
        </Button>
      )}
      {quest.status === 'started' && (
        <Button kind="secondary" icon="x" disabled={cancel.isPending} onClick={() => cancel.mutate(quest.id)}>
          {copy.now.hold.giveUp}
        </Button>
      )}
      {quest.status === 'available' && quest.location.kind === 'zone' && quest.unavailableReason === null && (
        <Button disabled={start.isPending} onClick={() => start.mutate(quest.id)}>
          {copy.quests.start}
        </Button>
      )}
      {quest.status !== 'completed' && quest.unavailableReason && (
        <Chip kind="default" icon="pause">
          {copy.quests.unavailable[quest.unavailableReason] ?? quest.unavailableReason}
        </Chip>
      )}
    </div>
  )
}

/** "Camera not working?": the 6-character code under the QR (D14). */
export function CodeEntry() {
  const checkin = useCheckinCode()
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState('')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (code.length === 6) checkin.mutate(code.toUpperCase(), { onSuccess: () => setCode('') })
  }

  if (!open) {
    return (
      <button type="button" className="fan-link" onClick={() => setOpen(true)}>
        {copy.quests.cameraFails}
      </button>
    )
  }
  return (
    <form className="fan-card" onSubmit={submit}>
      <h2 className="Title-S">{copy.quests.cameraFails}</h2>
      <p className="Body-S fan-muted">{copy.quests.codeHint}</p>
      <input
        className="fan-input fan-input--code"
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/[^a-z0-9]/gi, '').slice(0, 6))}
        inputMode="text"
        autoCapitalize="characters"
        aria-label={copy.quests.codeHint}
        placeholder="K7Q4ZP"
      />
      {checkin.error && <p className="Body-S fan-note fan-note--error">{errorOf(checkin.error)}</p>}
      {checkin.data && <Earned result={checkin.data} />}
      <Button type="submit" block disabled={code.length !== 6 || checkin.isPending}>
        {copy.quests.codeSubmit}
      </Button>
    </form>
  )
}
