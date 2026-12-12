import { Link, type LinkProps } from '@tanstack/react-router'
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
import { adminCopy } from '@/copy/admin'
import { controlCopy } from '@/copy/control'
import { Clock } from '@sidequest/contracts'
import { api } from '@/api/client'
import { clearStaffKey, getStaffKey, setStaffKey } from '@/session'
import './console.css'
import './control.css'

/** The organizer screens' frame: asks for the organizer key once, then shows the nav and the screen. */
export function StaffFrame({ title, children }: { title: string; children: ReactNode }) {
  const [hasKey, setHasKey] = useState(() => getStaffKey('organizer') !== null)
  if (!hasKey) return <KeyGate onDone={() => setHasKey(true)} />

  return (
    <div className="staff">
      <nav className="staff__nav" aria-label={controlCopy.nav}>
        <NavItem to="/control">{controlCopy.nav}</NavItem>
        <p className="Label staff__group">{controlCopy.groups.before}</p>
        <NavItem to="/quest-editor">{questsAdminCopy.nav}</NavItem>
        <NavItem to="/simulator">{simulatorCopy.nav}</NavItem>
        <p className="Label staff__group">{controlCopy.groups.live}</p>
        <NavItem to="/console">{copy.nav.console}</NavItem>
        <NavItem to="/campaigns">{copy.nav.places}</NavItem>
        <NavItem to="/zones">{mapCopy.console.nav}</NavItem>
        <NavItem to="/overview">{copy.nav.overview}</NavItem>
        <NavItem to="/fraud">{fraudCopy.nav}</NavItem>
        <NavItem to="/moderation">{ugcCopy.moderation.title}</NavItem>
        <p className="Label staff__group">{controlCopy.groups.after}</p>
        <NavItem to="/fan-recap">{fanRecapCopy.nav}</NavItem>
        <p className="Label staff__group">{controlCopy.groups.partners}</p>
        <Link to="/artist/$artistId" params={{ artistId: artistCopy.navArtistId }} className="staff__link" activeProps={{ 'aria-current': 'page' }}>
          {artistCopy.nav}
        </Link>
        <Link to="/brand/$brandId" params={{ brandId: 'pulse' }} className="staff__link" activeProps={{ 'aria-current': 'page' }}>
          {adminCopy.screens.brand.name}
        </Link>
        <NavItem to="/screen">{controlCopy.bigScreen}</NavItem>
      </nav>
      <div className="console">
      <h1 className="Display-L">{title}</h1>
      {children}
      </div>
    </div>
  )
}

function NavItem({ to, children }: { to: LinkProps['to']; children: string }) {
  return (
    <Link to={to} className="staff__link" activeProps={{ 'aria-current': 'page' }}>
      {children}
    </Link>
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
