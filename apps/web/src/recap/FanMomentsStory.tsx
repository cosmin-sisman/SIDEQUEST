import type { FanRecap } from '@sidequest/contracts'
import { useState } from 'react'
import { apiMode } from '@/api/client'
import { apiBaseUrl } from '@/api/http'
import { fanRecapCopy as copy } from '@/copy/fan-recap'
import { Chip } from '@/ds'
import { StoryPlayer, type StoryCard } from './StoryPlayer'
import './fan-recap.css'

/**
 * Where a moment's file is read. TEMPORARY until #74's `useMediaSrc` (apps/web/src/media.ts) lands:
 * the API serves `/api/media/<id>`; in mock mode the file lives in the uploader's browser, so here
 * the card shows the placeholder.
 */
const mediaSrc = (mediaId: string) => (apiMode === 'http' ? `${apiBaseUrl}/api/media/${encodeURIComponent(mediaId)}` : null)

type Moment = FanRecap['moments'][number]

/** A photo or a muted clip filling the card; the placeholder when the file cannot be shown. */
function MomentMedia({ moment }: { moment: Moment }) {
  const src = mediaSrc(moment.mediaId)
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div className="fanrecap-media fanrecap-media--missing">
        <span className="Caption">{copy.mediaMissing}</span>
      </div>
    )
  }
  return moment.kind === 'clip' ? (
    <video className="fanrecap-media" src={src} muted autoPlay loop playsInline onError={() => setFailed(true)} />
  ) : (
    <img className="fanrecap-media" src={src} alt="" onError={() => setFailed(true)} />
  )
}

const TONES: StoryCard['tone'][] = ['coral', 'sky', 'lime', 'sun', 'violet']

/** A 9:16 story of fans' moments: the title card, one card per moment, a closing card. No original audio. */
export function FanMomentsStory({ recap }: { recap: FanRecap }) {
  const label = recap.aiEdited ? copy.aiEdited : copy.fromFans
  const cards: StoryCard[] = [
    {
      id: 'title',
      tone: 'violet',
      className: recap.titleCard ? 'fanrecap-titlecard' : undefined,
      body: (
        <>
          {recap.titleCard && <img className="fanrecap-media" src={recap.titleCard.url} alt="" />}
          <p className="Label recap-eyebrow fanrecap-over">{copy.shared(recap.shared)}</p>
          <h2 className="Display-L recap-title fanrecap-over">{recap.title}</h2>
          <Chip kind="boost" icon="sparkle" className="recap-ai fanrecap-over">
            {label}
          </Chip>
        </>
      ),
    },
    ...recap.moments.map((m, i) => ({
      id: m.submissionId,
      tone: TONES[i % TONES.length]!,
      className: 'fanrecap-moment',
      body: (
        <>
          <MomentMedia moment={m} />
          <p className="Title-M fanrecap-caption">{m.caption}</p>
        </>
      ),
    })),
    {
      id: 'closing',
      tone: 'violet',
      body: (
        <>
          <h2 className="Display-L recap-title">{recap.tagline}</h2>
          <p className="Body-M recap-sub">{copy.consentNote}</p>
          <Chip kind="boost" icon="sparkle" className="recap-ai">
            {label}
          </Chip>
        </>
      ),
    },
  ]
  return (
    <div className="fanrecap-frame">
      <StoryPlayer cards={cards} label={copy.label(recap.title)} />
    </div>
  )
}

/** The section body: the story, or the friendly empty state when no fan shared a moment yet. */
export function FanRecapBody({ recap }: { recap: FanRecap }) {
  if (recap.moments.length === 0) return <p className="Body-M console__muted">{copy.empty}</p>
  return (
    <>
      <FanMomentsStory recap={recap} />
      {recap.shared > recap.moments.length && (
        <p className="Body-S console__muted">{copy.picked(recap.moments.length, recap.shared)}</p>
      )}
    </>
  )
}
