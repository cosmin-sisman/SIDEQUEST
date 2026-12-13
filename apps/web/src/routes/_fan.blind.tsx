import type { BlindResult } from '@sidequest/contracts'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { genreName, journey, sentence } from '@/copy/journey'
import { Button, Chip, Icon } from '@/ds'
import { lookups, useFestival, useMySchedule, useSetSchedule } from '@/fan/data'
import '@/fan/fan.css'
import { useJourney, useRateBlind } from '@/journey/data'
import '@/journey/journey.css'
import { playArtist, type Loop } from '@/journey/sound'

export const Route = createFileRoute('/_fan/blind')({ component: BlindScreen })

const copy = journey.blind
const BANDS = 28

/** Three songs, no names: the fan chooses with their ears, and only then sees who it was. */
function BlindScreen() {
  const navigate = useNavigate()
  const road = useJourney().data
  // The artist whose name is on screen now: stays until the fan asks for the next song.
  const [revealedId, setRevealedId] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)
  if (!road) return null
  const { results, target, nextArtistId } = road.blind
  const revealed = results.find((r) => r.artistId === revealedId)

  if (revealed) {
    const last = nextArtistId === null
    return (
      <Reveal
        result={revealed}
        cameFor={road.taste.cameFor}
        next={last ? copy.finish : copy.next}
        onNext={() => {
          setRevealedId(null)
          setShowAll(last)
        }}
      />
    )
  }
  if (nextArtistId === null || showAll) {
    const liked = results.filter((r) => r.liked)
    return (
      <div className="fan-stack road">
        <h1 className="Display-L">{copy.doneTitle}</h1>
        {liked.length === 0 && <p className="Body-M fan-muted">{copy.doneNone}</p>}
        {liked.map((r) => (
          <section key={r.artistId} className="fan-card">
            <h2 className="Title-M">{r.name}</h2>
            <p className="Body-S fan-muted">{r.genres.map(genreName).join(' · ')}</p>
            <SetLine result={r} />
          </section>
        ))}
        <Button block onClick={() => void navigate({ to: '/now' })}>
          {copy.back}
        </Button>
      </div>
    )
  }
  return <Listen key={nextArtistId} artistId={nextArtistId} number={results.length + 1} total={target} onRated={setRevealedId} />
}

function Listen({ artistId, number, total, onRated }: { artistId: string; number: number; total: number; onRated: (artistId: string) => void }) {
  const rate = useRateBlind()
  const festival = useFestival()
  const [loop, setLoop] = useState<Loop | null>(null)
  const [heard, setHeard] = useState(false)
  const orb = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!loop) return undefined
    let frame = 0
    const draw = () => {
      const levels = loop.levels(BANDS)
      const bars = orb.current?.querySelectorAll<HTMLElement>('[data-bar]')
      bars?.forEach((bar, i) => {
        bar.style.transform = `scaleY(${0.08 + (levels[i] ?? 0) * 1.1})`
      })
      orb.current?.style.setProperty('--level', String(levels.slice(0, 6).reduce((s, v) => s + v, 0) / 6))
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(frame)
      loop.stop()
    }
  }, [loop])

  const artist = festival.data?.artists.find((a) => a.id === artistId)
  const toggle = () => {
    if (loop) return setLoop(null)
    setHeard(true)
    setLoop(playArtist(artistId, artist?.genres ?? []))
  }
  const answer = (liked: boolean) => rate.mutate({ artistId, liked }, { onSuccess: () => onRated(artistId) })

  return (
    <div className="fan-stack road road__listen">
      <header className="fan-between">
        <Link to="/now" className="fan-link" aria-label={copy.back}>
          <Icon name="x" size={22} />
        </Link>
        <p className="Label fan-eyebrow">{copy.song(number, total)}</p>
      </header>
      <div className="road__orb" ref={orb}>
        <button type="button" className="road__play" onClick={toggle} aria-label={loop ? copy.stop : copy.play} disabled={!artist}>
          {loop ? <span className="road__pause" /> : <span className="road__triangle" />}
        </button>
        <div className="road__spectrum" aria-hidden="true">
          {Array.from({ length: BANDS }, (_, i) => (
            <span key={i} data-bar="" />
          ))}
        </div>
      </div>
      <h1 className="Title-M road__center">{heard ? copy.hint : copy.lead}</h1>
      <div className="road__answers">
        <Button kind="secondary" icon="x" disabled={!heard || rate.isPending} onClick={() => answer(false)}>
          {copy.no}
        </Button>
        <Button icon="sparkle" disabled={!heard || rate.isPending} onClick={() => answer(true)}>
          {copy.yes}
        </Button>
      </div>
      <p className="Caption fan-muted road__center">{copy.sound}</p>
    </div>
  )
}

function Reveal({ result, cameFor, next, onNext }: { result: BlindResult; cameFor: string[]; next: string; onNext: () => void }) {
  const words = (genres: string[]) => sentence(genres.map(genreName))
  const known = result.genres.filter((g) => cameFor.includes(g))
  const fresh = result.genres.filter((g) => !cameFor.includes(g))
  const line = !result.liked
    ? copy.skipped
    : known.length === 0
      ? copy.surprise(words(fresh))
      : fresh.length > 0
        ? copy.bridge(words(known), words(fresh))
        : copy.known
  return (
    <div className="fan-stack road road__reveal">
      <p className="Label fan-eyebrow">{copy.youHeard}</p>
      <h1 className="road__name">{result.name}</h1>
      <div className="fan-row">
        {result.genres.map((g) => (
          <Chip key={g} kind="default">
            {genreName(g)}
          </Chip>
        ))}
      </div>
      <p className="Title-S">{line}</p>
      {result.liked && <SetLine result={result} />}
      <Button block onClick={onNext}>
        {next}
      </Button>
    </div>
  )
}

/** When and where the artist plays, and the one tap that puts the set in the schedule. */
function SetLine({ result }: { result: BlindResult }) {
  const { timeZone } = lookups(useFestival().data)
  const schedule = useMySchedule()
  const save = useSetSchedule()
  if (!result.concertId || !result.start) return null
  const ids = schedule.data?.concertIds ?? []
  const when = new Intl.DateTimeFormat('en-GB', { weekday: 'long', hour: '2-digit', minute: '2-digit', timeZone }).format(Date.parse(result.start))
  return (
    <>
      <p className="Body-M">{copy.plays(when, result.stageName ?? '')}</p>
      {ids.includes(result.concertId) ? (
        <Chip kind="selected" icon="check">
          {copy.added}
        </Chip>
      ) : (
        <Button kind="secondary" icon="calendar" disabled={!schedule.data || save.isPending} onClick={() => save.mutate([...ids, result.concertId!])}>
          {copy.add}
        </Button>
      )}
    </>
  )
}
