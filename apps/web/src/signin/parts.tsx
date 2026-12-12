// The pieces both sign-in surfaces share: the code step, the demo's mailbox and its stand-in for
// Google and Apple. `surface` picks the night (fans) or the paper (staff) look.
import type { SendCodeResponse, SocialProvider } from '@sidequest/contracts'
import { Link } from '@tanstack/react-router'
import { useState, type FormEvent, type ReactNode } from 'react'
import { apiMode } from '@/api/client'
import { DEMO_SOCIAL, type DemoMail } from '@/api/mock/mailbox'
import { signin as copy } from '@/copy/signin'
import { Avatar, Button } from '@/ds'
import { useDemoMails } from './data'
import './signin.css'

export type Surface = 'night' | 'paper'
const INPUT = { night: 'fan-input', paper: 'console__input' }

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="signin__field">
      <span className="Title-S">{label}</span>
      {children}
      {hint && <span className="Caption signin__quiet">{hint}</span>}
    </label>
  )
}

export function Refusal({ error }: { error: Error | null }) {
  return error ? (
    <p className="Body-S signin__refusal" role="alert">
      {error.message}
    </p>
  ) : null
}

/** The code arrived by email: type it, or ask for another one. Six digits send themselves. */
export function CodeStep({ surface, email, sent, pending, error, onCode, onAgain, onChange }: {
  surface: Surface
  email: string
  sent: SendCodeResponse
  pending: boolean
  error: Error | null
  onCode: (code: string) => void
  onAgain: () => void
  onChange?: () => void
}) {
  const [code, setCode] = useState('')
  const type = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 6)
    setCode(digits)
    if (digits.length === 6 && !pending) onCode(digits)
  }
  const submit = (event: FormEvent) => {
    event.preventDefault()
    onCode(code)
  }
  return (
    <form className="signin" onSubmit={submit}>
      <h1 className="Display-L">{copy.code.title}</h1>
      <p className="Body-M signin__quiet">{copy.code.sentTo(email, sent.minutes)}</p>
      <Field label={copy.code.label}>
        <input className={`${INPUT[surface]} signin__code`} inputMode="numeric" autoComplete="one-time-code" autoFocus value={code} onChange={(e) => type(e.target.value)} placeholder="000000" />
      </Field>
      <Refusal error={error} />
      <Button type="submit" kind={surface === 'paper' ? 'ink' : 'primary'} block disabled={code.length !== 6 || pending}>
        {copy.code.submit}
      </Button>
      <DemoInbox key={sent.challengeId} email={email} onCode={type} />
      <div className="signin__links">
        <button type="button" className="signin__link" onClick={onAgain}>
          {copy.code.again}
        </button>
        {onChange && (
          <button type="button" className="signin__link" onClick={onChange}>
            {copy.code.change}
          </button>
        )}
      </div>
    </form>
  )
}

/** Where the message would be: the newest one for this address. Only the demo has it. */
function DemoInbox({ email, onCode }: { email: string; onCode: (code: string) => void }) {
  const mails = useDemoMails()
  if (apiMode !== 'mock') return null
  const mail = mails.find((m) => m.to === email.trim().toLowerCase() && m.code)
  return (
    <section className="signin__mail" aria-label={copy.demo.label}>
      <p className="Label signin__eyebrow">{copy.demo.label}</p>
      {mail ? <MailCard mail={mail} onCode={onCode} /> : <p className="Body-S">{copy.demo.none}</p>}
      <p className="Caption signin__quiet">{copy.demo.note}</p>
    </section>
  )
}

export function MailCard({ mail, onCode }: { mail: DemoMail; onCode?: (code: string) => void }) {
  return (
    <article className="signin__letter">
      <p className="Title-S">{mail.subject}</p>
      <p className="Caption signin__quiet">{copy.demo.to(mail.to)}</p>
      <p className="Body-S">{mail.text}</p>
      {mail.code && onCode && (
        <Button kind="secondary" icon={false} onClick={() => onCode(mail.code!)}>
          {copy.demo.use(mail.code)}
        </Button>
      )}
      {mail.link && (
        <Link to={mail.link} className="signin__link">
          {copy.demo.openLink}
        </Link>
      )}
    </article>
  )
}

export function SocialButtons({ providers, onPick }: { providers: SocialProvider[]; onPick: (provider: SocialProvider, credential: string) => void }) {
  const [asking, setAsking] = useState<SocialProvider | null>(null)
  if (asking) {
    return (
      <section className="signin__mail">
        <p className="Title-S">{copy.demo.socialTitle(asking)}</p>
        <p className="Body-S signin__quiet">{copy.demo.socialLead(asking)}</p>
        {DEMO_SOCIAL.map((p) => (
          <button key={p.email} type="button" className="signin__person" onClick={() => onPick(asking, p.email)}>
            <Avatar initials={p.name.slice(0, 2)} color="violet" label={p.name} />
            <span>
              <span className="Title-S">{p.name}</span>
              <br />
              <span className="Caption signin__quiet">{p.email}</span>
            </span>
          </button>
        ))}
        <button type="button" className="signin__link" onClick={() => setAsking(null)}>
          {copy.demo.close}
        </button>
      </section>
    )
  }
  return (
    <div className="signin__social">
      {providers.map((p) => (
        <button key={p} type="button" className="signin__provider Title-S" onClick={() => setAsking(p)}>
          {copy.fan.with(p)}
        </button>
      ))}
    </div>
  )
}
