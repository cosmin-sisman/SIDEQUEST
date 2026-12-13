// The big screen's join panel (demo minute 0:00): a QR to /join, readable from across the room,
// with the festival name, its clock and the live count of fans who joined.
import { useMemo, useState, type FormEvent } from 'react'
import { encode } from 'uqr'
import { apiMode } from '@/api/client'
import { useClock, useFestival, useOverview } from '@/console/api'
import { formatDayTime } from '@/console/time'
import { screenCopy as copy } from '@/copy/screen'
import { Button } from '@/ds'
import { getStaffKey, setStaffKey } from '@/session'
import { fanUrl } from '@/surface'
import '@/console/console.css'
import './screen.css'

export function JoinQr() {
  const joinUrl = fanUrl('/join')
  const festival = useFestival()
  const [organizer, setOrganizer] = useState(() => getStaffKey('organizer') !== null)

  return (
    <section className="screen" aria-label={copy.scan}>
      <div className="screen__qr">
        <QrCode text={joinUrl} />
        <p className="Body-Strong screen__url">
          <span className="screen__muted">{copy.orOpen} </span>
          {joinUrl.replace(/^https?:\/\//, '')}
        </p>
        {apiMode === 'mock' && <p className="Body-M screen__muted">{copy.mockNote}</p>}
      </div>
      <div className="screen__side">
        <p className="Label screen__muted">{copy.scan}</p>
        <h1 className="screen__title">{festival.data?.name ?? ' '}</h1>
        {organizer ? (
          <LiveNumbers timeZone={festival.data?.timezone ?? 'UTC'} />
        ) : (
          <Unlock onDone={() => setOrganizer(true)} />
        )}
      </div>
    </section>
  )
}

/** The festival clock and the fans joined so far: both are organizer reads. */
function LiveNumbers({ timeZone }: { timeZone: string }) {
  const clock = useClock()
  const overview = useOverview()
  const joined = overview.data?.fansJoined
  return (
    <>
      <p className="screen__clock">{clock.data ? formatDayTime(clock.data.festivalTime, timeZone) : ' '}</p>
      <p className="screen__count">
        <span className="screen__countValue">{joined ?? '–'}</span>
        <span className="Title-M">{copy.joined(joined ?? 0)}</span>
      </p>
    </>
  )
}

function Unlock({ onDone }: { onDone: () => void }) {
  const [key, setKey] = useState('')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!key.trim()) return
    setStaffKey('organizer', key.trim())
    onDone()
  }
  return (
    <form className="screen__unlock" onSubmit={submit}>
      <label className="Body-S screen__muted">
        {copy.unlock}
        <input className="console__input" type="password" value={key} onChange={(e) => setKey(e.target.value)} />
      </label>
      <Button kind="ink" icon={false} type="submit">
        {copy.unlockSubmit}
      </Button>
    </form>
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
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={copy.scanAlt} shapeRendering="crispEdges" className="screen__svg">
      <rect width={size} height={size} fill="#ffffff" />
      <path d={path} fill="var(--color-paper-ink)" />
    </svg>
  )
}
