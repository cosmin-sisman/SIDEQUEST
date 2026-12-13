import { JoinResponse, SocialProvider } from '@sidequest/contracts'
import { useMutation } from '@tanstack/react-query'
import { createFileRoute, Link, redirect, useRouter } from '@tanstack/react-router'
import { useMemo, useState, type FormEvent } from 'react'
import { z } from 'zod'
import { api, ApiError } from '@/api/client'
import { adminCopy } from '@/copy/admin'
import { errorText, fan as copy } from '@/copy/fan'
import { signin } from '@/copy/signin'
import { Button, Chip, Logo } from '@/ds'
import { useFestival } from '@/fan/data'
import '@/fan/fan.css'
import { getFan } from '@/session'
import { nextOf, useEnterFan, useFanSocial, useOpenRegister, useRegister, useSendCode, useSignInOptions } from '@/signin/data'
import { CodeStep, Field } from '@/signin/parts'

/** What the social step of the sign-in page handed over. */
const handedOver = (state: unknown) => state as { credential?: string; name?: string }

export const Route = createFileRoute('/_bare/join')({
  validateSearch: (search: Record<string, unknown>): { next?: string; with?: 'email' | SocialProvider } => {
    const way = z.enum(['email', ...SocialProvider.options]).safeParse(search.with)
    return { ...nextOf(search), ...(way.success ? { with: way.data } : {}) }
  },
  beforeLoad: ({ search, location }) => {
    if (getFan()) throw redirect({ href: search.next ?? '/now', replace: true })
    // A social step that was lost (a reload) starts over from the sign-in page.
    const { next, with: way } = search
    if (way && way !== 'email' && !handedOver(location.state).credential) throw redirect({ to: '/login', search: next ? { next } : {}, replace: true })
  },
  component: JoinScreen,
})

function JoinScreen() {
  const { next, with: way } = Route.useSearch()
  const router = useRouter()
  const enter = useEnterFan(next)
  const [handed] = useState(() => handedOver(router.state.location.state))
  const provider = way && way !== 'email' ? way : undefined
  const festival = useFestival()
  const [nickname, setNickname] = useState(handed.name ?? '')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [genres, setGenres] = useState<string[]>([])
  const [artistIds, setArtistIds] = useState<string[]>([])
  const [isAdult, setIsAdult] = useState(false)
  const [consent, setConsent] = useState(false)

  const allGenres = useMemo(
    () => [...new Set((festival.data?.artists ?? []).flatMap((a) => a.genres))].sort(),
    [festival.data],
  )
  const toggle = (list: string[], set: (v: string[]) => void, id: string) =>
    set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id])

  const profile = { nickname: nickname.trim(), genres, artistIds, isAdult }
  const asGuest = useMutation({ mutationFn: () => api.post('/api/users', profile, JoinResponse), onSuccess: enter })
  const social = useFanSocial()
  const send = useSendCode()
  const register = useRegister()
  const open = useOpenRegister()
  const options = useSignInOptions().data
  const sendCode = () => send.mutate({ email, purpose: 'fan_sign_up' }, { onSuccess: () => register.reset() })

  const named = nickname.trim().length >= 2 && nickname.trim().length <= 20
  const valid = named && consent && (way !== 'email' || (email.includes('@') && password.length >= 10))
  const pending = asGuest.isPending || social.isPending || send.isPending || open.isPending || (way === 'email' && !options)
  const error = asGuest.error ?? social.error ?? send.error ?? open.error
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!valid) return
    if (way === 'email') return options?.mail ? sendCode() : open.mutate({ email, password, join: profile }, { onSuccess: enter })
    if (!provider) return asGuest.mutate()
    social.mutate({ provider, credential: handed.credential ?? '', join: profile }, { onSuccess: (answer) => answer.status === 'in' && enter(answer) })
  }

  if (send.data) {
    return (
      <CodeStep
        surface="night"
        email={email}
        sent={send.data}
        pending={register.isPending}
        error={register.error ?? send.error}
        onCode={(code) => register.mutate({ challengeId: send.data.challengeId, code, password, join: profile }, { onSuccess: enter })}
        onAgain={sendCode}
        onChange={() => send.reset()}
      />
    )
  }
  return (
    <form className="fan-stack" onSubmit={submit}>
      <div className="fan-between">
        <Logo />
        <Link to="/login" search={next ? { next } : {}} className="fan-link">
          {signin.register.haveAccount}
        </Link>
      </div>
      <h1 className="Display-XL">{way ? signin.register.title : copy.join.title}</h1>
      <p className="Body-M fan-muted">{provider ? signin.register.from(provider) : way ? signin.register.lead : copy.join.lead}</p>

      <section className="fan-section">
        <p className="Label fan-eyebrow">{copy.join.step(1)}</p>
        {way === 'email' && (
          <>
            <Field label={signin.fan.email}>
              <input className="fan-input" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
            <Field label={signin.fan.password} hint={signin.register.passwordHint}>
              <input className="fan-input" type="password" required minLength={10} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </Field>
          </>
        )}
        <label className="fan-stack" style={{ gap: 'var(--space-8)' }}>
          <span className="Title-S">{copy.join.nickname}</span>
          <input
            className="fan-input"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            maxLength={20}
            autoComplete="nickname"
            placeholder="Mara"
          />
          <span className="Caption fan-muted">{copy.join.nicknameHint}</span>
        </label>
      </section>

      <section className="fan-section">
        <p className="Label fan-eyebrow">{copy.join.step(2)}</p>
        <h2 className="Title-S">{copy.join.genres}</h2>
        <div className="fan-row">
          {allGenres.map((genre) => (
            <Chip
              key={genre}
              kind={genres.includes(genre) ? 'selected' : 'default'}
              icon={genres.includes(genre) ? 'check' : 'plus'}
              onClick={() => toggle(genres, setGenres, genre)}
            >
              {genre}
            </Chip>
          ))}
        </div>
        <h2 className="Title-S">{copy.join.artists}</h2>
        <div className="fan-row">
          {(festival.data?.artists ?? []).map((artist) => (
            <Chip
              key={artist.id}
              kind={artistIds.includes(artist.id) ? 'selected' : 'default'}
              icon={artistIds.includes(artist.id) ? 'check' : 'plus'}
              onClick={() => toggle(artistIds, setArtistIds, artist.id)}
            >
              {artist.name}
            </Chip>
          ))}
        </div>
      </section>

      <section className="fan-section">
        <p className="Label fan-eyebrow">{copy.join.step(3)}</p>
        <label className="fan-check Body-M">
          <input type="checkbox" checked={isAdult} onChange={(e) => setIsAdult(e.target.checked)} />
          {copy.join.adult}
        </label>
        <label className="fan-check Body-M">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          {copy.join.consent}
        </label>
      </section>

      {error && (
        <p className="Body-S fan-note fan-note--error" role="alert">
          {error instanceof ApiError ? error.message || errorText(error.code) : errorText(undefined)}
        </p>
      )}
      <Button type="submit" block disabled={!valid || pending}>
        {way ? signin.register.submit : next?.startsWith('/c/') ? copy.join.submitFromQr : copy.join.submit}
      </Button>
      {!way && (
        <p className="Body-S fan-muted">
          {signin.register.guestHint}{' '}
          <Link to="/join" search={{ ...(next ? { next } : {}), with: 'email' }} className="fan-link">
            {signin.register.upgrade}
          </Link>
        </p>
      )}
      <Link to="/admin" className="Caption fan-staff">
        {adminCopy.joinLink}
      </Link>
    </form>
  )
}
