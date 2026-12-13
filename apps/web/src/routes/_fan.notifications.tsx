import { NotifyTopic, type InboxItem } from '@sidequest/contracts'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { inboxCopy as copy } from '@/copy/notify'
import { Button } from '@/ds'
import { lookups, useFestival } from '@/fan/data'
import { useInbox, useMarkRead, useOpenItem, usePhone, useSetPrefs } from '@/notify/data'
import { testOnPhone } from '@/notify/phone'
import '@/fan/fan.css'
import '@/notify/notify.css'

export const Route = createFileRoute('/_fan/notifications')({ component: NotificationsScreen })

/** Everything that reached this fan, newest first, and what they want to hear about. */
function NotificationsScreen() {
  const inbox = useInbox()
  const { mutate: markRead } = useMarkRead()
  const open = useOpenItem()
  const { timeZone } = lookups(useFestival().data)
  // Seeing the list marks it read; what was new stays marked until the fan leaves.
  const fresh = useRef(new Set<string>())
  const unread = inbox.data?.unread ?? 0
  for (const i of inbox.data?.items ?? []) if (i.unread) fresh.current.add(i.id)
  useEffect(() => {
    if (unread > 0) markRead()
  }, [unread, markRead])

  return (
    <div className="fan-stack">
      <header className="fan-between">
        <h1 className="Title-M">{copy.title}</h1>
        <Link to="/now" className="fan-link">
          {copy.back}
        </Link>
      </header>
      {inbox.data && (
        <>
          {inbox.data.items.length === 0 && <p className="Body-M fan-muted">{copy.empty}</p>}
          <ul className="note-list">
            {inbox.data.items.map((item) => (
              <li key={item.id}>
                <NoteRow item={item} isNew={fresh.current.has(item.id)} time={when(item.at, inbox.data.festivalTime, timeZone)} onOpen={() => open(item)} />
              </li>
            ))}
          </ul>
          <Settings />
        </>
      )}
    </div>
  )
}

/** "21:20", with the day once it is not today. */
function when(at: string, now: string, timeZone: string): string {
  const format = (iso: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone, ...options }).format(Date.parse(iso))
  const day: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric' }
  const time = format(at, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  return format(at, day) === format(now, day) ? time : `${format(at, { weekday: 'short' })} ${time}`
}

function NoteRow({ item, isNew, time, onOpen }: { item: InboxItem; isNew: boolean; time: string; onOpen: () => void }) {
  return (
    <button type="button" className={`note${isNew ? ' note--new' : ''}${item.topic === 'safety' ? ' note--safety' : ''}`} onClick={onOpen}>
      <span className="Label note__label">{isNew ? `${item.label} · ${copy.fresh}` : item.label}</span>
      <span className="Body-Strong">{item.title}</span>
      {item.body && <span className="Body-S fan-muted">{item.body}</span>}
      <span className="Caption note__time">{time}</span>
    </button>
  )
}

function Settings() {
  const prefs = useInbox().data!.prefs
  const set = useSetPrefs()
  const phone = usePhone()
  const [testing, setTesting] = useState(false)
  const blocked = phone.state === 'install' || phone.state === 'blocked' || phone.state === 'none' ? copy.phone[phone.state] : null
  return (
    <section className="fan-card">
      <h2 className="Title-S">{copy.settings}</h2>
      <Toggle label={copy.phone.label} note={blocked ?? (phone.on ? copy.phone.on : copy.phone.off)} checked={phone.on} disabled={blocked !== null} onChange={(on) => (on ? void phone.turnOn() : phone.turnOff())} />
      {phone.on && (
        <Button
          kind="secondary"
          icon="bell"
          disabled={testing}
          onClick={() => {
            setTesting(true)
            void testOnPhone()
            setTimeout(() => setTesting(false), 8_000)
          }}
        >
          {copy.phone.test}
        </Button>
      )}
      {testing && (
        <p className="Body-S" role="status">
          {copy.phone.testing}
        </p>
      )}
      {NotifyTopic.options.map((topic) => (
        <Toggle
          key={topic}
          label={copy.topics[topic][0]}
          note={copy.topics[topic][1]}
          checked={!prefs.off.includes(topic)}
          disabled={set.isPending}
          onChange={(on) => set.mutate({ ...prefs, off: on ? prefs.off.filter((t) => t !== topic) : [...prefs.off, topic] })}
        />
      ))}
      <Toggle label={copy.safety[0]!} note={copy.safety[1]!} checked disabled onChange={() => {}} />
    </section>
  )
}

function Toggle({ label, note, checked, disabled, onChange }: { label: string; note: string; checked: boolean; disabled: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="note-switch">
      <span className="note-switch__text">
        <span className="Body-Strong">{label}</span>
        <span className="Body-S fan-muted">{note}</span>
      </span>
      <input type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
    </label>
  )
}
