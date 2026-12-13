import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { signin } from '@/copy/signin'
import { Button, Chip } from '@/ds'
import { useFanAccount, useFanSignOut, useSaveAccount, useSendCode, useSignInOptions } from '@/signin/data'
import { CodeStep, Field, Refusal } from '@/signin/parts'

const copy = signin.account

/** How the fan gets back in: what is connected, an email for a nickname, and the way out. */
export const Route = createFileRoute('/_fan/account')({ component: AccountScreen })

function AccountScreen() {
  const account = useFanAccount().data
  const mail = useSignInOptions().data?.mail ?? false
  const signOut = useFanSignOut()
  const [changing, setChanging] = useState(false)
  const [leaving, setLeaving] = useState(false)
  if (!account) return null
  const guest = account.email === null
  return (
    <div className="signin">
      <div className="fan-between">
        <h1 className="Display-L">{copy.title}</h1>
        <Link to="/now" className="fan-link">
          {signin.fan.back}
        </Link>
      </div>
      {guest || changing ? (
        <section className="fan-card">
          <h2 className="Title-M">{guest ? copy.guestTitle : copy.newPassword}</h2>
          <p className="Body-M fan-muted">{guest ? copy.guestLead : mail ? copy.newPasswordLead : copy.newPasswordOpen}</p>
          <SaveForm mail={mail} onSaved={() => setChanging(false)} />
        </section>
      ) : (
        <section className="fan-card">
          <p className="Label fan-eyebrow">{copy.email}</p>
          <p className="Title-M">{account.email}</p>
          <p className="Label fan-eyebrow">{copy.ways}</p>
          <div className="fan-row">
            {account.password && <Chip>{copy.way.password}</Chip>}
            {mail && <Chip>{copy.way.code}</Chip>}
            {account.social.map((p) => (
              <Chip key={p}>{signin.providers[p]}</Chip>
            ))}
          </div>
          <button type="button" className="signin__link" onClick={() => setChanging(true)}>
            {copy.newPassword}
          </button>
        </section>
      )}
      {guest && leaving ? (
        <section className="fan-card">
          <p className="Body-M">{copy.signOutGuestNote}</p>
          <Button kind="secondary" icon={false} disabled={signOut.isPending} onClick={() => signOut.mutate()}>
            {copy.signOutGuest}
          </Button>
          <button type="button" className="signin__link" onClick={() => setLeaving(false)}>
            {copy.cancel}
          </button>
        </section>
      ) : (
        <Button kind="secondary" icon={false} disabled={signOut.isPending} onClick={() => (guest ? setLeaving(true) : signOut.mutate())}>
          {copy.signOut}
        </Button>
      )}
      <Refusal error={signOut.error} />
    </div>
  )
}

/** The same two steps for a first password and for a new one: the code proves the address. Without email there is one step. */
function SaveForm({ mail, onSaved }: { mail: boolean; onSaved: () => void }) {
  const send = useSendCode()
  const save = useSaveAccount()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const sendCode = () => send.mutate({ email, purpose: 'fan_sign_up' }, { onSuccess: () => save.reset() })
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (mail) sendCode()
    else save.mutate({ email, password }, { onSuccess: onSaved })
  }
  if (send.data) {
    const { challengeId } = send.data
    return (
      <CodeStep
        surface="night"
        email={email}
        sent={send.data}
        pending={save.isPending}
        error={save.error ?? send.error}
        onCode={(code) => save.mutate({ challengeId, code, password }, { onSuccess: onSaved })}
        onAgain={sendCode}
        onChange={() => send.reset()}
      />
    )
  }
  return (
    <form className="signin" onSubmit={submit}>
      <Field label={signin.fan.email}>
        <input className="fan-input" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Field label={signin.fan.password} hint={signin.register.passwordHint}>
        <input className="fan-input" type="password" required minLength={10} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </Field>
      <Refusal error={send.error ?? save.error} />
      <Button type="submit" block disabled={send.isPending || save.isPending}>
        {copy.save}
      </Button>
    </form>
  )
}
