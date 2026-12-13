// The quest form: the organizer publishes with it, a brand asks with it.
import { CreateQuestRequest, type Festival, type Quest } from '@sidequest/contracts'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent, type ReactNode } from 'react'
import type { z } from 'zod'
import { questsAdmin as copy } from '@/copy/quests-admin'
import { Button } from '@/ds'
import { WriteError } from './StaffFrame'
import './quest-editor.css'

/** A write refreshes every read: a quest change shows on the fan's screens and the console's alike. */
export function useQuestWrite<I>(write: (input: I) => Promise<unknown>, onDone: () => void) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: write,
    onSuccess: async () => {
      await queryClient.invalidateQueries()
      onDone()
    },
  })
}

// ─── Festival time in the form ───────────────────────────────────────────────
// A `datetime-local` value (`2027-07-10T16:00`) is festival time, at the UTC offset the demo opens with.

function offsetOf(festival: Festival): string {
  return festival.demoOpensAt.slice(19).replace(/^\.\d+/, '') || 'Z'
}

function offsetMinutes(offset: string): number {
  if (offset === 'Z') return 0
  const sign = offset.startsWith('-') ? -1 : 1
  const [h, m] = offset.slice(1).split(':').map(Number)
  return sign * ((h ?? 0) * 60 + (m ?? 0))
}

export function toLocalInput(iso: string, festival: Festival): string {
  return new Date(Date.parse(iso) + offsetMinutes(offsetOf(festival)) * 60_000).toISOString().slice(0, 16)
}

export function fromLocalInput(value: string, festival: Festival): string {
  return `${value}:00${offsetOf(festival)}`
}

/** Both empty: any time. One empty: an error the form shows. */
export function windowOf(start: string, end: string, festival: Festival): Quest['window'] | 'half' {
  if (!start && !end) return null
  if (!start || !end) return 'half'
  return { start: fromLocalInput(start, festival), end: fromLocalInput(end, festival) }
}

export const numberOr = (value: string, empty: null | undefined) => (value.trim() === '' ? empty : Number(value))

/** One line per refused field, in the editor's words. */
export function issuesOf(error: z.ZodError): string[] {
  const lines = error.issues.map((issue) => copy.invalid[String(issue.path[0])] ?? issue.message)
  return [...new Set(lines)]
}

// ─── Create ──────────────────────────────────────────────────────────────────

