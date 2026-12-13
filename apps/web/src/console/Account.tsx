// Who is signed in, on every staff screen: the sign-in page, the bar in the header, and the door
// that stays closed for a role.
import { LEVEL } from '@sidequest/domain'
import type { AccessMe, Account, RoleLevel } from '@sidequest/contracts'
import { Link, useRouter } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { api, apiMode } from '@/api/client'
import { access as copy, levelNames, roleNames } from '@/copy/access'
import { signin } from '@/copy/signin'
import { Avatar, Button, Chip } from '@/ds'
import { homeOf, useAccess, useDemoAccounts, useEndSupport, useSession } from './access'
import { useFestival } from './api'
import { formatTime } from './time'
import { clearStaffKey, setStaffKey, type StaffRole } from '@/session'
import { surface } from '@/surface'
import { useSendCode, useSignInOptions, useStaffCode, useStaffPassword } from '@/signin/data'
import { CodeStep, Field, Refusal } from '@/signin/parts'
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

/** Staff sign in with a code sent to their email, or a password where the server has no email; a screen that takes a role key still offers it. */
export function SignIn({ roleKey }: { roleKey?: RoleKey }) {
  const options = useSignInOptions().data
  const me = useAccess().data
  if (!options) return null
  return (
    <div className="console">
      {me && <SignedIn me={me} />}
      {options.mail ? <ByCode /> : <ByPassword canCreate={options.teamCode} />}
      {apiMode === 'http' && !surface && <EnterKey roleKey={roleKey} secondary />}
    </div>
  )
}

function SignedIn({ me }: { me: AccessMe }) {
  const { signOut } = useSession()
  const router = useRouter()
  return (
    <div className="who__now">
      <span className="Title-S access__grow">{signin.staff.signedIn(me.account.name)}</span>
      <Button kind="ink" icon={false} onClick={() => void router.navigate({ href: homeOf(me) })}>
        {signin.staff.home}
      </Button>
      <Button kind="secondary" icon={false} onClick={() => void signOut()}>
        {signin.staff.signOut}
      </Button>
    </div>
  )
}

function ByCode() {
  const enter = useEnter()
  const send = useSendCode()
  const byCode = useStaffCode()
  const [email, setEmail] = useState('')
  const sendTo = (to: string) => {
    setEmail(to)
    send.mutate({ email: to, purpose: 'staff' }, { onSuccess: () => byCode.reset() })
  }
  if (send.data) {
    const { challengeId } = send.data
    return (
      <CodeStep
        surface="paper"
        email={email}
        sent={send.data}
        pending={byCode.isPending}
        error={byCode.error ?? send.error}
        onCode={(code) => byCode.mutate({ challengeId, code }, { onSuccess: ({ token }) => void enter(token) })}
        onAgain={() => sendTo(email)}
        onChange={() => send.reset()}
      />
    )
  }
  return (
    <>
      <form
        className="signin"
        onSubmit={(event) => {
          event.preventDefault()
          sendTo(email)
        }}
      >
        <h1 className="Display-L">{signin.staff.title}</h1>
        <p className="Body-M console__muted">{signin.staff.lead}</p>
        <Field label={signin.staff.email}>
          <input className="console__input access__text" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Refusal error={send.error} />
        <Button kind="ink" type="submit" block disabled={send.isPending}>
          {signin.staff.send}
        </Button>
        <p className="Body-S console__muted">{signin.staff.firstTime}</p>
      </form>
      {apiMode === 'mock' && <DemoTeam onPick={sendTo} />}
    </>
  )
}

function ByPassword({ canCreate }: { canCreate: boolean }) {
  const enter = useEnter()
  const signIn = useStaffPassword()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    signIn.mutate({ email, password }, { onSuccess: ({ token }) => void enter(token) })
  }
  return (
    <form className="signin" onSubmit={submit}>
      <h1 className="Display-L">{signin.staff.title}</h1>
      <p className="Body-M console__muted">{signin.staff.passwordLead}</p>
      <Field label={signin.staff.email}>
        <input className="console__input access__text" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Field label={signin.fan.password}>
        <input className="console__input access__text" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </Field>
      <Refusal error={signIn.error} />
      <Button kind="ink" type="submit" block disabled={signIn.isPending}>
        {signin.staff.submit}
      </Button>
      {canCreate && (
        <Link to="/signup" className="signin__link">
          {signin.staff.create}
        </Link>
      )}
      <p className="Body-S console__muted">{signin.staff.firstTime}</p>
    </form>
  )
}

/** The demo's invented people: one tap types their address. */
function DemoTeam({ onPick }: { onPick: (email: string) => void }) {
  const people = useDemoAccounts().data ?? []
  const scopeName = useScopeNames()
  return (
    <section className="who">
      <div>
        <h2 className="Title-M">{signin.staff.demoTitle}</h2>
        <p className="Body-S console__muted">{signin.staff.demoLead}</p>
      </div>
      {LEVELS.map((level) => (
        <div key={level} className="who">
          <h3 className="Label console__eyebrow console__muted">{levelNames[level]}</h3>
          <div className="who__list">
            {people
              .filter((a) => LEVEL[a.membership.role] === level)
              .map((a) => (
                <button key={a.id} type="button" className="who__card" disabled={a.status === 'suspended'} onClick={() => onPick(a.email)}>
                  <PersonAvatar name={a.name} />
                  <span className="who__text">
                    <span className="Title-S">{a.name}</span>
                    <span className="Body-S">{roleNames[a.membership.role]}</span>
                    <span className="Body-S console__muted">{a.status === 'suspended' ? copy.signIn.suspended : scopeName(a)}</span>
                  </span>
                </button>
              ))}
          </div>
        </div>
      ))}
    </section>
  )
}

/** An account's session or, on a screen that takes one, a role key. Tried once, so a wrong key never gets past the gate. */
function EnterKey({ roleKey, secondary }: { roleKey?: RoleKey | undefined; secondary: boolean }) {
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
      <h1 className={secondary ? 'Title-M' : 'Display-L'}>{secondary ? signin.staff.keyTitle : copy.signIn.keyTitle}</h1>
      <p className="Body-M console__muted">{copy.signIn.keyLead}</p>
      <label className="console__field">
        <span className="Label">{copy.signIn.keyLabel}</span>
        <input className="console__input" type="password" value={key} onChange={(e) => setKey(e.target.value)} autoFocus={!secondary} />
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
