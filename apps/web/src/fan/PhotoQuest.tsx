// Photo quests: the fan takes a photo, the AI on the phone looks for the object, the points come on
// the spot. When it is not sure, a person decides; the photo is never refused by the AI.
import type { PhotoSeen, QuestView } from '@sidequest/contracts'
import { useEffect, useState, type ChangeEvent } from 'react'
import { detectObjects, loadDetector, type Found } from '@/ai/detect'
import { ApiError } from '@/api/client'
import { errorText } from '@/copy/fan'
import { phone } from '@/copy/phone'
import { ugc as ugcCopy } from '@/copy/ugc'
import { Button, Chip } from '@/ds'
import { uploadMedia } from '@/media'
import { useMyUgc, useSettings, useSubmitUgc } from './data'
import { MediaView } from './Ugc'
import '@/fan/phone.css'

const copy = phone.photo
const MAX_SIDE = 1280

type Look = { state: 'looking' } | { state: 'seen'; found: Found[] } | { state: 'failed' }
type Picked = { file: Blob; preview: string; look: Look }

/** The photo at a size the recogniser needs, upright, and without the place it was taken (no EXIF). */
async function shrink(file: File): Promise<{ canvas: HTMLCanvasElement; blob: Blob }> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', 0.85))
  if (!blob) throw new Error('The photo could not be read')
  return { canvas, blob }
}

export function PhotoQuest({ quest }: { quest: QuestView }) {
  const mine = useMyUgc()
  const sent = mine.data?.find((s) => s.questId === quest.id)
  if (mine.isPending) return null
  if (sent && (sent.status === 'pending' || sent.status === 'approved')) {
    return (
      <div className="fan-card">
        <div className="fan-between">
          <h2 className="Title-S">{copy.title}</h2>
          <Chip kind={sent.status === 'approved' ? 'selected' : 'default'}>{ugcCopy.fan.status[sent.status]}</Chip>
        </div>
        <MediaView mediaId={sent.mediaId} kind="photo" />
        {sent.status === 'approved' && sent.pointsAwarded !== null && (
          <p className="Body-Strong fan-note fan-note--good" role="status">
            {ugcCopy.fan.points(sent.pointsAwarded)}
          </p>
        )}
        <p className="Body-S fan-muted">{sent.status === 'pending' ? copy.sent : sent.decidedBy === 'ai' ? copy.approvedByAi : copy.approvedByPerson}</p>
      </div>
    )
  }
  return <Camera quest={quest} rejected={sent?.reason ?? null} />
}

function Camera({ quest, rejected }: { quest: QuestView; rejected: string | null }) {
  const submit = useSubmitUgc()
  const [picked, setPicked] = useState<Picked | null>(null)
  const [error, setError] = useState<unknown>(null)
  const wanted = quest.photoOf ?? []
  // The server's cut-off (a platform setting): under it a person decides.
  const sureFrom = useSettings().data?.photoSureFrom ?? 1

  useEffect(() => {
    // Ready by the time the photo is taken; a failure shows when the photo is checked.
    void loadDetector().catch(() => undefined)
  }, [])
  useEffect(() => () => {
    if (picked) URL.revokeObjectURL(picked.preview)
  }, [picked?.preview])

  const pick = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setError(null)
    submit.reset()
    try {
      const { canvas, blob } = await shrink(file)
      const preview = URL.createObjectURL(blob)
      setPicked({ file: blob, preview, look: { state: 'looking' } })
      const look: Look = await detectObjects(canvas).then(
        (found) => ({ state: 'seen', found }),
        () => ({ state: 'failed' }),
      )
      setPicked((now) => (now?.preview === preview ? { ...now, look } : now))
    } catch {
      setPicked(null)
      setError(new Error(copy.unreadable))
    }
  }

  const found = picked?.look.state === 'seen' ? picked.look.found : []
  const match = found.find((f) => wanted.includes(f.label))
  const sure = match !== undefined && match.score >= sureFrom
  const other = found.find((f) => f.score >= sureFrom && !wanted.includes(f.label) && f.label !== 'person')
  const shown = match ?? other
  const percent = (f: Found) => Math.round(f.score * 100)

  const send = async () => {
    if (!picked) return
    const seen: PhotoSeen | null = shown ? { label: shown.label, score: shown.score } : null
    setError(null)
    try {
      const mediaId = await uploadMedia(picked.file)
      await submit.mutateAsync({ questId: quest.id, mediaId, kind: 'photo', durationSec: null, consent: { artist: false, festival: false }, seen })
    } catch (failure) {
      setError(failure)
    }
  }
  const message = error instanceof ApiError ? (phone.errors[error.code] ?? errorText(error.code)) : error instanceof Error ? error.message : null

  return (
    <div className="fan-card">
      <h2 className="Title-S">{copy.title}</h2>
      <p className="Body-S fan-muted">{copy.wants([...wanted])}</p>
      {rejected && <p className="Body-S fan-note fan-note--error">{ugcCopy.fan.rejectedBecause(rejected)}</p>}
      {picked && (
        <div className="phone-photo">
          <img src={picked.preview} alt="" />
          {shown && (
            <span
              className={sure ? 'phone-box phone-box--sure' : 'phone-box'}
              style={{ left: `${shown.box.x * 100}%`, top: `${shown.box.y * 100}%`, width: `${shown.box.width * 100}%`, height: `${shown.box.height * 100}%` }}
            >
              <span className="Caption">
                {shown.label} {percent(shown)}%
              </span>
            </span>
          )}
        </div>
      )}
      {picked && (
        <p className="Title-S" role="status">
          {picked.look.state === 'looking' && copy.loading}
          {picked.look.state === 'failed' && copy.failed}
          {picked.look.state === 'seen' && (match ? copy.found(match.label, percent(match)) : other ? copy.other(other.label) : copy.nothing)}
        </p>
      )}
      {message && <p className="Body-S fan-note fan-note--error">{message}</p>}
      {picked && picked.look.state !== 'looking' && (
        <Button icon={sure ? 'check' : 'send'} kind={sure ? 'primary' : 'secondary'} disabled={submit.isPending} onClick={() => void send()}>
          {sure ? copy.get : copy.send}
        </Button>
      )}
      <label className="fan-ugc__pick">
        <input type="file" accept="image/*" onChange={(e) => void pick(e)} className="fan-ugc__file" />
        <span className="Body-Strong">{picked ? copy.again : copy.take}</span>
      </label>
      <p className="Caption fan-muted">{copy.note}</p>
    </div>
  )
}
