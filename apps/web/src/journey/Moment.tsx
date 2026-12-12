import type { MomentView } from '@sidequest/contracts'
import { useEffect, useState } from 'react'
import { journey } from '@/copy/journey'
import { Button } from '@/ds'
import { useJoinMoment, useJourney } from './data'
import { mayHaveFlash, useFlash } from './flash'
import './journey.css'

const copy = journey.moment

/** The light's colours. One every 3 s, always faded: never a flash (photosensitive fans). */
const COLORS = ['--color-accent-lime', '--color-accent-violet', '--color-accent-coral', '--color-accent-sky'] as const
const COLOR_MS = 3_000

export type MomentStage = 'calling' | 'live' | 'over'

/** How long "42 phones. One light." stays before the fan gets the app back. */
const OVER_MS = 7_000

/** Where a moment is now, from real time: every screen that reads it is on the same second. */
export function useMomentStage(moment: MomentView | null | undefined): { stage: MomentStage; secondsLeft: number; color: string } | null {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!moment) return undefined
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), 200)
    return () => clearInterval(timer)
  }, [moment?.momentId]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!moment) return null
  const start = Date.parse(moment.startsAt)
  const end = Date.parse(moment.endsAt)
  return {
    stage: now < start ? 'calling' : now < end ? 'live' : 'over',
    secondsLeft: Math.max(0, Math.ceil((start - now) / 1000)),
    color: `var(${COLORS[Math.floor(Math.max(0, now - start) / COLOR_MS) % COLORS.length]})`,
  }
}

/** Over every fan screen: the call, then the phone as a light, then how many it was. */
export function MomentOverlay() {
  const moment = useJourney().data?.moment ?? null
  const join = useJoinMoment()
  const [hidden, setHidden] = useState<string | null>(null)
  const at = useMomentStage(moment)
  const flash = useFlash(moment?.startsAt, moment?.endsAt)
  const [withFlash, setWithFlash] = useState(mayHaveFlash)
  if (!moment || !at || hidden === moment.momentId || (at.stage === 'over' && (!moment.me || Date.now() > Date.parse(moment.endsAt) + OVER_MS))) return null
  const lit = moment.me && at.stage !== 'calling'

  return (
    <div className={lit ? 'moment moment--lit' : 'moment'} style={lit ? { background: at.color } : undefined} role="dialog" aria-label={moment.title}>
      {at.stage === 'over' ? (
        <>
          <p className="moment__big">{copy.over(moment.joined)}</p>
          <p className="Title-S">{copy.overNote}</p>
          {moment.simulated > 0 && <p className="Caption">{copy.simulated(moment.simulated)}</p>}
          <Button kind="ink" onClick={() => setHidden(moment.momentId)}>
            {copy.back}
          </Button>
        </>
      ) : lit ? (
        <>
          <p className="moment__number">{moment.joined}</p>
          <p className="Title-M">{copy.live}</p>
          {flash.state === 'on' && <p className="Body-S">{copy.flash.on}</p>}
        </>
      ) : (
        <>
          <p className="Label">{copy.eyebrow}</p>
          <p className="moment__big">{moment.title}</p>
          {at.stage === 'calling' && <p className="Mono-XL">{copy.inSeconds(at.secondsLeft)}</p>}
          {moment.me ? (
            <>
              <p className="Title-S">{copy.waiting}</p>
              {flash.state !== 'off' && <p className="Body-S">{copy.flash[flash.state]}</p>}
            </>
          ) : (
            <>
              <p className="Body-M">{copy.body}</p>
              {mayHaveFlash() && (
                <label className="moment__flash Body-S">
                  <input type="checkbox" checked={withFlash} onChange={(e) => setWithFlash(e.target.checked)} />
                  {copy.flash.ask}
                </label>
              )}
              <Button
                block
                icon="zap"
                disabled={join.isPending}
                onClick={() => {
                  join.mutate()
                  if (withFlash) void flash.prepare()
                }}
              >
                {copy.join}
              </Button>
              <button type="button" className="fan-link" onClick={() => setHidden(moment.momentId)}>
                {copy.watch}
              </button>
            </>
          )}
        </>
      )}
    </div>
  )
}
