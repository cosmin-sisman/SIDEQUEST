// The bell on every home, the one question about phone notifications, and the banner over every fan screen.
import type { InboxItem } from '@sidequest/contracts'
import { Link, useRouterState } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { inboxCopy as copy } from '@/copy/notify'
import { Button, Icon } from '@/ds'
import { FRAME_PREFIX, getFan } from '@/session'
import { useInbox, useOpenItem, usePhone } from './data'
import { showOnPhone } from './phone'
import './notify.css'

export function Bell() {
  const unread = useInbox().data?.unread ?? 0
  return (
    <Link to="/notifications" className="bell" aria-label={copy.bell(unread)}>
      <Icon name="bell" size={22} />
      {unread > 0 && <span className="bell__count">{unread > 9 ? '9+' : unread}</span>}
    </Link>
  )
}

const laterKey = () => `sq-push-later:${getFan()?.id}`

/** Asked once, on a home screen, and only the phone's own dialog follows the fan's tap. */
export function PhoneAsk() {
  const phone = usePhone()
  const [later, setLater] = useState(() => localStorage.getItem(laterKey()) !== null)
  // The demo stage shows two phones on a laptop: the question belongs on a real one.
  if (later || !phone.ready || phone.on || phone.state === 'none' || phone.state === 'blocked' || window.name.startsWith(FRAME_PREFIX)) return null
  return (
    <section className="fan-card fan-now__notices">
      <h2 className="Title-S">{copy.phone.askTitle}</h2>
      <p className="Body-M fan-muted">{phone.state === 'install' ? copy.phone.install : copy.phone.askBody}</p>
      <div className="fan-row">
        {phone.state !== 'install' && (
          <Button icon="bell" onClick={() => void phone.turnOn()}>
            {copy.phone.yes}
          </Button>
        )}
        <button
          type="button"
          className="fan-link"
          onClick={() => {
            localStorage.setItem(laterKey(), '1')
            setLater(true)
          }}
        >
          {copy.phone.no}
        </button>
      </div>
    </section>
  )
}

const BANNER_MS = 9_000

/** What arrives while the app is open: a banner when it is in front, the phone's own notification when it is behind. */
export function NotifyBanner() {
  const inbox = useInbox().data
  const open = useOpenItem()
  const path = useRouterState({ select: (s) => s.location.pathname })
  const seen = useRef<Set<string> | null>(null)
  const [item, setItem] = useState<InboxItem | null>(null)

  useEffect(() => {
    if (!inbox) return
    const before = seen.current
    seen.current = new Set(inbox.items.map((i) => i.id))
    // What was already there when the app opened waits behind the bell.
    if (!before) return
    const fresh = inbox.items.filter((i) => i.unread && !before.has(i.id))
    if (fresh.length === 0) return
    if (document.hidden) {
      if (inbox.prefs.push) for (const i of fresh) if (i.push) void showOnPhone(i)
      return
    }
    // Now and the list already show it in place.
    const here = window.location.pathname
    const next = fresh.find((i) => here !== '/notifications' && !(here === '/now' && i.topic === 'quests' && i.link.to === 'quest'))
    if (next) setItem(next)
  }, [inbox])

  useEffect(() => {
    if (!item) return undefined
    const timer = setTimeout(() => setItem(null), BANNER_MS)
    return () => clearTimeout(timer)
  }, [item])

  if (!item || path === '/notifications') return null
  return (
    <div className={item.topic === 'safety' ? 'note-banner note-banner--safety' : 'note-banner'} role="status" key={item.id}>
      <button
        type="button"
        className="note-banner__open"
        onClick={() => {
          open(item)
          setItem(null)
        }}
      >
        <span className="Label">{item.label}</span>
        <span className="Body-Strong">{item.title}</span>
        {item.body && <span className="Body-S">{item.body}</span>}
      </button>
      <button type="button" className="note-banner__close" aria-label={copy.close} onClick={() => setItem(null)}>
        <Icon name="x" size={18} />
      </button>
    </div>
  )
}
