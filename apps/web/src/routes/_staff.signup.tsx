import { RoleId, type RoleLevel } from '@sidequest/contracts'
import { LEVEL } from '@sidequest/domain'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { useFestival } from '@/console/api'
import { useEnter } from '@/console/Account'
import { levelNames, roleNames } from '@/copy/access'
import { signin } from '@/copy/signin'
import { Button } from '@/ds'
import { useStaffRegister } from '@/signin/data'
import { Field, Refusal } from '@/signin/parts'
import '@/console/access.css'
import '@/console/console.css'

const copy = signin.signUp
const LEVELS: RoleLevel[] = ['platform', 'festival', 'station', 'brand', 'artist']

/** A team account in any role, for whoever holds the team code. The link may carry the code after `#`, which never reaches a server's log. */
export const Route = createFileRoute('/_staff/signup')({ component: SignUp })

function SignUp() {
  const festival = useFestival().data
  const register = useStaffRegister()
  const enter = useEnter()
  const [form, setForm] = useState(() => ({ teamCode: decodeURIComponent(window.location.hash.slice(1)), name: '', email: '', password: '', role: 'super_admin' as RoleId, scope: '' }))
  const set = (patch: Partial<typeof form>) => setForm({ ...form, ...patch })
  const level = LEVEL[form.role]
  const places = { brand: festival?.brands, artist: festival?.artists, station: festival?.stations }[level as 'brand' | 'artist' | 'station'] ?? []
  const scope = form.scope || places[0]?.id
  const submit = (event: FormEvent) => {
    event.preventDefault()
    const { teamCode, name, email, password, role } = form
    register.mutate({ teamCode, name, email, password, role, ...(scope ? { scopeIds: [scope] } : {}) }, { onSuccess: ({ token }) => void enter(token) })
  }
  return (
    <div className="console">
      <form className="signin" onSubmit={submit}>
        <h1 className="Display-L">{copy.title}</h1>
        <p className="Body-M console__muted">{copy.lead}</p>
        <Field label={copy.role}>
          <select className="console__input access__text" value={form.role} onChange={(e) => set({ role: RoleId.parse(e.target.value), scope: '' })}>
            {LEVELS.map((l) => (
              <optgroup key={l} label={levelNames[l]}>
                {RoleId.options
                  .filter((r) => LEVEL[r] === l)
                  .map((r) => (
                    <option key={r} value={r}>
                      {roleNames[r]}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </Field>
        {places.length > 0 && (
          <Field label={copy.where[level] ?? ''}>
            <select className="console__input access__text" value={scope} onChange={(e) => set({ scope: e.target.value })}>
              {places.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </Field>
        )}
        <Field label={copy.name}>
          <input className="console__input access__text" required minLength={2} maxLength={40} autoComplete="name" value={form.name} onChange={(e) => set({ name: e.target.value })} />
        </Field>
        <Field label={signin.staff.email}>
          <input className="console__input access__text" type="email" required autoComplete="email" value={form.email} onChange={(e) => set({ email: e.target.value })} />
        </Field>
        <Field label={signin.fan.password} hint={signin.register.passwordHint}>
          <input className="console__input access__text" type="password" required minLength={10} autoComplete="new-password" value={form.password} onChange={(e) => set({ password: e.target.value })} />
        </Field>
        <Field label={copy.code} hint={copy.codeHint}>
          <input className="console__input access__text" required autoComplete="off" value={form.teamCode} onChange={(e) => set({ teamCode: e.target.value })} />
        </Field>
        <Refusal error={register.error} />
        <Button kind="ink" type="submit" block disabled={register.isPending}>
          {copy.submit}
        </Button>
        <Link to="/signin" className="signin__link">
          {copy.have}
        </Link>
      </form>
    </div>
  )
}
