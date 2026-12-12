import type { NightRecap, UgcSubmission } from '@sidequest/contracts'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { recap as copy } from '@/copy/recap'
import { Button, Chip, Icon } from '@/ds'
import { ugc as ugcCopy } from '@/copy/ugc'
import { clock, lookups, useFestival, useMyUgc, useRecap } from '@/fan/data'
import { MediaView } from '@/fan/Ugc'
import '@/fan/fan.css'
import { StoryPlayer, type StoryCard } from '@/recap/StoryPlayer'

export const Route = createFileRoute('/_fan/recap')({
  component: RecapScreen,
})

/** F14 "Your night": a 9:16 story of the fan's own night that plays card by card; a tap moves it on. */
function RecapScreen() {
  const recap = useRecap()

  if (recap.isPending) return <p className="Body-M fan-muted">{copy.loading}</p>
  if (recap.isError) return <p className="fan-note fan-note--error Body-S">{copy.error}</p>
  return <Story recap={recap.data} />
}

function Story({ recap }: { recap: NightRecap }) {
  const timeZone = lookups(useFestival().data).timeZone
  // "Your moment" (F18): the fan's first approved photo or clip; never one they took back.
  const moment = useMyUgc().data?.filter((s) => s.status === 'approved').at(-1)
  return (
    <StoryPlayer
      cards={storyCards(recap, timeZone, moment)}
      label={copy.label}
      close={
        <Link to="/rewards" className="recap-close" aria-label={copy.close}>
          <Icon name="x" size={22} />
        </Link>
      }
    />
  )
}

/** The cards: always the opening, the artists, the quests and the closing; the discovery and the stands when there are some. */
function storyCards(r: NightRecap, timeZone: string, moment?: UgcSubmission): StoryCard[] {
  const cards: (StoryCard | null | false)[] = [
    {
      id: 'opening',
      tone: 'violet',
      body: (
        <>
          <p className="Label recap-eyebrow">{r.nickname}</p>
          <h1 className="Display-L recap-title">{r.titles.opening}</h1>
        </>
      ),
    },
    {
      id: 'artists',
      tone: 'coral',
      body: (
        <>
          <p className="Label recap-eyebrow">{copy.artistsTitle}</p>
          {r.artists.length === 0 ? (
            <p className="Title-M">{copy.noArtists}</p>
          ) : (
            <ul className="recap-list">
              {r.artists.map((a) => (
                <li key={a.artistId}>
                  <span className="Title-M">{a.name}</span>
                  <span className="Body-M recap-sub">{copy.set(a.stageName, clock(a.start, timeZone))}</span>
                </li>
              ))}
            </ul>
          )}
        </>
      ),
    },
    r.discovered && {
      id: 'discovered',
      tone: 'sky',
      body: (
        <>
          <p className="Label recap-eyebrow">{copy.discoveredTitle}</p>
          <h2 className="Display-L recap-title">{r.discovered.name}</h2>
          {r.discovered.genres.length > 0 && <p className="Title-S recap-sub">{r.discovered.genres.join(' · ')}</p>}
          <p className="Body-M recap-sub">{copy.discoveredLead}</p>
        </>
      ),
    },
    {
      id: 'quests',
      tone: 'lime',
      body: (
        <>
          <p className="Label recap-eyebrow">{r.titles.quests}</p>
          <p className="Display-L recap-title">{copy.questsLine(r.questsDone)}</p>
          <p className="Display-L recap-title">{copy.pointsLine(r.points)}</p>
          {r.rewards.length > 0 && (
            <>
              <p className="Label recap-eyebrow">{copy.rewardsTitle}</p>
              <ul className="recap-list">
                {r.rewards.map((x) => (
                  <li key={x.rewardId} className="Title-M">
                    {x.name}
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      ),
    },
    moment !== undefined && {
      id: 'moment',
      tone: 'coral',
      body: (
        <>
          <p className="Label recap-eyebrow">{ugcCopy.recap.eyebrow}</p>
          <MediaView mediaId={moment.mediaId} kind={moment.kind} className="recap-moment" />
          <p className="Title-S recap-sub">{ugcCopy.recap.caption(moment.questTitle)}</p>
        </>
      ),
    },
    r.brands.length > 0 && {
      id: 'brands',
      tone: 'sun',
      body: (
        <>
          <p className="Label recap-eyebrow">{copy.brandsTitle}</p>
          <ul className="recap-list">
            {r.brands.map((b) => (
              <li key={b.brandId}>
                <span className="Title-M">{b.name}</span>
                <span className="Body-M recap-sub">{b.stationName}</span>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    { id: 'closing', tone: 'violet', body: <Closing recap={r} /> },
  ]
  return cards.filter((c) => c !== null && c !== false)
}

function Closing({ recap: r }: { recap: NightRecap }) {
  const [note, setNote] = useState<string | null>(null)

  const share = async () => {
    const url = `${window.location.origin}/join`
    const text = copy.shareText(r.festivalName, r.questsDone, r.points)
    if (navigator.share) {
      try {
        await navigator.share({ title: copy.link, text, url })
        return
      } catch (error) {
        // The fan closed the share sheet: nothing to do. Any other failure falls back to copying.
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`)
      setNote(copy.copied)
    } catch {
      setNote(copy.copyFailed)
    }
  }

  return (
    <>
      <h2 className="Display-L recap-title">{r.titles.closing}</h2>
      <p className="Title-S recap-sub">{r.festivalName}</p>
      {r.aiAssisted && (
        <Chip kind="boost" icon="sparkle" className="recap-ai">
          {copy.aiAssisted}
        </Chip>
      )}
      <div className="recap-share">
        <Button icon="send" block onClick={() => void share()}>
          {copy.share}
        </Button>
        {note && (
          <p className="Body-S recap-sub" role="status">
            {note}
          </p>
        )}
      </div>
    </>
  )
}
