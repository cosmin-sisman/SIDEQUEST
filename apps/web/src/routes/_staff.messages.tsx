import type { Broadcast, BroadcastBoard, BroadcastDraft, BroadcastKind, Festival } from '@sidequest/contracts'
import { createFileRoute } from '@tanstack/react-router'
import { useRef, useState, type FormEvent } from 'react'
import { useCan } from '@/console/access'
import { useFestival } from '@/console/api'
import { JournalRow } from '@/console/Journal'
import { audienceKey, audienceName, audienceOf, useBoard, useDecide, useReach, useSend, useStop } from '@/console/messages'
import { Field, Switch } from '@/console/parts'
import { Panel, Pending, StaffFrame, WriteError } from '@/console/StaffFrame'
import { formatTime } from '@/console/time'
import { messagesCopy as copy } from '@/copy/notify'
import { Button, Chip, StatCard } from '@/ds'
import '@/console/messages.css'

/** The festival writes to its fans (F21, A08): suggestions, what partners ask for, the message itself, and how far each one got. */
export const Route = createFileRoute('/_staff/messages')({ component: MessagesScreen })

const EMPTY: BroadcastDraft = { kind: 'announcement', title: '', body: '', audience: { kind: 'all' }, questId: null, push: true, about: null }

function MessagesScreen() {
  const board = useBoard()
  const festival = useFestival().data
  return (
    <StaffFrame title={copy.title}>
      <p className="Body-M console__muted">{copy.lead}</p>
      {board.data && festival ? <Desk board={board.data} festival={festival} /> : <Pending error={board.error} />}
    </StaffFrame>
  )
}

