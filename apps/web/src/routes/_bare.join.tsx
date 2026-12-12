import { JoinResponse } from '@sidequest/contracts'
import { useMutation } from '@tanstack/react-query'
import { createFileRoute, Link, redirect, useRouter } from '@tanstack/react-router'
import { useMemo, useState, type FormEvent } from 'react'
import { api, ApiError } from '@/api/client'
import { adminCopy } from '@/copy/admin'
import { errorText, fan as copy } from '@/copy/fan'
import { Button, Chip, Logo } from '@/ds'
import { useFestival } from '@/fan/data'
import '@/fan/fan.css'
import { getFan, setFan } from '@/session'

/** Only a path inside the app, such as `/c/<token>` from the QR landing. */
const safeNext = (value: unknown) =>
  typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value : undefined

export const Route = createFileRoute('/_bare/join')({
  validateSearch: (search: Record<string, unknown>): { next?: string } => {
    const next = safeNext(search.next)
    return next ? { next } : {}
  },
  beforeLoad: ({ search }) => {
    if (getFan()) throw redirect({ href: search.next ?? '/now', replace: true })
  },
  component: JoinScreen,
})

function JoinScreen() {
  const { next } = Route.useSearch()
  const router = useRouter()
  const festival = useFestival()
  const [nickname, setNickname] = useState('')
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

  const join = useMutation({
    mutationFn: () =>
      api.post('/api/users', { nickname: nickname.trim(), genres, artistIds, isAdult }, JoinResponse),
    onSuccess: (joined) => {
      setFan({ id: joined.fan.id, nickname: joined.fan.nickname, token: joined.token })
      router.history.replace(next ?? '/now')
    },
  })

  const valid = nickname.trim().length >= 2 && nickname.trim().length <= 20 && consent
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (valid) join.mutate()
  }

  return (
    <form className="fan-stack" onSubmit={submit}>
      <Logo />
      <h1 className="Display-XL">{copy.join.title}</h1>
      <p className="Body-M fan-muted">{copy.join.lead}</p>

      <section className="fan-section">
        <p className="Label fan-eyebrow">{copy.join.step(1)}</p>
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

      {join.error && (
        <p className="Body-S fan-note fan-note--error" role="alert">
          {join.error instanceof ApiError ? join.error.message || errorText(join.error.code) : errorText(undefined)}
        </p>
      )}
      <Button type="submit" block disabled={!valid || join.isPending}>
        {next?.startsWith('/c/') ? copy.join.submitFromQr : copy.join.submit}
      </Button>
      <Link to="/admin" className="Caption fan-staff">
        {adminCopy.joinLink}
      </Link>
    </form>
  )
}
