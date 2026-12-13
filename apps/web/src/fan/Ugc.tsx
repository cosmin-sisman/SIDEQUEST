// UGC missions (F18): the fan films or picks a moment, chooses who may use it, and sends it for review.
import type { QuestView, UgcKind, UgcSubmission } from '@sidequest/contracts'
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { ApiError } from '@/api/client'
import { errorText } from '@/copy/fan'
import { ugc as copy } from '@/copy/ugc'
import { Button, Chip } from '@/ds'
import { readDuration, uploadMedia, useMediaSrc } from '@/media'
import { lookups, useFestival, useMyUgc, useSubmitUgc, useWithdrawUgc } from './data'

const errorOf = (error: unknown) => {
  const code = error instanceof ApiError ? error.code : undefined
  return (code && copy.errors[code]) || errorText(code)
}

/** A stored photo or clip. Clips play muted and looped: the original sound is never kept (§9.4). */
export function MediaView({ mediaId, kind, className }: { mediaId: string; kind: UgcKind; className?: string }) {
  const src = useMediaSrc(mediaId)
  if (!src) return <div className={`fan-media fan-media--empty ${className ?? ''}`} aria-hidden />
  return kind === 'clip' ? (
    <video className={`fan-media ${className ?? ''}`} src={src} muted loop autoPlay playsInline />
  ) : (
    <img className={`fan-media ${className ?? ''}`} src={src} alt="" />
  )
}

/** The quest's moment: the upload form, or the moment already sent and its review. */
export function UgcMission({ quest }: { quest: QuestView }) {
  const mine = useMyUgc()
  const [again, setAgain] = useState(false)
  const latest = mine.data?.find((s) => s.questId === quest.id)
  const open = latest && (latest.status === 'pending' || latest.status === 'approved')

  if (mine.isPending) return null
  if (latest && (open || !again)) {
    // Another try only after a rejection, or a withdrawal before any points: a quest pays once.
    const canRetry = !open && quest.status !== 'completed'
    return <SentMoment submission={latest} onAgain={canRetry ? () => setAgain(true) : undefined} />
  }
  return <UploadForm quest={quest} />
}

function SentMoment({ submission, onAgain }: { submission: UgcSubmission; onAgain?: () => void }) {
  const withdraw = useWithdrawUgc()
  const { status } = submission
  return (
    <div className="fan-card fan-ugc">
      <div className="fan-ugc__head">
        <h2 className="Title-S">{copy.fan.title}</h2>
        <Chip kind={status === 'approved' ? 'selected' : 'default'}>{copy.fan.status[status]}</Chip>
      </div>
      <MediaView mediaId={submission.mediaId} kind={submission.kind} />
      {status === 'approved' && submission.pointsAwarded !== null && (
        <p className="Body-Strong fan-note fan-note--good" role="status">
          {copy.fan.points(submission.pointsAwarded)}
        </p>
      )}
      {status === 'pending' && <p className="Body-S fan-muted">{copy.fan.sent}</p>}
      {status === 'rejected' && submission.reason && <p className="Body-S fan-note fan-note--error">{copy.fan.rejectedBecause(submission.reason)}</p>}
      {status !== 'withdrawn' && (
        <p className="Caption fan-muted">{copy.fan.sharedWith(submission.consent)}</p>
      )}
      {withdraw.error && <p className="Body-S fan-note fan-note--error">{errorOf(withdraw.error)}</p>}
      {(status === 'pending' || status === 'approved') && (submission.consent.artist || submission.consent.festival || submission.consent.brand) && (
        <Button kind="secondary" disabled={withdraw.isPending} onClick={() => withdraw.mutate(submission.submissionId)}>
          {copy.fan.withdraw}
        </Button>
      )}
      {onAgain && (
        <Button kind="secondary" onClick={onAgain}>
          {copy.fan.tryAgain}
        </Button>
      )}
    </div>
  )
}

type Picked = { file: File; preview: string; durationSec: number | null }

