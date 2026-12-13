import { LEVEL } from '@sidequest/domain'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { useAccept, useInvitation } from '@/console/access'
import { useEnter } from '@/console/Account'
import { WriteError } from '@/console/StaffFrame'
import { access, levelNames, roleNames } from '@/copy/access'
import { signin } from '@/copy/signin'
import { Button } from '@/ds'
import { useSignInOptions } from '@/signin/data'
import { Field } from '@/signin/parts'
import '@/console/access.css'
import '@/console/console.css'

const copy = access.invite

/** An invitation link: what it gives, and the account to set up. It works once; afterwards a code opens the door. */
export const Route = createFileRoute('/_staff/invite/$token')({ component: InviteScreen })

function InviteScreen() {
  const { token } = Route.useParams()
  const preview = useInvitation(token)
  const accept = useAccept()
  const enter = useEnter()
  const [name, setName] = useState<string>()
  const [agreed, setAgreed] = useState(false)
  const [password, setPassword] = useState('')
  const options = useSignInOptions().data
  if (preview.isPending || !options) return <p className="Body-M console__muted">{access.loading}</p>
  if (!preview.data) return <h1 className="Title-M">{copy.unknown}</h1>
  const { invitation, festivalName, scopeName } = preview.data
  const { role } = invitation.membership
  const where = scopeName && festivalName ? `${scopeName} at ${festivalName}` : (festivalName ?? levelNames[LEVEL[role]])
  const submit = (event: FormEvent) => {
    event.preventDefault()
    accept.mutate({ token, name: name ?? invitation.name, ...(options.mail ? {} : { password }) }, { onSuccess: (done) => void enter(done.token) })
  }
  return (
    <div className="console">
      <div>
        <h1 className="Display-L">{signin.invite.title(invitation.name)}</h1>
        <p className="Body-M">{copy.body(invitation.invitedBy, roleNames[role], where)}</p>
      </div>
      {invitation.status === 'open' ? (
        <form className="signin" onSubmit={submit}>
          <h2 className="Title-M">{signin.invite.setUp}</h2>
          <Field label={signin.invite.name}>
            <input className="console__input access__text" required minLength={2} maxLength={40} autoComplete="name" value={name ?? invitation.name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label={signin.staff.email}>
            <input className="console__input access__text" value={invitation.emailMasked} readOnly />
          </Field>
          {!options.mail && (
            <Field label={signin.fan.password} hint={signin.register.passwordHint}>
              <input className="console__input access__text" type="password" required minLength={10} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </Field>
          )}
          <label className="signin__rule Body-M">
            <input type="checkbox" required checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
            {signin.invite.rules}
          </label>
          <Button kind="ink" type="submit" block disabled={accept.isPending || !agreed}>
            {signin.invite.submit}
          </Button>
          <p className="Body-S console__muted">{options.mail ? signin.invite.next : signin.invite.nextPassword}</p>
        </form>
      ) : (
        <>
          <p className="Title-S">{copy.closed[invitation.status]}</p>
          <Link to="/signin" className="Title-S console__hublink">
            {signin.staff.title}
          </Link>
        </>
      )}
      <WriteError error={accept.error} />
    </div>
  )
}
