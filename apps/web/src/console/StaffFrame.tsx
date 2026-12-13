import { Link, useLocation, type LinkProps } from '@tanstack/react-router'
import { Fragment, type ReactNode } from 'react'
import { consoleCopy as copy } from '@/copy/console'
import { controlCopy } from '@/copy/control'
import { getStaffKey } from '@/session'
import { useAccess, useCan } from './access'
import { Denied, SignIn } from './Account'
import { GROUPS, needsAt } from './screens'
import './console.css'
import './control.css'

/** The organizer screens' frame: signs the person in, then shows the menu and the screen their role opens. */
export function StaffFrame({ title, children }: { title: string; children: ReactNode }) {
  const { pathname } = useLocation()
  const me = useAccess()
  const can = useCan()
  const signIn = <SignIn roleKey={{ role: 'organizer', probe: '/api/org/clock' }} />
  if (getStaffKey('organizer') === null) return signIn
  if (me.isPending) return <Pending error={null} />
  // A suspended or unknown account is signed out by the server.
  if (me.error) return signIn
  const needs = needsAt(pathname)
  if (needs.length > 0 && !needs.some(can)) return <Denied />
  const level = me.data?.level ?? 'festival'

  return (
    <div className="staff">
      <nav className="staff__nav" aria-label={controlCopy.nav}>
        {GROUPS.filter((g) => !g.level || g.level === level).map(({ title: group, screens }) => {
          const open = screens.filter((s) => s.needs === null || can(s.needs))
          if (open.length === 0) return null
          return (
            <Fragment key={group ?? 'home'}>
              {group && <p className="Label staff__group">{group}</p>}
              {open.map(({ name, to }) => (
                <Link key={to} to={to as LinkProps['to']} className="staff__link" activeProps={{ 'aria-current': 'page' }}>
                  {name}
                </Link>
              ))}
            </Fragment>
          )
        })}
      </nav>
      <div className="console">
        <h1 className="Display-L">{title}</h1>
        {children}
      </div>
    </div>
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
