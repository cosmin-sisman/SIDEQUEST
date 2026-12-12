import { GetFestivalResponse, RedeemResponse, StationQrResponse } from '@sidequest/contracts'
import { useMutation, useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useMemo, useState, type CSSProperties, type FormEvent } from 'react'
import { encode } from 'uqr'
import { api, ApiError, apiMode } from '@/api/client'
import { station as copy } from '@/copy/station'
import { Button, Chip } from '@/ds'
import { clearStaffKey, getStaffKey, setStaffKey } from '@/session'

export const Route = createFileRoute('/_full/station/$stationId')({
  component: StationScreen,
})

/** The station asks for the current token every 5 s (§8, P0), so a new code shows within seconds. */
const REFRESH_MS = 5_000

/** The API wants the station's key (mock mode needs none), so the tablet asks for it once. */
function StationScreen() {
  const { stationId } = Route.useParams()
  const [hasKey, setHasKey] = useState(() => apiMode === 'mock' || getStaffKey('station') !== null)
  const [refused, setRefused] = useState(false)
  if (!hasKey) return <StationGate refused={refused} onDone={() => setHasKey(true)} />
  return (
    <Station
      stationId={stationId}
      onRefused={() => {
        clearStaffKey('station')
        setRefused(true)
        setHasKey(false)
      }}
    />
  )
}

function StationGate({ refused, onDone }: { refused: boolean; onDone: () => void }) {
  const [key, setKey] = useState('')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!key.trim()) return
    setStaffKey('station', key.trim())
    onDone()
  }
  return (
    <div style={{ ...styles.page, justifyContent: 'center', alignItems: 'center' }}>
      <form onSubmit={submit} style={{ ...styles.card, width: 'min(100%, 420px)' }}>
        <h1 className="Title-M">{copy.gate.title}</h1>
        <p className="Body-M">{copy.gate.body}</p>
        <label className="Label" htmlFor="station-key" style={styles.muted}>
          {copy.gate.label}
        </label>
        <input
          id="station-key"
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          autoComplete="off"
          autoFocus
          className="Body-M"
          style={styles.input}
        />
        <Button kind="ink" type="submit">
          {copy.gate.submit}
        </Button>
        {refused && (
          <p role="alert" className="Body-Strong" style={styles.error}>
            {copy.gate.refused}
          </p>
        )}
      </form>
    </div>
  )
}

const isRefusal = (error: unknown) =>
  error instanceof ApiError && (error.status === 401 || error.status === 403)

