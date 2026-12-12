// Who is signed in, on every staff screen: the sign-in page, the bar in the header, and the door
// that stays closed for a role.
import { LEVEL } from '@sidequest/domain'
import type { Account, RoleLevel } from '@sidequest/contracts'
import { Link, useRouter } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { DEMO_ACCOUNT } from '@/api/mock'
import { api, apiMode } from '@/api/client'
import { access as copy, levelNames, roleNames } from '@/copy/access'
import { Avatar, Button, Chip } from '@/ds'
import { homeOf, useAccess, useDemoAccounts, useEndSupport, useSession } from './access'
import { useFestival } from './api'
import { formatTime } from './time'
import { clearStaffKey, setStaffKey, type StaffRole } from '@/session'
import './access.css'

const LEVELS: RoleLevel[] = ['platform', 'festival', 'brand', 'artist', 'station']

const COLORS = ['violet', 'coral', 'sky', 'sun'] as const
/** The same person keeps the same colour everywhere. */
export function PersonAvatar({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
  return <Avatar initials={initials} color={COLORS[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % COLORS.length]} label={name} />
}

/** Signs in and opens the screen that role starts on. */
export function useEnter() {
  const { signIn } = useSession()
  const router = useRouter()
  return async (token: string) => {
    const me = await signIn(token)
    await router.navigate({ href: homeOf(me) })
  }
}

/** The role key a screen also accepts (spec §5), and a read that proves it. */
export type RoleKey = { role: StaffRole; probe: string }

export function SignIn({ roleKey }: { roleKey?: RoleKey }) {
  return apiMode === 'mock' ? <PickPerson /> : <EnterKey roleKey={roleKey} />
}

/** The demo's way in: pick one of the invented people. */
function PickPerson() {
  const people = useDemoAccounts().data ?? []
  const scopeName = useScopeNames()
  const enter = useEnter()
  return (
    <div className="console">
      <div>
        <h1 className="Display-L">{copy.signIn.title}</h1>
        <p className="Body-M console__muted">{copy.signIn.lead}</p>
      </div>
      {LEVELS.map((level) => (
        <section key={level} className="who">
          <h2 className="Label console__eyebrow console__muted">{levelNames[level]}</h2>
          <div className="who__list">
            {people
              .filter((a) => LEVEL[a.membership.role] === level)
              .map((a) => (
                <button key={a.id} type="button" className="who__card" disabled={a.status === 'suspended'} onClick={() => void enter(`${DEMO_ACCOUNT}${a.id}`)}>
                  <PersonAvatar name={a.name} />
                  <span className="who__text">
                    <span className="Title-S">{a.name}</span>
                    <span className="Body-S">{roleNames[a.membership.role]}</span>
                    <span className="Body-S console__muted">{a.status === 'suspended' ? copy.signIn.suspended : scopeName(a)}</span>
                  </span>
                </button>
              ))}
          </div>
        </section>
      ))}
      <p className="Body-S console__muted">{copy.signIn.demoNote}</p>
    </div>
  )
}

/** An account's session or, on a screen that takes one, a role key. Tried once, so a wrong key never gets past the gate. */
function EnterKey({ roleKey }: { roleKey?: RoleKey | undefined }) {
  const enter = useEnter()
  const [key, setKey] = useState('')
  const [error, setError] = useState<Error | null>(null)
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const typed = key.trim()
    if (!typed) return
    try {
      await enter(typed)
    } catch (notAnAccount) {
      if (!roleKey) return setError(notAnAccount as Error)
      setStaffKey(roleKey.role, typed)
      try {
        await api.get(roleKey.probe, z.unknown(), { as: roleKey.role })
        window.location.reload()
      } catch (failure) {
        clearStaffKey(roleKey.role)
        setError(failure as Error)
      }
    }
  }
  return (
    <form className="console console__gate" onSubmit={submit}>
      <h1 className="Display-L">{copy.signIn.keyTitle}</h1>
      <p className="Body-M console__muted">{copy.signIn.keyLead}</p>
      <label className="console__field">
        <span className="Label">{copy.signIn.keyLabel}</span>
        <input className="console__input" type="password" value={key} onChange={(e) => setKey(e.target.value)} autoFocus />
      </label>
      <Button kind="ink" type="submit">
        {copy.signIn.open}
      </Button>
      {error && (
        <p className="Body-S console__error" role="alert">
          {error.message}
        </p>
      )}
    </form>
  )
}

/** "Pulse Drinks", "Aurora 2027", "Platform": where an account works. */
export function useScopeNames(): (account: Pick<Account, 'membership'>) => string {
  const festival = useFestival().data
  return ({ membership: { role, festivalId, scopeIds } }) => {
    const named = [...(festival?.brands ?? []), ...(festival?.artists ?? []), ...(festival?.stations ?? [])]
    if (scopeIds.length > 0) return scopeIds.map((id) => named.find((x) => x.id === id)?.name ?? id).join(', ')
    if (LEVEL[role] === 'platform') return levelNames.platform
    return festivalId === festival?.id ? (festival?.name ?? '') : (festivalId ?? '').replace(/^./, (c) => c.toUpperCase())
  }
}

/** The header's right side: the person, the role, and the way to be someone else. */
export function AccountBar() {
  const me = useAccess().data
  if (!me) return null
  const { account, support } = me
  return (
    <Link to="/signin" className="who__bar" title={copy.bar.switch}>
      <PersonAvatar name={account.name} />
      <span className="Body-Strong">{account.name}</span>
      <Chip kind={support ? 'boost' : 'paper'} icon={false}>
        {roleNames[account.membership.role]}
      </Chip>
    </Link>
  )
}

/** While a support visit runs, every screen says so and offers the way out. */
export function SupportBanner() {
  const support = useAccess().data?.support
  const end = useEndSupport()
  const router = useRouter()
  if (!support) return null
  const until = formatTime(support.until, Intl.DateTimeFormat().resolvedOptions().timeZone)
  return (
    <div className="who__visit" role="status">
      <span className="Body-Strong">{copy.bar.visiting(support.name, roleNames[support.role], until)}</span>
      <Button kind="ink" icon={false} disabled={end.isPending} onClick={() => end.mutate(undefined, { onSuccess: () => void router.navigate({ href: '/team' }) })}>
        {copy.bar.end}
      </Button>
    </div>
  )
}

export function Denied() {
  const me = useAccess().data
  const router = useRouter()
  return (
    <div className="console console__gate">
      <h1 className="Display-L">{copy.denied.title}</h1>
      <p className="Body-M console__muted">{copy.denied.body(me ? roleNames[me.account.membership.role] : '')}</p>
      <div className="console__row">
        {me && (
          <Button kind="ink" onClick={() => void router.navigate({ href: homeOf(me) })}>
            {copy.denied.home}
          </Button>
        )}
        <Button kind="secondary" icon={false} onClick={() => void router.navigate({ to: '/signin' })}>
          {copy.bar.switch}
        </Button>
      </div>
    </div>
  )
}
