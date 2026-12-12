import type { JourneyPhase } from '@sidequest/contracts'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { apiMode } from '@/api/client'
import { journey } from '@/copy/journey'
import { Button, Logo } from '@/ds'
import { ACTS } from '@/journey/acts'
import { usePublicMoment } from '@/journey/data'
import { bootStage, moveToAct, PHONES, restartStage, stageBooting, stageReady } from '@/journey/stage'
import '@/journey/stage.css'

export const Route = createFileRoute('/demo')({ component: DemoStage })

const copy = journey.demo
const PANES = { control: '/control', screen: '/screen', store: '/station/st-volta-store', ostraQr: '/station/st-padure', station: '/station/st-pulse', artist: '/artist/ostra' } as const
type Pane = keyof typeof PANES
/** The staff screens worth opening in each act. */
const PANES_IN: Record<JourneyPhase, Pane[]> = {
  before: ['control', 'store', 'screen'],
  live: ['control', 'ostraQr', 'station', 'screen', 'artist'],
  after: ['control', 'screen', 'artist'],
}

/** Two fans and the festival on one screen, act by act: what the presenter drives. */
function DemoStage() {
  const [ready, setReady] = useState(() => !stageBooting() && stageReady())
  useEffect(() => {
    if (stageBooting()) void bootStage().then(() => setReady(true))
  }, [])

  if (apiMode !== 'mock') return <p className="Body-M sq-paper stage__empty">{copy.httpMode}</p>
  if (ready) return <Stage />
  return (
    <main className="sq-night stage__start">
      <Logo />
      <h1 className="Display-XL">{copy.title}</h1>
      <p className="Body-M">{copy.lead}</p>
      {stageBooting() ? (
        <p className="Title-S">{copy.preparing}</p>
      ) : (
        <>
          <Button onClick={restartStage}>{copy.start}</Button>
          <p className="Body-S fan-muted">{copy.startNote}</p>
        </>
      )}
    </main>
  )
}

function Stage() {
  const act = usePublicMoment().data?.phase
  const [pane, setPane] = useState<Pane>('control')
  const [armed, setArmed] = useState(false)
  const go = (next: JourneyPhase) => {
    setPane('control')
    void moveToAct(next)
  }

  return (
    <div className="sq-night stage">
      <header className="stage__bar">
        <Logo />
        <div className="stage__acts" role="tablist">
          {ACTS.map((a) => (
            <button key={a} type="button" role="tab" aria-selected={a === act} className="stage__act" onClick={() => go(a)}>
              <span className="Title-S">{copy.acts[a].name}</span>
              <span className="Caption">{copy.acts[a].when}</span>
            </button>
          ))}
        </div>
        <button type="button" className="stage__again" onClick={() => (armed ? restartStage() : setArmed(true))} onBlur={() => setArmed(false)}>
          {armed ? copy.againConfirm : copy.again}
        </button>
      </header>
      {act && (
        <div className="stage__body">
          {PHONES.map((p) => (
            <figure key={p.frame} className="stage__phone">
              <figcaption className="Title-S">{p.nickname}</figcaption>
              {/* Each act opens the phones on their home. */}
              <Scaled key={act} name={p.frame} src="/now" title={p.nickname} width={375} maxHeight={812} />
            </figure>
          ))}
          <section className="stage__staff">
            <div className="stage__tabs" role="tablist">
              {PANES_IN[act].map((p) => (
                <button key={p} type="button" role="tab" aria-selected={p === pane} className="stage__tab" onClick={() => setPane(p)}>
                  {copy.panes[p]}
                </button>
              ))}
            </div>
            <Scaled key={`${act}-${pane}`} name="sq-staff" src={PANES[pane]} title={copy.panes[pane]} width={1180} />
            <ol className="stage__steps">
              {copy.steps[act].map((step) => (
                <li key={step} className="Body-S">
                  {step}
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}
    </div>
  )
}

/** A screen of the app at its real width, scaled to the room it gets here and as tall as that room, up to `maxHeight`. */
function Scaled({ name, src, title, width, maxHeight = Infinity }: { name: string; src: string; title: string; width: number; maxHeight?: number }) {
  const box = useRef<HTMLDivElement>(null)
  const [{ scale, height }, setFit] = useState({ scale: 0, height: 0 })
  useEffect(() => {
    const el = box.current
    if (!el) return undefined
    const fit = () => {
      const byWidth = el.clientWidth / width
      // A short window shrinks a phone instead of cutting its tab bar off; a staff screen just gets shorter.
      const fitted = maxHeight === Infinity ? byWidth : Math.min(byWidth, el.clientHeight / 640)
      setFit({ scale: fitted, height: Math.min(maxHeight, el.clientHeight / fitted) })
    }
    const observer = new ResizeObserver(fit)
    observer.observe(el)
    return () => observer.disconnect()
  }, [width, maxHeight])
  return (
    <div className="stage__frame" ref={box}>
      <iframe name={name} src={src} title={title} allow="autoplay" style={{ width, height, transform: `scale(${scale})`, marginRight: width * (scale - 1), marginBottom: height * (scale - 1) }} />
    </div>
  )
}
