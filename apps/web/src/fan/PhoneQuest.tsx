// The quests that use the rest of the phone: what each one opens or shows on its page.
import type { QuestAction, QuestView } from '@sidequest/contracts'
import { Link } from '@tanstack/react-router'
import { useEffect, useState, type FC } from 'react'
import { genreName, sentence } from '@/copy/journey'
import { phone as copy } from '@/copy/phone'
import { Button, Chip, Icon } from '@/ds'
import { useJourney } from '@/journey/data'
import { downloadCalendar } from './calendar'
import { useFestival, useMe, useMySchedule } from './data'
import '@/fan/phone.css'

/** `finish` completes the quest; `busy` while it does. */
type PanelProps = { quest: QuestView; finish: () => void; busy: boolean }

/** These only open another app: the quest keeps its own proof (a QR, or "I did it"). */
export const opensOnly = (action: QuestAction | undefined) => action === 'map' || action === 'ride'

const PANELS: Record<QuestAction, FC<PanelProps>> = {
  map: MapPanel,
  ride: RidePanel,
  calendar: CalendarPanel,
  wallet: WalletPanel,
  music: MusicPanel,
  cashless: CashlessPanel,
  share: SharePanel,
}

export function PhonePanel({ action, ...props }: PanelProps & { action: QuestAction }) {
  const Panel = PANELS[action]
  return (
    <div className="fan-card">
      <Panel {...props} />
    </div>
  )
}

const isApple = () => /iPhone|iPad|Macintosh/.test(navigator.userAgent)

function MapPanel({ quest }: PanelProps) {
  if (quest.location.kind !== 'city') return null
  const to = encodeURIComponent(quest.location.address)
  const href = isApple() ? `https://maps.apple.com/?daddr=${to}` : `https://www.google.com/maps/dir/?api=1&destination=${to}`
  return (
    <>
      <p className="Title-S">{quest.location.address}</p>
      <a className="phone-out" href={href} target="_blank" rel="noreferrer">
        <Icon name="map" size={20} /> {copy.map.open}
      </a>
      <p className="Caption fan-muted">{copy.map.note}</p>
    </>
  )
}

function RidePanel(_: PanelProps) {
  return (
    <>
      <p className="Title-S">{copy.ride.title}</p>
      <ul className="phone-list">
        {copy.ride.riders.map((r) => (
          <li key={r.name}>
            <span className="Body-Strong">{r.name}</span>
            <span className="Body-S fan-muted">{copy.ride.leaves(r.to, r.at)}</span>
          </li>
        ))}
      </ul>
      <p className="Caption fan-muted">{copy.ride.demo}</p>
      <a className="phone-out" href="https://m.uber.com/ul/?action=setPickup&pickup=my_location" target="_blank" rel="noreferrer">
        <Icon name="users" size={20} /> {copy.ride.open}
      </a>
      <p className="Body-S">{copy.ride.note}</p>
    </>
  )
}

function CalendarPanel({ finish, busy }: PanelProps) {
  const festival = useFestival().data
  const mine = useMySchedule().data
  if (!festival || !mine) return null
  const events = festival.concerts
    .filter((c) => mine.concertIds.includes(c.id))
    .map((c) => ({
      id: c.id,
      title: copy.calendar.event(festival.artists.find((a) => a.id === c.artistId)?.name ?? c.artistId),
      place: `${festival.stages.find((s) => s.id === c.stageId)?.name ?? c.stageId}, ${festival.name}`,
      start: c.start,
      end: c.end,
    }))
  if (events.length === 0) {
    return (
      <>
        <p className="Body-M">{copy.calendar.none}</p>
        <Link to="/schedule" className="fan-link">
          {copy.calendar.pick}
        </Link>
      </>
    )
  }
  return (
    <>
      <Button
        icon="calendar"
        disabled={busy}
        onClick={() => {
          downloadCalendar(events)
          finish()
        }}
      >
        {copy.calendar.add(events.length)}
      </Button>
      <p className="Caption fan-muted">{copy.calendar.note}</p>
    </>
  )
}

