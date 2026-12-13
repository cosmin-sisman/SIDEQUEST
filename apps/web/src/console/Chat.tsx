import type { BrandMessage } from '@sidequest/contracts'
import { useState, type FormEvent } from 'react'
import { brandAdmin } from '@/copy/brand'
import { Button } from '@/ds'
import { useSendMessage } from './partners'
import { WriteError } from './StaffFrame'

const copy = brandAdmin.messages

/** One conversation per brand; `side` is who is reading it. */
export function Chat({ brandId, messages, side, canWrite }: { brandId: string; messages: BrandMessage[]; side: BrandMessage['from']; canWrite: boolean }) {
  const send = useSendMessage(brandId, side === 'brand' ? 'brand' : 'organizer')
  const [text, setText] = useState('')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (text.trim()) send.mutate(text.trim(), { onSuccess: () => setText('') })
  }
  return (
    <div className="chat">
      {messages.length === 0 && <p className="Body-M console__muted">{copy.none}</p>}
      {messages.map((m) => (
        <div key={m.id} className={`chat__line${m.from === side ? ' chat__line--mine' : ''}`}>
          <p className="Caption">{m.who}</p>
          <p className="Body-M">{m.text}</p>
        </div>
      ))}
      {canWrite && (
        <form className="access__row" onSubmit={submit}>
          <input className="console__input access__text access__grow" maxLength={500} placeholder={copy.write} aria-label={copy.write} value={text} onChange={(e) => setText(e.target.value)} />
          <Button kind="ink" icon={false} type="submit" disabled={send.isPending || !text.trim()}>
            {copy.send}
          </Button>
        </form>
      )}
      <WriteError error={send.error} />
    </div>
  )
}
