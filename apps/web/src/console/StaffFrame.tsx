import { Link } from '@tanstack/react-router'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '@/ds'
import { consoleCopy as copy } from '@/copy/console'
import { getStaffKey, setStaffKey } from '@/session'
import './console.css'

/** The organizer screens' frame: asks for the organizer key once, then shows the nav and the screen. */
export function StaffFrame({ title, children }: { title: string; children: ReactNode }) {
  const [hasKey, setHasKey] = useState(() => getStaffKey('organizer') !== null)
  if (!hasKey) return <KeyGate onDone={() => setHasKey(true)} />

  return (
    <div className="console">
      <nav className="console__nav" aria-label={copy.nav.console}>
        <Link to="/console" className="console__navlink" activeProps={{ 'aria-current': 'page' }}>
          {copy.nav.console}
        </Link>
        <Link to="/campaigns" className="console__navlink" activeProps={{ 'aria-current': 'page' }}>
          {copy.nav.places}
        </Link>
        <Link to="/overview" className="console__navlink" activeProps={{ 'aria-current': 'page' }}>
          {copy.nav.overview}
        </Link>
      </nav>
      <h1 className="Display-L">{title}</h1>
      {children}
    </div>
  )
}

function KeyGate({ onDone }: { onDone: () => void }) {
  const [key, setKey] = useState('')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!key.trim()) return
    setStaffKey('organizer', key.trim())
    onDone()
  }
  return (
    <form className="console console__gate" onSubmit={submit}>
      <h1 className="Display-L">{copy.gate.title}</h1>
      <p className="Body-M console__muted">{copy.gate.body}</p>
      <label className="console__field">
        <span className="Label">{copy.gate.label}</span>
        <input className="console__input" type="password" value={key} onChange={(e) => setKey(e.target.value)} autoFocus />
      </label>
      <Button kind="ink" type="submit">
        {copy.gate.submit}
      </Button>
    </form>
  )
}

/** A titled block of a screen. */
export function Panel({ eyebrow, aside, children }: { eyebrow: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="console__panel">
      <header className="console__panelhead">
        <h2 className="Label console__eyebrow">{eyebrow}</h2>
        {aside}
      </header>
      {children}
    </section>
  )
}

/** A failed write, under the control that made it. */
export function WriteError({ error }: { error: Error | null }) {
  return error ? (
    <p className="Body-S console__error" role="alert">
      {error.message}
    </p>
  ) : null
}

/** Loading and error states of a read, the same on every panel. */
export function Pending({ error }: { error: unknown }) {
  return <p className="Body-M console__muted">{error ? copy.failed : copy.loading}</p>
}
