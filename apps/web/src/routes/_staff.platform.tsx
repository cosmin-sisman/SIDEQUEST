import type { FestivalAdmin, FestivalLimits } from '@sidequest/contracts'
import { createFileRoute, Link, type LinkProps } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { useCan, useCreateFestival, useFestivals, usePatchFestival, usePlatformOverview } from '@/console/access'
import { ModuleSwitches } from '@/console/Modules'
import { Field, NumbersForm } from '@/console/parts'
import { Panel, Pending, StaffFrame, WriteError } from '@/console/StaffFrame'
import { access } from '@/copy/access'
import { Button, Chip, StatCard } from '@/ds'

const copy = access.platform

export const Route = createFileRoute('/_staff/platform')({ component: PlatformScreen })

const TODO_LINK = { festival_request: '/platform', brand_quest: '/quest-editor', boost: '/partners', brand_page: '/partners', broadcast: '/messages', moment: '/moderation', fraud: '/fraud' } as const

/** The platform's home (A01, A02, A03, A11): every festival, its state, its modules and its limits. */
function PlatformScreen() {
  const can = useCan()
  const overview = usePlatformOverview(can('festivals.view')).data
  const festivals = useFestivals()
  return (
    <StaffFrame title={copy.title}>
      <p className="Body-M console__muted">{copy.lead}</p>
      {overview && (
        <>
          <div className="console__stats">
            <StatCard label={copy.live} value={String(overview.festivals.live)} />
            <StatCard label={copy.accounts} value={String(overview.accounts.active)} delta={copy.accountsNote(overview.accounts.suspended, overview.accounts.openInvitations)} />
            <StatCard label={copy.fans} value={String(overview.fans.total)} delta={copy.fansNote(overview.fans.simulated)} />
            <StatCard label={copy.checkins} value={String(overview.checkins)} />
          </div>
          <Panel eyebrow={copy.todoTitle}>
            {overview.todo.length === 0 ? (
              <p className="Body-M console__muted">{copy.todoNone}</p>
            ) : (
              <div className="console__row">
                {overview.todo.map(({ kind, count }) => (
                  <Link key={kind} to={TODO_LINK[kind] as LinkProps['to']} className="tabs__tab">
                    {copy.todo[kind](count)}
                  </Link>
                ))}
              </div>
            )}
          </Panel>
        </>
      )}
      <Panel eyebrow={copy.festivals}>
        {festivals.data ? (
          <ul className="console__list">
            {festivals.data.map((f) => (
              <FestivalRow key={f.id} festival={f} />
            ))}
          </ul>
        ) : (
          <Pending error={festivals.error} />
        )}
        <p className="Body-S console__muted">{copy.sampleNote}</p>
      </Panel>
      {can('festivals.create') && <AddFestival />}
    </StaffFrame>
  )
}

function FestivalRow({ festival: f }: { festival: FestivalAdmin }) {
  const [open, setOpen] = useState(false)
  const patch = usePatchFestival()
  const canEdit = useCan()('festivals.edit')
  const next = copy.next[f.status]
  const days = [...new Set([f.days[0], f.days.at(-1)])].map((d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }))
  const limits = (Object.keys(copy.limits) as (keyof FestivalLimits)[]).map((key) => ({ key, label: copy.limits[key], value: f.limits[key], min: key === 'attendees' ? 1 : 0, max: 1_000_000 }))
  return (
    <li className="console__quest">
      <div className="access__row">
        <div className="access__grow">
          <p className="Title-M">{f.name}</p>
          <p className="Body-S console__muted">
            {f.city} · {days.join(' to ')}
          </p>
        </div>
        {f.sample && <Chip kind="boost" icon={false}>{copy.sample}</Chip>}
        <Chip kind={f.status === 'live' ? 'selected' : 'paper'} icon={false}>
          {copy.status[f.status]}
        </Chip>
        <button type="button" className="tabs__tab" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? copy.close : copy.open}
        </button>
      </div>
      {open && (
        <div className="console__stack">
          <div className="access__columns">
            <div className="console__stack">
              <h3 className="Label console__muted">{copy.modulesTitle}</h3>
              <ModuleSwitches festival={f} />
            </div>
            <div className="console__stack">
              <h3 className="Label console__muted">{copy.limitsTitle}</h3>
              <NumbersForm fields={limits} save={copy.save} disabled={!canEdit} pending={patch.isPending} error={patch.error} onSave={(changed) => patch.mutate({ id: f.id, limits: changed })} />
            </div>
          </div>
          {canEdit && next && (
            <div className="console__row">
              <Button kind="ink" icon={false} disabled={patch.isPending} onClick={() => patch.mutate({ id: f.id, status: next.to })}>
                {next.label}
              </Button>
              {f.status === 'request' && (
                <Button kind="secondary" icon={false} disabled={patch.isPending} onClick={() => patch.mutate({ id: f.id, status: 'archived' })}>
                  {copy.reject}
                </Button>
              )}
            </div>
          )}
        </div>
      )}
    </li>
  )
}

function AddFestival() {
  const create = useCreateFestival()
  const [form, setForm] = useState({ name: '', city: '', startsOn: '', attendees: '' })
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value })
  const submit = (event: FormEvent) => {
    event.preventDefault()
    create.mutate({ ...form, attendees: Number(form.attendees) }, { onSuccess: () => setForm({ name: '', city: '', startsOn: '', attendees: '' }) })
  }
  return (
    <Panel eyebrow={copy.add}>
      <form className="access__form" onSubmit={submit}>
        <Field label={copy.form.name}>
          <input className="console__input" required minLength={2} maxLength={40} value={form.name} onChange={set('name')} />
        </Field>
        <Field label={copy.form.city}>
          <input className="console__input" required minLength={2} maxLength={40} value={form.city} onChange={set('city')} />
        </Field>
        <Field label={copy.form.startsOn}>
          <input className="console__input" type="date" required value={form.startsOn} onChange={set('startsOn')} />
        </Field>
        <Field label={copy.form.attendees}>
          <input className="console__input" type="number" required min={1} max={1_000_000} value={form.attendees} onChange={set('attendees')} />
        </Field>
        <Button kind="ink" icon={false} type="submit" disabled={create.isPending}>
          {copy.form.submit}
        </Button>
      </form>
      <WriteError error={create.error} />
    </Panel>
  )
}
