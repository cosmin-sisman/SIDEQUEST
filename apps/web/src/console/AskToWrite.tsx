// A brand or an artist asks to write to fans, on its own panel. The festival answers on Messages to fans.
import type { Festival } from '@sidequest/contracts'
import { useState, type FormEvent } from 'react'
import { messagesCopy } from '@/copy/notify'
import { Button } from '@/ds'
import { JournalRow } from './Journal'
import { audienceKey, audienceName, audienceOf, useAsk, useAsked, type Partner } from './messages'
import { Field } from './parts'
import { Panel, Pending, WriteError } from './StaffFrame'

const copy = messagesCopy.partner

export function AskToWrite({ partner, festival, canAsk }: { partner: Partner; festival: Festival; canAsk: boolean }) {
  const asked = useAsked(partner)
  if (!asked.data) return <Pending error={asked.error} />
  const { audiences, broadcasts } = asked.data
  return (
    <>
      <Panel eyebrow={copy.title}>
        <p className="Body-M console__muted">{partner.kind === 'brand' ? copy.brandLead : copy.artistLead}</p>
        {canAsk && <AskForm partner={partner} festival={festival} audiences={audiences.map(audienceKey)} />}
      </Panel>
      <Panel eyebrow={copy.list}>
        {broadcasts.length === 0 && <p className="Body-M console__muted">{copy.none}</p>}
        <ul className="console__list">
          {broadcasts.map((b) => (
            <JournalRow key={b.id} broadcast={b} festival={festival} />
          ))}
        </ul>
      </Panel>
    </>
  )
}

function AskForm({ partner, festival, audiences }: { partner: Partner; festival: Festival; audiences: string[] }) {
  const ask = useAsk(partner)
  const empty = { title: '', body: '', audience: audiences[0]!, questId: '' }
  const [form, setForm] = useState(empty)
  const quests = festival.quests.filter((q) => (partner.kind === 'brand' ? q.brandId : q.artistId) === partner.id)
  const submit = (event: FormEvent) => {
    event.preventDefault()
    ask.mutate({ title: form.title, body: form.body, audience: audienceOf(form.audience), questId: form.questId || null }, { onSuccess: () => setForm(empty) })
  }
  return (
    <form className="quest-editor__form" onSubmit={submit}>
      <Field label={messagesCopy.subject}>
        <input className="console__input" required minLength={3} maxLength={60} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      </Field>
      <Field label={messagesCopy.body}>
        <textarea className="console__input quest-editor__textarea" maxLength={160} rows={2} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
      </Field>
      <Field label={messagesCopy.audience}>
        <select className="console__input" value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })}>
          {audiences.map((key) => (
            <option key={key} value={key}>
              {audienceName(festival, audienceOf(key))}
            </option>
          ))}
        </select>
      </Field>
      {quests.length > 0 && (
        <Field label={messagesCopy.quest}>
          <select className="console__input" value={form.questId} onChange={(e) => setForm({ ...form, questId: e.target.value })}>
            <option value="">{messagesCopy.noQuest}</option>
            {quests.map((q) => (
              <option key={q.id} value={q.id}>
                {q.title}
              </option>
            ))}
          </select>
        </Field>
      )}
      <Button kind="ink" icon={false} type="submit" disabled={ask.isPending}>
        {copy.submit}
      </Button>
      <WriteError error={ask.error} />
    </form>
  )
}
