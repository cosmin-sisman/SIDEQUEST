import type { FanRecap } from '@sidequest/contracts'
import { fanRecapCopy as copy } from '@/copy/fan-recap'
import { Chip } from '@/ds'
import { MediaView } from '@/fan/Ugc'
import { StoryPlayer, type StoryCard } from './StoryPlayer'
import './fan-recap.css'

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
          <MediaView mediaId={m.mediaId} kind={m.kind} className="fanrecap-media" />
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
