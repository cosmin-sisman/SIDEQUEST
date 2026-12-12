import type { SocialProvider } from '@sidequest/contracts'
import { createFileRoute, Link, redirect, useRouter } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { adminCopy } from '@/copy/admin'
import { signin } from '@/copy/signin'
import { Button, Logo } from '@/ds'
import '@/fan/fan.css'
import { getFan } from '@/session'
import { nextOf, useEnterFan, useFanCode, useFanPassword, useFanSocial, useSendCode, useSignInOptions } from '@/signin/data'
import { CodeStep, Field, Refusal, SocialButtons } from '@/signin/parts'

const copy = signin.fan

/** The fan's way back in: social, password, or a code by email. */
export const Route = createFileRoute('/_bare/login')({
  validateSearch: nextOf,
  beforeLoad: ({ search }) => {
    if (getFan()) throw redirect({ href: search.next ?? '/now', replace: true })
  },
  component: LoginScreen,
})

function LoginScreen() {
  const { next } = Route.useSearch()
  const router = useRouter()
  const options = useSignInOptions().data
  const enter = useEnterFan(next)
  const byPassword = useFanPassword()
  const bySocial = useFanSocial()
  const byCode = useFanCode()
  const send = useSendCode()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [codeOnly, setCodeOnly] = useState(false)

  const sendCode = () => send.mutate({ email, purpose: 'fan_sign_in' }, { onSuccess: () => byCode.reset() })
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (codeOnly) sendCode()
    else byPassword.mutate({ email, password }, { onSuccess: enter })
  }
  const social = (provider: SocialProvider, credential: string) =>
    bySocial.mutate(
      { provider, credential },
      {
        onSuccess: (answer) => {
          if (answer.status === 'in') enter(answer)
          else void router.navigate({ to: '/join', search: { ...(next ? { next } : {}), with: provider }, state: { credential, name: answer.name } as never })
        },
      },
    )

  if (send.data) {
    return (
      <CodeStep
        surface="night"
        email={email}
        sent={send.data}
        pending={byCode.isPending}
        error={byCode.error ?? send.error}
        onCode={(code) => byCode.mutate({ challengeId: send.data.challengeId, code }, { onSuccess: enter })}
        onAgain={sendCode}
        onChange={() => send.reset()}
      />
    )
  }
  return (
    <div className="signin">
      <Logo />
      <h1 className="Display-XL">{codeOnly ? copy.codeTitle : copy.title}</h1>
      {!codeOnly && <p className="Body-M signin__quiet">{copy.lead}</p>}
      {!codeOnly && options && options.social.length > 0 && (
        <>
          <SocialButtons providers={options.social} onPick={social} />
          <Refusal error={bySocial.error} />
          <p className="Body-S signin__or">{copy.or}</p>
        </>
      )}
      <form className="signin" onSubmit={submit}>
        <Field label={copy.email}>
          <input className="fan-input" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        {!codeOnly && (
          <Field label={copy.password}>
            <input className="fan-input" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </Field>
        )}
        <Refusal error={codeOnly ? send.error : byPassword.error} />
        <Button type="submit" block disabled={byPassword.isPending || send.isPending}>
          {codeOnly ? copy.sendCode : copy.submit}
        </Button>
        {options?.mail && (
          <button type="button" className="signin__link" onClick={() => setCodeOnly(!codeOnly)}>
            {codeOnly ? copy.back : copy.codeInstead}
          </button>
        )}
      </form>
      <div className="signin__foot">
        <p className="Title-S">{copy.newHere}</p>
        {options?.mail && (
          <Button kind="secondary" block icon={false} onClick={() => void router.navigate({ to: '/join', search: { ...(next ? { next } : {}), with: 'email' } })}>
            {copy.create}
          </Button>
        )}
        <Link to="/join" search={next ? { next } : {}} className="signin__link">
          {copy.guest}
        </Link>
      </div>
      <Link to="/signin" className="Caption fan-staff">
        {adminCopy.joinLink}
      </Link>
    </div>
  )
}