function Desk({ board, festival }: { board: BroadcastBoard; festival: Festival }) {
  const can = useCan()
  const [draft, setDraft] = useState(EMPTY)
  const composer = useRef<HTMLDivElement>(null)
  const { fans, limits, suggestions, broadcasts } = board
  const waiting = broadcasts.filter((b) => b.status === 'waiting')
  const canWrite = can('notifications.create')
  return (
    <>
      {!board.on && <p className="Body-Strong">{copy.off}</p>}
      <div className="console__stats">
        <StatCard label={copy.reachable} value={String(fans.total)} delta={copy.simulated(fans.simulated)} />
        <StatCard label={copy.phones} value={String(fans.phones)} />
      </div>
      {canWrite && suggestions.length > 0 && (
        <Panel eyebrow={copy.suggestions}>
          <ul className="console__list">
            {suggestions.map((s) => (
              <li key={s.about} className="access__row">
                <span className="access__grow">
                  <span className="Title-S">{s.title}</span>
                  <br />
                  <span className="Body-S console__muted">{audienceName(festival, s.audience)}</span>
                </span>
                <Button
                  kind="ink"
                  icon={false}
                  onClick={() => {
                    setDraft(s)
                    composer.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                >
                  {copy.use}
                </Button>
              </li>
            ))}
          </ul>
        </Panel>
      )}
      {waiting.length > 0 && (
        <Panel eyebrow={copy.waiting}>
          <ul className="console__list">
            {waiting.map((b) => (
              <Ask key={b.id} broadcast={b} festival={festival} everyone={fans.total} canDecide={can('notifications.approve')} />
            ))}
          </ul>
        </Panel>
      )}
      {canWrite && (
        <div ref={composer}>
          {/* A suggestion starts the form over, with its second question closed. */}
          <Composer key={draft.about ?? 'own'} start={draft} festival={festival} rules={copy.rules(limits.pushPerDay, limits.quietFromHour, limits.quietToHour)} onSent={() => setDraft({ ...EMPTY })} />
        </div>
      )}
      <Journal broadcasts={broadcasts.filter((b) => b.status !== 'waiting')} festival={festival} canStop={can('notifications.edit')} />
    </>
  )
}

function Composer({ start, festival, rules, onSent }: { start: BroadcastDraft; festival: Festival; rules: string; onSent: () => void }) {
  const [draft, setDraft] = useState(start)
  const [sure, setSure] = useState(false)
  const reach = useReach(draft)
  const send = useSend()
  const r = reach.data
  const all = draft.audience.kind === 'all'
  // Anything edited after the first yes needs a new one.
  const set = (change: Partial<BroadcastDraft>) => {
    setDraft({ ...draft, ...change })
    setSure(false)
  }
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (all && !sure) return setSure(true)
    send.mutate(
      { ...draft, confirmAll: sure },
      {
        onSuccess: () => {
          setDraft(EMPTY)
          setSure(false)
          onSent()
        },
      },
    )
  }
  const notes = r && [
    ...(draft.push ? [copy.reachNotes.phones(r.phones)] : []),
    ...(r.simulated > 0 ? [copy.reachNotes.simulated(r.simulated)] : []),
    ...(r.turnedOff > 0 ? [copy.reachNotes.turnedOff(r.turnedOff)] : []),
    ...(r.overLimit > 0 ? [copy.reachNotes.overLimit(r.overLimit)] : []),
  ]
  return (
    <Panel eyebrow={copy.compose}>
      <form className="messages__compose" onSubmit={submit}>
        <div className="quest-editor__form">
          <Field label={copy.kind}>
            <select className="console__input" value={draft.kind} onChange={(e) => set({ kind: e.target.value as BroadcastKind })}>
              {(['announcement', 'schedule_change', 'safety'] as const).map((k) => (
                <option key={k} value={k}>
                  {copy.kinds[k]}
                </option>
              ))}
            </select>
          </Field>
          <Field label={copy.subject}>
            <input className="console__input" required minLength={3} maxLength={60} value={draft.title} onChange={(e) => set({ title: e.target.value })} />
          </Field>
          <Field label={copy.body}>
            <textarea className="console__input quest-editor__textarea" rows={2} maxLength={160} value={draft.body} onChange={(e) => set({ body: e.target.value })} />
          </Field>
          <Field label={copy.audience}>
            <select className="console__input" value={audienceKey(draft.audience)} onChange={(e) => set({ audience: audienceOf(e.target.value) })}>
              <option value="all">{copy.everyone}</option>
              <optgroup label={copy.groups.zones}>
                {festival.zones.map((z) => (
                  <option key={z.id} value={`zone:${z.id}`}>
                    {copy.inZone(z.name)}
                  </option>
                ))}
              </optgroup>
              <optgroup label={copy.groups.artists}>
                {festival.artists.map((a) => (
                  <option key={a.id} value={`artist_followers:${a.id}`}>
                    {copy.fansOf(a.name)}
                  </option>
                ))}
              </optgroup>
            </select>
          </Field>
          <Field label={copy.quest}>
            <select className="console__input" value={draft.questId ?? ''} onChange={(e) => set({ questId: e.target.value || null })}>
              <option value="">{copy.noQuest}</option>
              {festival.quests
                .filter((q) => !q.paused)
                .map((q) => (
                  <option key={q.id} value={q.id}>
                    {q.title}
                  </option>
                ))}
            </select>
          </Field>
          <Switch label={copy.push} note={copy.pushNote} checked={draft.push} onChange={(push) => set({ push })} />
          <div className="console__row" title={copy.channelsNote}>
            <Chip kind="paper" icon={false}>{`${copy.email}, ${copy.sms}`}</Chip>
            <span className="Body-S console__muted">{copy.channelsNote}</span>
          </div>
        </div>
        <div className="messages__side">
          <p className="Label console__muted">{copy.preview}</p>
          <div className="messages__phone sq-night">
            <p className="Label">{copy.kinds[draft.kind]}</p>
            <p className="Body-Strong">{draft.title || '…'}</p>
            {draft.body && <p className="Body-S">{draft.body}</p>}
          </div>
          {r && (
            <div role="status">
              <p className="Title-M">{r.people > 0 ? copy.reach(r.people) : copy.nobody}</p>
              <p className="Body-S console__muted">{notes?.join(' · ')}</p>
              {r.waitsUntil && <p className="Body-Strong">{copy.waits(formatTime(r.waitsUntil, festival.timezone))}</p>}
            </div>
          )}
          {sure && <p className="Title-S">{copy.sure}</p>}
          <div className="console__row">
            <Button kind={sure ? 'primary' : 'ink'} icon={false} type="submit" disabled={send.isPending || !r || r.people === 0}>
              {sure ? copy.sendAll(r?.people ?? 0) : copy.send(r?.people ?? 0)}
            </Button>
            {sure && (
              <button type="button" className="tabs__tab" onClick={() => setSure(false)}>
                {copy.cancel}
              </button>
            )}
          </div>
          <WriteError error={send.error ?? reach.error} />
          <p className="Body-S console__muted">{rules}</p>
        </div>
      </form>
    </Panel>
  )
}

/** A brand's or an artist's request: the same second yes when it goes to everyone. */
function Ask({ broadcast: b, festival, everyone, canDecide }: { broadcast: Broadcast; festival: Festival; everyone: number; canDecide: boolean }) {
  const decide = useDecide()
  const [reason, setReason] = useState('')
  const [sure, setSure] = useState(false)
  const all = b.audience.kind === 'all'
  return (
    <JournalRow broadcast={b} festival={festival}>
      {canDecide && (
        <div className="access__row">
          <Button kind="primary" icon={false} disabled={decide.isPending} onClick={() => (all && !sure ? setSure(true) : decide.mutate({ id: b.id, approved: true, confirmAll: sure }))}>
            {sure ? copy.approveAll(everyone) : copy.approve}
          </Button>
          <input className="console__input access__text access__grow" maxLength={200} placeholder={copy.reason} aria-label={copy.reason} value={reason} onChange={(e) => setReason(e.target.value)} />
          <Button kind="ink" icon={false} disabled={decide.isPending || reason.trim().length < 3} onClick={() => decide.mutate({ id: b.id, approved: false, reason })}>
            {copy.reject}
          </Button>
        </div>
      )}
      <WriteError error={decide.error} />
    </JournalRow>
  )
}

function Journal({ broadcasts, festival, canStop }: { broadcasts: Broadcast[]; festival: Festival; canStop: boolean }) {
  const stop = useStop()
  return (
    <Panel eyebrow={copy.journal}>
      {broadcasts.length === 0 && <p className="Body-M console__muted">{copy.journalNone}</p>}
      <ul className="console__list">
        {broadcasts.map((b) => (
          <JournalRow key={b.id} broadcast={b} festival={festival}>
            {canStop && b.status === 'sending' && (
              <div className="console__row">
                <Button kind="ink" icon={false} disabled={stop.isPending} onClick={() => stop.mutate(b.id)}>
                  {copy.stop}
                </Button>
                <span className="Body-S console__muted">{copy.stopNote}</span>
              </div>
            )}
          </JournalRow>
        ))}
      </ul>
      <WriteError error={stop.error} />
    </Panel>
  )
}
