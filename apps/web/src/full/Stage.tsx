import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore, type ComponentType, type CSSProperties, type LazyExoticComponent, type MouseEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { full as copy } from '@/copy/full'
import { press, runCountdowns } from './behaviors'
import { PARTS } from './chrome'
import { ScreenLink } from './link'
import { CHROME, FLOWS, ONE_WINDOW, SCREENS } from './registry'
import ErrorDesktop from './views/SqErrorD'
import ErrorPhone from './views/SqErrorM'
import LoadingDesktop from './views/SqLoadingD'
import LoadingPhone from './views/SqLoadingM'
import './full.css'
import './stage.css'

/** The fan app turns to its desktop layout from this width, as it did before the Full app design. */
const DESKTOP_FROM = 1024
/**
 * The window a desktop view is full size in: 1280 px wide (the least width it is drawn for) and
 * 800 px tall (with their panels as tall as the window, the pages drawn for one window fit in
 * that). A narrower or a shorter window shows every page smaller, by one scale.
 */
const DESKTOP_WIDTH = 1280
const DESKTOP_HEIGHT = 800
const SMALLEST_DESKTOP = 0.8
/** The window a phone view is drawn for. A shorter one shows every screen smaller, by one scale. */
const PHONE_HEIGHT = 844
const SMALLEST_PHONE = 0.78
/** The height of the bar over a step of a flow. */
const FLOW_BAR = 44

const files = import.meta.glob<{ default: ComponentType }>('./views/*.tsx')
const loaded = new Map<string, LazyExoticComponent<ComponentType>>()
/** The views that have to show without the network: what stands in while a view is on its way, and what says that one did not arrive. */
const AT_HAND: Record<string, ComponentType> = { SqErrorD: ErrorDesktop, SqErrorM: ErrorPhone, SqLoadingD: LoadingDesktop, SqLoadingM: LoadingPhone }
function viewOf(name: string): ComponentType {
  const atHand = AT_HAND[name]
  if (atHand) return atHand
  let view = loaded.get(name)
  if (!view) {
    const file = files[`./views/${name}.tsx`]
    if (!file) throw new Error(`The view ${name} has no file`)
    // A view whose file did not arrive (the connection dropped) is asked for again the next time it is opened.
    view = lazy(() =>
      file().catch((error: unknown) => {
        loaded.delete(name)
        throw error
      }),
    )
    loaded.set(name, view)
  }
  return view
}

const bySlug = new Map(SCREENS.map((screen) => [screen.slug, screen]))

function onResize(notify: () => void) {
  window.addEventListener('resize', notify)
  return () => window.removeEventListener('resize', notify)
}
// The width a page is laid out in: the window without its scrollbar (stage.css keeps the
// scrollbar's room on every page, so the width is the same whether a page scrolls or not).
const useWindowWidth = () => useSyncExternalStore(onResize, () => document.documentElement.clientWidth || window.innerWidth)
const useWindowHeight = () => useSyncExternalStore(onResize, () => window.innerHeight)

/**
 * The height a screen can count on: the window when the browser's own bars are all shown (100svh),
 * less the strip under the status bar of an installed app. A phone browser hides its bars as a
 * page scrolls, and a scale that followed the window would jump then.
 */
let probe: HTMLElement | undefined
function steadyHeight() {
  if (!probe) {
    probe = document.createElement('div')
    probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100svh;padding-top:env(safe-area-inset-top);box-sizing:border-box;visibility:hidden;pointer-events:none'
    document.body.append(probe)
  }
  return (probe.offsetHeight || window.innerHeight) - (parseFloat(getComputedStyle(probe).paddingTop) || 0)
}
const useSteadyHeight = () => useSyncExternalStore(onResize, steadyHeight)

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

  // One scale for every page on a window, so nothing changes size from one page to the next. A
  // desktop page is full size in a 1280 x 800 window and a phone screen in one 844 px tall; a
  // smaller window shows all of them smaller by the same measure, and a longer page scrolls.
  const height = useWindowHeight()
  const steady = useSteadyHeight()
  const bar = flow ? FLOW_BAR : 0
  const zoom = phone
    ? Math.max(SMALLEST_PHONE, Math.min(1, (steady - bar) / PHONE_HEIGHT))
    : Math.max(SMALLEST_DESKTOP, Math.min(1, width / DESKTOP_WIDTH, (height - bar) / DESKTOP_HEIGHT))
  // A phone screen drawn for one window that fits whole keeps its action bar where the design
  // put it, at the bottom of the frame; any other page scrolls under a bar on the screen's edge.
  const oneWindow = phone && ONE_WINDOW[name] !== undefined && PHONE_HEIGHT * zoom <= steady - bar + 1
  // The window's size goes to the stylesheet in px. Inside the scaled view a px is scaled in every
  // browser; a viewport unit (vh, vw) is not in Safari before 26.4, where a screen would come out
  // taller than the window and a bar wider.
  const lengths = { '--sq-top': `${bar}px`, '--sq-zoom': zoom, '--sq-vh': `${height}px`, '--sq-vw': `${width}px` } as CSSProperties
  return (
    <div className={`sq-stage ${phone ? 'sq-stage--phone' : 'sq-stage--desk'}${oneWindow ? ' sq-stage--one' : ''}`} style={lengths}>
      {flow && <FlowBar n={Number(flow[1])} step={Number(flow[2])} />}
      <div ref={viewRef} className="sq-stage__view" onClickCapture={onPress}>
        {Part && chrome.layout !== 'tabs' ? (
          // A desktop frame: the menu stays from one screen to the next, the page beside it changes.
          <div className="sqa sqd" style={{ width: '100%', minWidth: DESKTOP_WIDTH }}>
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