function WalletPanel({ quest, finish, busy }: PanelProps) {
  const me = useMe().data
  const added = busy || quest.status === 'completed'
  return (
    <>
      <div className={added ? 'phone-pass phone-pass--in' : 'phone-pass'}>
        <div className="fan-between">
          <span className="Title-M">{copy.wallet.title}</span>
          <span className="Body-S">{copy.wallet.fan}</span>
        </div>
        <p className="phone-pass__name">{me?.nickname}</p>
        <p className="Title-S">
          {me?.points ?? 0} {copy.wallet.points}
        </p>
      </div>
      <Button icon="plus" disabled={added} onClick={finish}>
        {added ? copy.wallet.added : copy.wallet.add}
      </Button>
      <p className="Caption fan-muted">{copy.wallet.note}</p>
    </>
  )
}

function MusicPanel({ finish, busy }: PanelProps) {
  const festival = useFestival().data
  const road = useJourney().data
  const mine = useMySchedule().data
  const [step, setStep] = useState<'idle' | 'reading' | 'done'>('idle')
  useEffect(() => {
    if (step !== 'reading') return undefined
    const timer = setTimeout(() => setStep('done'), 1200)
    return () => clearTimeout(timer)
  }, [step])
  if (!festival || !road || !mine) return null
  const inSchedule = new Set(festival.concerts.filter((c) => mine.concertIds.includes(c.id)).map((c) => c.artistId))
  const matches = festival.artists
    .filter((a) => !inSchedule.has(a.id))
    .map((a) => ({ ...a, shared: a.genres.filter((g) => road.taste.cameFor.includes(g)) }))
    .filter((a) => a.shared.length > 0)
    .sort((a, b) => b.shared.length - a.shared.length)
    .slice(0, 3)
  return (
    <>
      {step === 'done' ? (
        <>
          <p className="Title-S">{copy.music.title}</p>
          {matches.length === 0 && <p className="Body-M">{copy.music.none}</p>}
          <ul className="phone-list">
            {matches.map((a) => (
              <li key={a.id}>
                <span className="Body-Strong">{a.name}</span>
                <span className="Body-S fan-muted">{copy.music.because(sentence(a.shared.map(genreName)))}</span>
              </li>
            ))}
          </ul>
          <Button icon="check" disabled={busy} onClick={finish}>
            {copy.music.follow}
          </Button>
        </>
      ) : (
        <Button icon="music" disabled={step === 'reading'} onClick={() => setStep('reading')}>
          {step === 'reading' ? copy.music.reading : copy.music.connect}
        </Button>
      )}
      <p className="Caption fan-muted">{copy.music.note}</p>
    </>
  )
}

function CashlessPanel({ quest, finish, busy }: PanelProps) {
  const paid = busy || quest.status === 'completed'
  return (
    <>
      <div className="fan-between">
        <span className="Title-S">{copy.cashless.title}</span>
        <Chip kind={paid ? 'selected' : 'default'}>{copy.cashless.balance(paid ? 62 : 80)}</Chip>
      </div>
      {paid ? (
        <p className="Body-M">{copy.cashless.paid}</p>
      ) : (
        <Button icon="zap" onClick={finish}>
          {copy.cashless.pay}
        </Button>
      )}
      <p className="Caption fan-muted">{copy.cashless.note}</p>
    </>
  )
}

function SharePanel({ finish, busy }: PanelProps) {
  const [line, setLine] = useState<string>(copy.share.line)
  const [copied, setCopied] = useState(false)
  const share = async () => {
    const text = line.trim()
    try {
      if (navigator.share) await navigator.share({ text })
      else {
        await navigator.clipboard.writeText(text)
        setCopied(true)
      }
      finish()
    } catch {
      // The fan closed the share sheet: nothing was posted, the quest stays open.
    }
  }
  return (
    <>
      <label className="fan-stack" style={{ gap: 'var(--space-8)' }}>
        <span className="Body-S fan-muted">{copy.share.edit}</span>
        <textarea className="fan-input phone-words" rows={3} maxLength={240} value={line} onChange={(e) => setLine(e.target.value)} />
      </label>
      <Button icon="send" disabled={busy || !line.trim()} onClick={() => void share()}>
        {copy.share.go}
      </Button>
      {copied && <p className="Body-S">{copy.share.copied}</p>}
    </>
  )
}