function Station({ stationId, onRefused }: { stationId: string; onRefused: () => void }) {
  const qr = useQuery({
    queryKey: ['station', stationId],
    queryFn: () => api.get(`/api/stations/${encodeURIComponent(stationId)}/qr`, StationQrResponse, { as: 'station' }),
    refetchInterval: REFRESH_MS,
    retry: (count, error) => !isRefusal(error) && !(error instanceof ApiError && error.code === 'not_found') && count < 2,
  })
  const wrongKey = isRefusal(qr.error)
  useEffect(() => {
    if (wrongKey) onRefused()
  }, [wrongKey, onRefused])
  const festival = useQuery({ queryKey: ['festival'], queryFn: () => api.get('/api/festival', GetFestivalResponse) })

  const stationName = festival.data?.stations.find((s) => s.id === stationId)?.name ?? stationId
  const questTitle = (questId: string) => festival.data?.quests.find((q) => q.id === questId)?.title ?? questId
  const timeZone = festival.data?.timezone ?? 'Europe/Bucharest'

  if (qr.error instanceof ApiError && qr.error.code === 'not_found') {
    return <Centered>{copy.notFound}</Centered>
  }
  if (!qr.data) return <Centered>{qr.isError ? copy.offline : copy.loading}</Centered>

  const data = qr.data
  const absoluteUrl = new URL(data.url, window.location.origin).href

  return (
    <div style={styles.page}>
      {qr.isError && (
        <p role="status" className="Body-Strong" style={styles.offline}>
          {copy.offline}
        </p>
      )}
      <section style={styles.qrPanel} aria-labelledby="station-title">
        <p className="Label" style={styles.muted}>
          {stationName}
        </p>
        <h1 id="station-title" className="Title-M">
          {data.questTitle ?? copy.noQuest}
        </h1>
        <p className="Body-M">{copy.scanPrompt}</p>
        <QrCode text={absoluteUrl} />
        <Countdown key={data.code} seconds={data.expiresInSec} />
        <div>
          <p className="Body-S" style={styles.muted}>
            {copy.codePrompt}
          </p>
          <p className="Display-L" style={styles.code} aria-label={`Code ${data.code.split('').join(' ')}`}>
            {data.code}
          </p>
        </div>
        {apiMode === 'mock' && (
          <a href={absoluteUrl} target="_blank" rel="noreferrer" className="Body-S" style={styles.mockLink}>
            {copy.mockLink}
          </a>
        )}
      </section>

      <div style={styles.side}>
        <section style={styles.card} aria-labelledby="recent-title">
          <h2 id="recent-title" className="Title-S">
            {copy.recentTitle}
          </h2>
          {data.recentCheckins.length === 0 ? (
            <p className="Body-S" style={styles.muted}>
              {copy.recentEmpty}
            </p>
          ) : (
            <ul style={styles.list}>
              {data.recentCheckins.map((c, i) => (
                <li key={`${c.festivalTime}-${i}`} style={styles.row}>
                  <span className="Body-S" style={styles.muted}>
                    {formatTime(c.festivalTime, timeZone)}
                  </span>
                  <span className="Body-M" style={{ flex: 1 }}>
                    {questTitle(c.questId)}
                  </span>
                  <span className="Body-Strong">{copy.recentPoints(c.pointsAwarded)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <RedeemForm />
      </div>
    </div>
  )
}

function RedeemForm() {
  const [code, setCode] = useState('')
  const redeem = useMutation({
    mutationFn: (value: string) => api.post('/api/redeem', { code: value }, RedeemResponse, { as: 'station' }),
  })

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const value = code.toUpperCase().replace(/[\s-]/g, '')
    if (value.length === 6) redeem.mutate(value)
  }

  return (
    <section style={styles.card} aria-labelledby="redeem-title">
      <h2 id="redeem-title" className="Title-S">
        {copy.redeemTitle}
      </h2>
      <form onSubmit={submit} style={styles.form}>
        <label className="Label" htmlFor="redeem-code" style={styles.muted}>
          {copy.redeemLabel}
        </label>
        <input
          id="redeem-code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder={copy.redeemPlaceholder}
          maxLength={8}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          className="Title-M"
          style={styles.input}
        />
        <Button kind="ink" type="submit" disabled={redeem.isPending} icon="check">
          {redeem.isPending ? copy.redeemBusy : copy.redeemButton}
        </Button>
      </form>
      <div role="status" aria-live="polite">
        {redeem.data && (
          <div style={styles.result}>
            <p className="Body-Strong">{copy.redeemOk(redeem.data.rewardName, redeem.data.nickname)}</p>
            <Chip kind="paper" icon={false}>
              {copy.redeemStock(redeem.data.stockLeft)}
            </Chip>
          </div>
        )}
        {redeem.error && <p className="Body-Strong" style={styles.error}>{redeemError(redeem.error)}</p>}
      </div>
    </section>
  )
}

function redeemError(error: Error): string {
  if (!(error instanceof ApiError)) return copy.redeemErrors.fallback
  if (error.code === 'code_used') return copy.redeemErrors.code_used(/\(([^)]+)\)/.exec(error.message)?.[1])
  if (error.code === 'not_found') return copy.redeemErrors.not_found
  return copy.redeemErrors.fallback
}

/** Counts down to the next code; the 5 s refresh brings the new one. */
function Countdown({ seconds }: { seconds: number }) {
  const [left, setLeft] = useState(seconds)
  useEffect(() => {
    const started = Date.now()
    const timer = setInterval(() => setLeft(Math.max(0, seconds - Math.floor((Date.now() - started) / 1000))), 250)
    return () => clearInterval(timer)
  }, [seconds])
  return (
    <p className="Label" style={styles.muted} aria-live="off">
      {copy.newCodeIn(left)}
    </p>
  )
}

/** The QR as SVG paths, from uqr's module matrix. */
function QrCode({ text }: { text: string }) {
  const { path, size } = useMemo(() => {
    const qr = encode(text, { ecc: 'M', border: 2 })
    let d = ''
    qr.data.forEach((row, y) =>
      row.forEach((dark, x) => {
        if (dark) d += `M${x} ${y}h1v1h-1z`
      }),
    )
    return { path: d, size: qr.size }
  }, [text])
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={copy.scanPrompt}
      shapeRendering="crispEdges"
      style={styles.qr}
    >
      <rect width={size} height={size} fill="#ffffff" />
      <path d={path} fill="var(--color-paper-ink)" />
    </svg>
  )
}

function Centered({ children }: { children: string }) {
  return (
    <div style={{ ...styles.page, justifyContent: 'center', alignItems: 'center' }}>
      <p className="Title-S">{children}</p>
    </div>
  )
}

function formatTime(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone }).format(new Date(iso))
}

const styles = {
  page: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 'var(--space-32)',
    padding: 'var(--space-32)',
    minHeight: '100dvh',
    color: 'var(--color-paper-ink)',
  },
  qrPanel: {
    flex: '1 1 420px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'var(--space-16)',
    textAlign: 'center',
    background: 'var(--color-paper-surface)',
    border: '1px solid var(--color-paper-line)',
    borderRadius: 'var(--radius-lg)',
    padding: 'var(--space-32)',
  },
  qr: { width: 'min(100%, 380px)', height: 'auto', display: 'block' },
  code: { fontFamily: 'var(--font-mono)', letterSpacing: '0.2em' },
  mockLink: { color: 'var(--color-accent-violet)', wordBreak: 'break-all' },
  side: { flex: '1 1 340px', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' },
  card: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-12)',
    background: 'var(--color-paper-surface)',
    border: '1px solid var(--color-paper-line)',
    borderRadius: 'var(--radius-lg)',
    padding: 'var(--space-24)',
  },
  list: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' },
  row: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 'var(--space-12)',
    paddingBottom: 'var(--space-8)',
    borderBottom: '1px solid var(--color-paper-line)',
  },
  form: { display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', alignItems: 'flex-start' },
  input: {
    width: '100%',
    fontFamily: 'var(--font-mono)',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    padding: 'var(--space-12) var(--space-16)',
    border: '1px solid var(--color-paper-line)',
    borderRadius: 'var(--radius-md)',
    background: 'var(--color-paper-bg)',
    color: 'var(--color-paper-ink)',
  },
  result: { display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', alignItems: 'flex-start' },
  error: { color: 'var(--color-status-full)' },
  offline: {
    width: '100%',
    padding: 'var(--space-12) var(--space-16)',
    borderRadius: 'var(--radius-md)',
    background: 'var(--color-status-busy)',
    color: 'var(--color-on-accent)',
  },
  muted: { color: 'var(--color-paper-muted)' },
} satisfies Record<string, CSSProperties>
