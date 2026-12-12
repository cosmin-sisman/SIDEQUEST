import type { NightRecap, UgcSubmission } from '@sidequest/contracts'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState, type ReactNode } from 'react'
import { recap as copy } from '@/copy/recap'
import { Button, Chip, Icon } from '@/ds'
import { ugc as ugcCopy } from '@/copy/ugc'
import { clock, lookups, useFestival, useMyUgc, useRecap } from '@/fan/data'
import { MediaView } from '@/fan/Ugc'
import '@/fan/fan.css'
import '@/fan/recap.css'

export const Route = createFileRoute('/_fan/recap')({
  component: RecapScreen,
})

/** How long a card stays before the next one, unless the fan taps first. */
const CARD_MS = 5000

type Card = { id: string; tone: 'violet' | 'coral' | 'sky' | 'lime' | 'sun'; body: ReactNode }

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
  const cards = storyCards(recap, timeZone, moment)
  const [index, setIndex] = useState(0)
  // Auto-play stops once the fan takes over, and never starts for someone who asked for less motion.
  const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const last = cards.length - 1

  useEffect(() => {
    if (!auto || index >= last) return
    const timer = window.setTimeout(() => setIndex((i) => Math.min(i + 1, last)), CARD_MS)
    return () => window.clearTimeout(timer)
  }, [auto, index, last])

  const go = (step: 1 | -1) => {
    setAuto(false)
    setIndex((i) => Math.max(0, Math.min(last, i + step)))
  }

  const card = cards[index]!
  return (
    <section
      className={`recap-story recap-story--${card.tone}`}
      aria-label={copy.label}
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
    >
      <div className="recap-progress" aria-hidden="true">
        {cards.map((c, i) => (
          <span key={c.id} className="recap-progress__track">
            <span
              key={`${c.id}-${index}-${auto}`}
              className={`recap-progress__fill ${i < index ? 'is-done' : i === index ? (auto && i < last ? 'is-playing' : 'is-done') : ''}`}
              style={{ animationDuration: `${CARD_MS}ms` }}
            />
          </span>
        ))}
      </div>

      <Link to="/rewards" className="recap-close" aria-label={copy.close}>
        <Icon name="x" size={22} />
      </Link>

      <button type="button" className="recap-tap recap-tap--back" aria-label={copy.previous} onClick={() => go(-1)} />
      <button type="button" className="recap-tap recap-tap--next" aria-label={copy.next} onClick={() => go(1)} />

      <div className="recap-card" key={card.id} role="group" aria-roledescription="slide" aria-label={copy.card(index + 1, cards.length)}>
        {card.body}
      </div>
    </section>
  )
}

/** The cards: always the opening, the artists, the quests and the closing; the discovery and the stands when there are some. */
function storyCards(r: NightRecap, timeZone: string, moment?: UgcSubmission): Card[] {
  const cards: (Card | null | false)[] = [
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