/** A new quest. With `brandId` the brand writes it: its own stand and rewards only, and it asks instead of publishing. */
export function CreateForm({ festival, brandId, send, onDone }: { festival: Festival; brandId?: string; send: (body: CreateQuestRequest) => Promise<unknown>; onDone: () => void }) {
  const own = <T extends { brandId?: string | null }>(items: T[]) => (brandId ? items.filter((x) => x.brandId === brandId) : items)
  const [firstStand] = brandId ? own(festival.stations).filter((s) => s.zoneId !== null) : []
  const [form, setForm] = useState({
    title: '',
    description: '',
    zoneId: firstStand?.zoneId ?? festival.zones[0]?.id ?? '',
    stationId: firstStand?.id ?? '',
    points: '30',
    durationMin: '10',
    start: '',
    end: '',
    maxPeople: '',
    brandId: brandId ?? '',
    rewardId: '',
  })
  const [issues, setIssues] = useState<string[]>([])
  const create = useQuestWrite(send, onDone)
  const set = (patch: Partial<typeof form>) => {
    setForm((f) => ({ ...f, ...patch }))
    setIssues([])
  }
  const stations = own(festival.stations).filter((s) => s.zoneId === null || s.zoneId === form.zoneId)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const window = windowOf(form.start, form.end, festival)
    if (window === 'half') return setIssues([copy.panel.bothOrNone])
    const parsed = CreateQuestRequest.safeParse({
      type: 'visit',
      title: form.title,
      description: form.description,
      zoneId: form.zoneId,
      stationId: form.stationId || null,
      points: Number(form.points),
      durationMin: Number(form.durationMin),
      window,
      maxPeople: numberOr(form.maxPeople, null),
      brandId: form.brandId || null,
      rewardId: form.rewardId || null,
    })
    if (!parsed.success) return setIssues(issuesOf(parsed.error))
    setIssues([])
    create.mutate(parsed.data)
  }

  return (
    <form className="quest-editor__form" onSubmit={submit} noValidate>
      <Field label={copy.panel.type}>
        <select className="console__input" value="visit" disabled>
          <option value="visit">{copy.panel.typeVisit}</option>
        </select>
      </Field>
      <Field label={copy.panel.title}>
        <input className="console__input" value={form.title} onChange={(e) => set({ title: e.target.value })} maxLength={80} />
      </Field>
      <Field label={copy.panel.description}>
        <textarea
          className="console__input quest-editor__textarea"
          value={form.description}
          onChange={(e) => set({ description: e.target.value })}
          maxLength={400}
          rows={3}
        />
      </Field>
      <div className="quest-editor__pair">
        <Field label={copy.panel.zone}>
          <select
            className="console__input"
            value={form.zoneId}
            onChange={(e) => {
              const zoneId = e.target.value
              const station = festival.stations.find((s) => s.id === form.stationId)
              set({ zoneId, stationId: station && station.zoneId !== null && station.zoneId !== zoneId ? '' : form.stationId })
            }}
          >
            {festival.zones.map((z) => (
              <option key={z.id} value={z.id}>
                {z.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label={copy.panel.station}>
          <select
            className="console__input"
            value={form.stationId}
            onChange={(e) => {
              const brandId = festival.stations.find((s) => s.id === e.target.value)?.brandId
              set({ stationId: e.target.value, ...(brandId ? { brandId } : {}) })
            }}
          >
            <option value="">{copy.panel.noStation}</option>
            {stations.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="quest-editor__pair">
        <Field label={copy.panel.points}>
          <NumberInput value={form.points} onChange={(points) => set({ points })} />
        </Field>
        <Field label={copy.panel.duration}>
          <NumberInput value={form.durationMin} onChange={(durationMin) => set({ durationMin })} />
        </Field>
      </div>
      <WindowFields start={form.start} end={form.end} onChange={set} />
      <Field label={copy.panel.maxPeople}>
        <NumberInput value={form.maxPeople} placeholder={copy.panel.noLimit} onChange={(maxPeople) => set({ maxPeople })} />
      </Field>
      <div className="quest-editor__pair">
        {!brandId && (
          <Field label={copy.panel.brand}>
            <select className="console__input" value={form.brandId} onChange={(e) => set({ brandId: e.target.value })}>
              <option value="">{copy.panel.noBrand}</option>
              {festival.brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </Field>
        )}
        <Field label={copy.panel.reward}>
          <select className="console__input" value={form.rewardId} onChange={(e) => set({ rewardId: e.target.value })}>
            <option value="">{copy.panel.noReward}</option>
            {own(festival.rewards).map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Issues issues={issues} />
      <WriteError error={create.error} />
      <Button kind="primary" type="submit" disabled={create.isPending}>
        {create.isPending ? copy.panel.saving : brandId ? copy.panel.asking : copy.panel.creating}
      </Button>
    </form>
  )
}

// ─── Fields ──────────────────────────────────────────────────────────────────

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="console__field">
      <span className="Label console__muted">{label}</span>
      {children}
    </label>
  )
}

export function NumberInput({ value, placeholder, onChange }: { value: string; placeholder?: string; onChange: (v: string) => void }) {
  return (
    <input
      className="console__input"
      type="number"
      inputMode="numeric"
      min={1}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

export function WindowFields({ start, end, onChange }: { start: string; end: string; onChange: (p: { start?: string; end?: string }) => void }) {
  return (
    <>
      <div className="quest-editor__pair quest-editor__pair--stack">
        <Field label={copy.panel.start}>
          <input className="console__input" type="datetime-local" value={start} onChange={(e) => onChange({ start: e.target.value })} />
        </Field>
        <Field label={copy.panel.end}>
          <input className="console__input" type="datetime-local" value={end} onChange={(e) => onChange({ end: e.target.value })} />
        </Field>
      </div>
      <p className="Body-S console__muted">{copy.panel.windowHint}</p>
    </>
  )
}

export function Issues({ issues }: { issues: string[] }) {
  return issues.length ? (
    <ul className="Body-S console__error quest-editor__issues" role="alert">
      {issues.map((issue) => (
        <li key={issue}>{issue}</li>
      ))}
    </ul>
  ) : null
}