function UploadForm({ quest }: { quest: QuestView }) {
  const spec = quest.ugc ?? { kind: 'photo' as const, minSec: null, maxSec: null }
  const look = lookups(useFestival().data)
  const submit = useSubmitUgc()
  const [picked, setPicked] = useState<Picked | null>(null)
  const [artist, setArtist] = useState(false)
  const [festival, setFestival] = useState(false)
  const [brand, setBrand] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState<unknown>(null)

  useEffect(() => () => {
    if (picked) URL.revokeObjectURL(picked.preview)
  }, [picked])

  const pick = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setUploadError(null)
    submit.reset()
    const durationSec = spec.kind === 'clip' ? await readDuration(file) : null
    setPicked({ file, preview: URL.createObjectURL(file), durationSec })
  }

  const unreadable = spec.kind === 'clip' && picked !== null && picked.durationSec === null
  const tooLong =
    spec.kind === 'clip' &&
    picked !== null &&
    picked.durationSec !== null &&
    ((spec.minSec !== null && picked.durationSec < spec.minSec) || (spec.maxSec !== null && picked.durationSec > spec.maxSec))

  const send = async (event: FormEvent) => {
    event.preventDefault()
    if (!picked || tooLong || unreadable) return
    setUploading(true)
    setUploadError(null)
    try {
      const mediaId = await uploadMedia(picked.file)
      submit.mutate({ questId: quest.id, mediaId, kind: spec.kind, durationSec: picked.durationSec, consent: { artist, festival, brand } })
    } catch (error) {
      setUploadError(error)
    } finally {
      setUploading(false)
    }
  }

  const station = look.stationName(quest.stationId)
  const error = uploadError ?? submit.error
  const busy = uploading || submit.isPending
  const accept = spec.kind === 'clip' ? 'video/*' : 'image/*'

  return (
    <form className="fan-card fan-ugc" onSubmit={send}>
      <h2 className="Title-S">{copy.fan.title}</h2>
      {station && <p className="Body-S fan-muted">{copy.fan.anchorRule(station)}</p>}
      {spec.kind === 'clip' && <p className="Body-S fan-muted">{copy.fan.clipRule(spec.minSec, spec.maxSec)}</p>}

      {picked &&
        (spec.kind === 'clip' ? (
          <video className="fan-media" src={picked.preview} muted loop autoPlay playsInline />
        ) : (
          <img className="fan-media" src={picked.preview} alt="" />
        ))}
      {tooLong && <p className="Body-S fan-note fan-note--error">{copy.fan.tooLong(spec.minSec, spec.maxSec)}</p>}
      {unreadable && <p className="Body-S fan-note fan-note--error">{copy.fan.unreadable}</p>}

      <label className="fan-ugc__pick">
        <input type="file" accept={accept} onChange={pick} className="fan-ugc__file" />
        <span className="Body-Strong">{picked ? copy.fan.change : spec.kind === 'clip' ? copy.fan.pickClip : copy.fan.pickPhoto}</span>
      </label>

      <fieldset className="fan-ugc__share">
        <legend className="Body-Strong">{copy.fan.shareTitle}</legend>
        <p className="Body-S">{copy.fan.shareLine}</p>
        {quest.artistId && (
          <label className="fan-ugc__consent Body-S">
            <input type="checkbox" checked={artist} onChange={(e) => setArtist(e.target.checked)} />
            {copy.fan.consentArtist}
          </label>
        )}
        <label className="fan-ugc__consent Body-S">
          <input type="checkbox" checked={festival} onChange={(e) => setFestival(e.target.checked)} />
          {copy.fan.consentFestival}
        </label>
        {quest.brandId && (
          <label className="fan-ugc__consent Body-S">
            <input type="checkbox" checked={brand} onChange={(e) => setBrand(e.target.checked)} />
            {copy.fan.consentBrand(look.brandName(quest.brandId) ?? quest.brandId)}
          </label>
        )}
        <p className="Caption fan-muted">{copy.fan.shareWhy}</p>
      </fieldset>

      {error ? <p className="Body-S fan-note fan-note--error">{errorOf(error)}</p> : null}
      <Button type="submit" block icon="check" disabled={!picked || tooLong || unreadable || busy || quest.unavailableReason !== null}>
        {busy ? copy.fan.sending : copy.fan.send}
      </Button>
    </form>
  )
}
