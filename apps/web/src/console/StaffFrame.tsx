import { Link } from '@tanstack/react-router'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '@/ds'
import { consoleCopy as copy } from '@/copy/console'
import { simulator as simulatorCopy } from '@/copy/simulator'
import { fraud as fraudCopy } from '@/copy/fraud'
import { ugc as ugcCopy } from '@/copy/ugc'
import { map as mapCopy } from '@/copy/map'
import { artistCopy } from '@/copy/artist'
import { questsAdmin as questsAdminCopy } from '@/copy/quests-admin'
import { fanRecapCopy } from '@/copy/fan-recap'
import { Clock } from '@sidequest/contracts'
import { api } from '@/api/client'
import { clearStaffKey, getStaffKey, setStaffKey } from '@/session'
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
        <Link to="/simulator" className="console__navlink" activeProps={{ 'aria-current': 'page' }}>
          {simulatorCopy.nav}
        </Link>
        <Link to="/fraud" className="console__navlink" activeProps={{ 'aria-current': 'page' }}>
          {fraudCopy.nav}
        </Link>
        <Link to="/moderation" className="console__navlink" activeProps={{ 'aria-current': 'page' }}>
          {ugcCopy.moderation.title}
        </Link>
        <Link to="/zones" className="console__navlink" activeProps={{ 'aria-current': 'page' }}>
          {mapCopy.console.nav}
        </Link>
        <Link to="/quest-editor" className="console__navlink" activeProps={{ 'aria-current': 'page' }}>
          {questsAdminCopy.nav}
        </Link>
        <Link to="/fan-recap" className="console__navlink" activeProps={{ 'aria-current': 'page' }}>
          {fanRecapCopy.nav}
        </Link>
        <Link to="/artist/$artistId" params={{ artistId: artistCopy.navArtistId }} className="console__navlink" activeProps={{ 'aria-current': 'page' }}>
          {artistCopy.nav}
        </Link>
      </nav>
      <h1 className="Display-L">{title}</h1>
      {children}
    </div>
  )
}

function KeyGate({ onDone }: { onDone: () => void }) {
  const [key, setKey] = useState('')
  const [error, setError] = useState<Error | null>(null)
  // The key is tried once on an organizer read, so a wrong key never gets past the gate.
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!key.trim()) return
    setStaffKey('organizer', key.trim())
    try {
      await api.get('/api/org/clock', Clock, { as: 'organizer' })
      onDone()
    } catch (failure) {
      clearStaffKey('organizer')
      setError(failure as Error)
    }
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
      <WriteError error={error} />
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
