import { lazy, Suspense, useEffect, useState, useSyncExternalStore, type ComponentType, type CSSProperties, type LazyExoticComponent, type MouseEvent } from 'react'
import { full as copy } from '@/copy/full'
import { press } from './behaviors'
import { ScreenLink } from './link'
import { FLOWS, SCREENS } from './registry'
import LoadingDesktop from './views/SqLoadingD'
import LoadingPhone from './views/SqLoadingM'
import './full.css'
import './stage.css'

/** The fan app turns to its desktop layout from this width, as it did before the Full app design. */
const DESKTOP_FROM = 1024
/** The least width a desktop view is drawn for. A narrower window shows it smaller. */
const DESKTOP_WIDTH = 1280

const files = import.meta.glob<{ default: ComponentType }>('./views/*.tsx')
const loaded = new Map<string, LazyExoticComponent<ComponentType>>()
function viewOf(name: string) {
  let view = loaded.get(name)
  if (!view) {
    const file = files[`./views/${name}.tsx`]
    if (!file) throw new Error(`The view ${name} has no file`)
    view = lazy(file)
    loaded.set(name, view)
  }
  return view
}

const bySlug = new Map(SCREENS.map((screen) => [screen.slug, screen]))

function onResize(notify: () => void) {
  window.addEventListener('resize', notify)
  return () => window.removeEventListener('resize', notify)
}
const useWindowWidth = () => useSyncExternalStore(onResize, () => window.innerWidth)

/**
 * One screen of the Full app design at /app/<slug>: the phone view in a phone-wide column, the
 * desktop view as wide as the window. A step of a flow that a fan takes on a phone has a phone
 * view only, and shows it on every window. An address the design does not have shows its "Page not found" screen, and
 * a view that is still on its way shows the design's "Loading" screen.
 */
export function Stage({ slug }: { slug: string }) {
  const width = useWindowWidth()
  const screen = bySlug.get(slug) ?? bySlug.get('not-found')
  const name = width >= DESKTOP_FROM ? (screen?.d ?? screen?.m) : (screen?.m ?? screen?.d)
  if (!screen || !name) throw new Error(`No view for /app/${slug}`)
  const phone = name === screen.m
  const View = viewOf(name)
  const flow = /^flow\/(\d+)\/(\d+)$/.exec(screen.slug)

  useEffect(() => {
    const before = document.title
    document.title = `${screen.title} · ${copy.titleSuffix}`
    return () => void (document.title = before)
  }, [screen.title])

  // What a pressed button says, for a moment. It goes away with the screen it was said on.
  const [said, setSaid] = useState<{ text: string; slug: string } | null>(null)
  useEffect(() => {
    if (!said) return
    const timer = setTimeout(() => setSaid(null), 2400)
    return () => clearTimeout(timer)
  }, [said])
  const onPress = (event: MouseEvent<HTMLDivElement>) => {
    const taken = press(event.target as Element)
    // A control inside a link (a switch on a row that opens a screen) takes the press for itself.
    if (taken) event.preventDefault()
    if (typeof taken === 'string') setSaid({ text: taken, slug })
  }

  const zoom = phone ? 1 : Math.min(1, width / DESKTOP_WIDTH)
  return (
    <div className={`sq-stage ${phone ? 'sq-stage--phone' : 'sq-stage--desk'}${flow ? ' sq-stage--flow' : ''}`}>
      {flow && <FlowBar n={Number(flow[1])} step={Number(flow[2])} />}
      <div className="sq-stage__view" style={{ '--sq-zoom': zoom } as CSSProperties} onClickCapture={onPress}>
        <Suspense fallback={phone ? <LoadingPhone /> : <LoadingDesktop />}>
          <View />
        </Suspense>
      </div>
      {said?.slug === slug && (
        <p className="sq-toast" role="status">
          {said.text}
        </p>
      )}
    </div>
  )
}

/** Over a step of a flow: where the step is, and the steps next to it. The step's own main action still leads on. */
function FlowBar({ n, step }: { n: number; step: number }) {
  const flow = FLOWS.find((f) => f.n === n)
  const index = flow?.steps.findIndex((s) => s.step === step) ?? -1
  const at = flow?.steps[index]
  if (!flow || !at) return null
  const back = flow.steps[index - 1]
  const next = flow.steps[index + 1]
  return (
    <nav className="sq-flowbar" aria-label={copy.flowBar.flow(n)}>
      <ScreenLink slug="all" className="sq-flowbar__flow">
        {copy.flowBar.flow(n)}
      </ScreenLink>
      <span className="sq-flowbar__at">
        <b>{copy.flowBar.step(step, flow.steps.length)}</b>
        {at.role && <span> · {at.role}</span>}
      </span>
      {back && (
        <ScreenLink slug={back.slug} className="sq-flowbar__go">
          {copy.flowBar.back}
        </ScreenLink>
      )}
      <ScreenLink slug={next ? next.slug : 'all'} className="sq-flowbar__go sq-flowbar__go--next">
        {next ? copy.flowBar.next : copy.flowBar.done}
      </ScreenLink>
    </nav>
  )
}
