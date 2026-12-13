import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ComponentType, type CSSProperties, type LazyExoticComponent, type MouseEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { full as copy } from '@/copy/full'
import { press, runCountdowns } from './behaviors'
import { PARTS } from './chrome'
import { ScreenLink } from './link'
import { CHROME, FLOWS, ONE_WINDOW, SCREENS } from './registry'
import LoadingDesktop from './views/SqLoadingD'
import LoadingPhone from './views/SqLoadingM'
import './full.css'
import './stage.css'

/** The fan app turns to its desktop layout from this width, as it did before the Full app design. */
const DESKTOP_FROM = 1024
/** The least width a desktop view is drawn for. A narrower window shows it smaller. */
const DESKTOP_WIDTH = 1280
/** A desktop page up to a quarter taller than the window is shown smaller, whole; a longer one scrolls. */
const SMALLEST_FIT = 0.75
/** A phone screen drawn for one window is shown down to this size to fit a shorter one. */
const SMALLEST_PHONE_FIT = 0.7
/** The height of the bar over a step of a flow. */
const FLOW_BAR = 44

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
const useWindowHeight = () => useSyncExternalStore(onResize, () => window.innerHeight)

/**
 * One screen of the Full app design at /app/<slug>: the phone view in a phone-wide column, the
 * desktop view as wide as the window. A step of a flow that a fan takes on a phone has a phone
 * view only, and shows it on every window. A side menu or a tab bar that screens share (./chrome)
 * is drawn here, once, with the item of the open screen on. An address the design does not have
 * shows its "Page not found" screen, and a view on its way shows the design's "Loading" screen.
 */
export function Stage({ slug }: { slug: string }) {
  const width = useWindowWidth()
  const screen = bySlug.get(slug) ?? bySlug.get('not-found')
  const name = width >= DESKTOP_FROM ? (screen?.d ?? screen?.m) : (screen?.m ?? screen?.d)
  if (!screen || !name) throw new Error(`No view for /app/${slug}`)
  const phone = name === screen.m
  const View = viewOf(name)
  // The menu or tab bar the view stands next to, when it shares one with other screens.
  const chrome = CHROME[name]
  const Part = chrome && PARTS[chrome.part]
  const flow = /^flow\/(\d+)\/(\d+)$/.exec(screen.slug)

  useEffect(() => {
    const before = document.title
    document.title = `${screen.title} · ${copy.titleSuffix}`
    return () => void (document.title = before)
  }, [screen.title])

  // The countdowns of whatever screen is open count for as long as the stage is there.
  const viewRef = useRef<HTMLDivElement>(null)
  useEffect(() => (viewRef.current ? runCountdowns(viewRef.current) : undefined), [])

  const navigate = useNavigate()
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
    else if (typeof taken === 'object') void navigate({ to: '/app/$', params: { _splat: taken.open } })
  }

  // A desktop page fits its window: as wide, and, when the page is only a little taller than the
  // window, as tall. The page is measured at the size its width asks for, with the window's
  // height taken away (--sq-room at 0), so what is measured is the page's own height.
  const height = useWindowHeight()
  const byWidth = phone ? 1 : Math.min(1, width / DESKTOP_WIDTH)
  const [fit, setFit] = useState(1)
  useLayoutEffect(() => {
    const el = viewRef.current
    if (!el || phone) return setFit(1)
    const measure = () => {
      const frame = el.querySelector(':scope > .sqa')
      if (!frame) return
      const shown = el.style.getPropertyValue('--sq-zoom')
      const room = window.innerHeight - el.getBoundingClientRect().top - window.scrollY
      el.style.setProperty('--sq-room', '0px')
      // Smaller means wider, and a wider page is not the same height, so the size is found in a few steps.
      let whole = 1
      for (let step = 0; step < 4; step++) {
        el.style.setProperty('--sq-zoom', String(byWidth * whole))
        const own = frame.getBoundingClientRect().height
        if (own <= room + 1) break
        whole *= room / own
        if (whole < SMALLEST_FIT) {
          whole = 1
          break
        }
      }
      el.style.setProperty('--sq-zoom', shown)
      el.style.removeProperty('--sq-room')
      setFit(whole)
    }
    measure()
    // The view arrives after its file does, and its height settles with its fonts and photos.
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    return () => watch.disconnect()
  }, [phone, byWidth, height, name])
  // A phone screen drawn for one window is shown smaller in a shorter window, so it fits whole,
  // with its action bar where the design put it. Under the smallest size it scrolls like any page.
  const drawnFor = phone ? ONE_WINDOW[name] : undefined
  const whole = drawnFor ? Math.min(1, (height - (flow ? FLOW_BAR : 0)) / drawnFor) : 0
  const oneWindow = whole >= SMALLEST_PHONE_FIT
  const zoom = phone ? (oneWindow ? whole : 1) : byWidth * fit
  return (
    <div className={`sq-stage ${phone ? 'sq-stage--phone' : 'sq-stage--desk'}${oneWindow ? ' sq-stage--one' : ''}`} style={{ '--sq-top': `${flow ? FLOW_BAR : 0}px`, '--sq-zoom': zoom } as CSSProperties}>
      {flow && <FlowBar n={Number(flow[1])} step={Number(flow[2])} />}
      <div ref={viewRef} className="sq-stage__view" onClickCapture={onPress}>
        {Part && chrome.layout !== 'tabs' ? (
          // A desktop frame: the menu stays from one screen to the next, the page beside it changes.
          <div className="sqa sqd" style={{ width: '100%', minWidth: DESKTOP_WIDTH, '--h': chrome.height } as CSSProperties}>
            <div className={chrome.layout}>
              <Part at={chrome.at} />
              <Suspense fallback={<LoadingDesktop />}>
                <View />
              </Suspense>
            </div>
          </div>
        ) : (
          <Suspense fallback={phone ? <LoadingPhone /> : null}>
            <View />
          </Suspense>
        )}
      </div>
      {Part && chrome.layout === 'tabs' && (
        // A phone's tab bar: it stays on the bottom edge while the screens above it change.
        <div className="sqa sq-chrome">
          <Part at={chrome.at} />
        </div>
      )}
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
