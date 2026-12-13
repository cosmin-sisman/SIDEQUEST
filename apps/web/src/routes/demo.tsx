import type { JourneyPhase } from '@sidequest/contracts'
import { useMutation, useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { apiMode } from '@/api/client'
import { DEMO_ACCOUNT } from '@/api/mock'
import { journey } from '@/copy/journey'
import { Button, Logo } from '@/ds'
import { ACTS } from '@/journey/acts'
import { usePublicMoment } from '@/journey/data'
import { bootStage, liveTheWeekend, moveToAct, PHONES, restartStage, stageBooting, stageReady, weekendIsEmpty } from '@/journey/stage'
import { clearAccount, setAccount, STAFF_FRAME } from '@/session'
import '@/journey/stage.css'

export const Route = createFileRoute('/demo')({ component: DemoStage })

const copy = journey.demo
/** Each staff screen, and the person who is signed in on it; the tablets and the big screen have nobody. */
const PANES = {
  control: { to: '/control', who: 'a-ana' },
  messages: { to: '/messages', who: 'a-ana' },
  program: { to: '/console', who: 'a-ana' },
  partners: { to: '/partners', who: 'a-ana' },
  platform: { to: '/platform', who: 'a-irina' },
  brand: { to: '/brand/pulse', who: 'a-bea' },
  photos: { to: '/moderation', who: 'a-mihai' },
  artist: { to: '/artist/ostra', who: 'a-ostra' },
  screen: { to: '/screen', who: null },
  store: { to: '/station/st-volta-store', who: null },
  ostraQr: { to: '/station/st-padure', who: null },
  shuttle: { to: '/station/st-shuttle', who: null },
  station: { to: '/station/st-pulse', who: null },
} as const
type Pane = keyof typeof PANES
/** The staff screens worth opening in each act. */
const PANES_IN: Record<JourneyPhase, Pane[]> = {
  before: ['control', 'messages', 'store', 'screen', 'brand', 'platform'],
  live: ['control', 'program', 'messages', 'ostraQr', 'station', 'shuttle', 'photos', 'screen', 'brand', 'partners', 'artist', 'platform'],
  after: ['control', 'screen', 'brand', 'artist', 'platform'],
}

/** Signs the pane's person in before its screen loads. */
function signPaneIn(pane: Pane): Pane {
  const { who } = PANES[pane]
  if (who) setAccount(`${DEMO_ACCOUNT}${who}`, STAFF_FRAME)
  else clearAccount(STAFF_FRAME)
  return pane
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

/** On a phone the stage shows one screen at a time; the others stay open behind it, so they keep up. */
const NARROW = '(max-width: 900px)'
function useNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia(NARROW).matches)
  useEffect(() => {
    const query = window.matchMedia(NARROW)
    const update = () => setNarrow(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return narrow
}

function Stage() {
  const narrow = useNarrow()
  const [view, setView] = useState<string>(PHONES[0].frame)
  const act = usePublicMoment().data?.phase
  const [pane, setPane] = useState<Pane>(() => signPaneIn('control'))
  const [armed, setArmed] = useState(false)
  const [round, setRound] = useState(0)
  const go = (next: JourneyPhase) => {
    setPane(signPaneIn('control'))
    setView(PHONES[0].frame)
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
      {act === 'after' && <EmptyWeekend onLived={() => setRound((n) => n + 1)} />}
      {act && narrow && (
        <nav className="stage__views" role="tablist">
          {[...PHONES.map((p) => ({ id: p.frame as string, name: p.nickname as string })), { id: 'staff', name: copy.staff }].map(({ id, name }) => (
            <button key={id} type="button" role="tab" aria-selected={id === view} className="stage__view" onClick={() => setView(id)}>
              {name}
            </button>
          ))}
        </nav>
      )}
      {act && narrow && (
        <details className="stage__hints" key={`hints-${act}`}>
          <summary>{copy.hints}</summary>
          <ol className="stage__steps">
            {copy.steps[act].map((step) => (
              <li key={step} className="Body-S">
                {step}
              </li>
            ))}
          </ol>
        </details>
      )}
      {act && (
        <div className="stage__body">
          {PHONES.map((p) => (
            <figure key={p.frame} className="stage__phone" data-off={narrow && view !== p.frame}>
              <figcaption className="Title-S">{p.nickname}</figcaption>
              {/* Each act opens the phones on their home, and so does a weekend lived in one tap. */}
              <Scaled key={`${act}-${round}`} name={p.frame} src="/now" title={p.nickname} width={narrow ? null : 375} maxHeight={812} />
            </figure>
          ))}
          <section className="stage__staff" data-off={narrow && view !== 'staff'}>
            <div className="stage__tabs" role="tablist">
              {PANES_IN[act].map((p) => (
                <button key={p} type="button" role="tab" aria-selected={p === pane} className="stage__tab" onClick={() => setPane(signPaneIn(p))}>
                  {copy.panes[p]}
                </button>
              ))}
            </div>
            <Scaled key={`${act}-${pane}`} name={STAFF_FRAME} src={PANES[pane].to} title={copy.panes[pane]} width={narrow ? null : 1180} />
            {!narrow && (
              <ol className="stage__steps">
                {copy.steps[act].map((step) => (
                  <li key={step} className="Body-S">
                    {step}
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

/** After has little to say about a fan who did nothing: one tap takes Mara through the weekend first. */
function EmptyWeekend({ onLived }: { onLived: () => void }) {
  const empty = useQuery({ queryKey: ['demo', 'empty-weekend'], queryFn: weekendIsEmpty })
  const live = useMutation({ mutationFn: liveTheWeekend, onSuccess: onLived, onSettled: () => empty.refetch() })
  if (!empty.data) return null
  return (
    <div className="stage__empty-weekend">
      <p className="Body-M">{copy.emptyWeekend}</p>
      <Button disabled={live.isPending} onClick={() => live.mutate()}>
        {copy.liveWeekend}
      </Button>
      {live.error && <p className="Body-S">{live.error.message}</p>}
    </div>
  )
}

/** A screen of the app at its real width, scaled to the room it gets here and as tall as that room, up to `maxHeight`. With no width it simply fills the room. */
function Scaled({ name, src, title, width, maxHeight = Infinity }: { name: string; src: string; title: string; width: number | null; maxHeight?: number }) {
  const box = useRef<HTMLDivElement>(null)
  const [{ scale, height }, setFit] = useState({ scale: 0, height: 0 })
  const fluid = width === null
  useEffect(() => {
    const el = box.current
    if (!el || width === null) return undefined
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
      <iframe name={name} src={src} title={title} allow="autoplay; camera; web-share; clipboard-write" style={fluid ? { width: '100%', height: '100%' } : { width, height, transform: `scale(${scale})`, marginRight: width * (scale - 1), marginBottom: height * (scale - 1) }} />
    </div>
  )
}
