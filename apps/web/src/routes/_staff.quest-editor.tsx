import {
  CreateQuestRequest,
  EditorQuest,
  EditorQuestsResponse,
  UpdateQuestRequest,
  type Festival,
  type Quest,
} from '@sidequest/contracts'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import type { z } from 'zod'
import { Button, Chip } from '@/ds'
import { api } from '@/api/client'
import { questsAdmin as copy } from '@/copy/quests-admin'
import { useClock, useFestival } from '@/console/api'
import { PendingProposals } from '@/console/CampaignAssistant'
import { Panel, Pending, StaffFrame, WriteError } from '@/console/StaffFrame'
import { formatDayTime } from '@/console/time'
import '@/console/quest-editor.css'

export const Route = createFileRoute('/_staff/quest-editor')({
  component: QuestEditorScreen,
})

const as = 'organizer' as const
const editorKey = ['admin', 'editor', 'quests'] as const

const useEditorQuests = () =>
  useQuery({ queryKey: editorKey, queryFn: () => api.get('/api/admin/editor/quests', EditorQuestsResponse, { as }) })

/** A write refreshes every read: a quest change shows on the fan's screens and the console's alike. */
function useQuestWrite<I>(write: (input: I) => Promise<EditorQuest>, onDone: () => void) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: write,
    onSuccess: async () => {
      await queryClient.invalidateQueries()
      onDone()
    },
  })
}

type Editing = { mode: 'create' } | { mode: 'edit'; row: EditorQuest } | null

/** The quest editor (scenario B5): every quest with its status, a new quest, and edits in a side panel. */
function QuestEditorScreen() {
  const festival = useFestival()
  const rows = useEditorQuests()
  const clock = useClock()
  const [editing, setEditing] = useState<Editing>(null)
  const nowMs = clock.data ? Date.parse(clock.data.festivalTime) : null

  return (
    <StaffFrame title={copy.title}>
      <p className="Body-M console__muted">{copy.lead}</p>
      {festival.data ? <PendingProposals festival={festival.data} /> : null}
      {festival.data && rows.data ? (
        <div className="quest-editor">
          <Panel
            eyebrow={copy.list}
            aside={
              <Button kind="ink" icon={false} onClick={() => setEditing({ mode: 'create' })}>
                {copy.create}
              </Button>
            }
          >
            {rows.data.length === 0 ? (
              <p className="Body-M console__muted">{copy.none}</p>
            ) : (
              <ul className="console__list">
                {rows.data.map((row) => (
                  <QuestRow
                    key={row.quest.id}
                    row={row}
                    festival={festival.data}
                    nowMs={nowMs}
                    selected={editing?.mode === 'edit' && editing.row.quest.id === row.quest.id}
                    onEdit={() => setEditing({ mode: 'edit', row })}
                  />
                ))}
              </ul>
            )}
          </Panel>
          {editing ? (
            <SidePanel
              key={editing.mode === 'edit' ? editing.row.quest.id : 'new'}
              title={editing.mode === 'edit' ? copy.panel.editTitle : copy.panel.createTitle}
              onClose={() => setEditing(null)}
            >
              {editing.mode === 'edit' ? (
                <EditForm festival={festival.data} row={editing.row} onDone={() => setEditing(null)} />
              ) : (
                <CreateForm festival={festival.data} onDone={() => setEditing(null)} />
              )}
            </SidePanel>
          ) : null}
        </div>
      ) : (
        <Pending error={festival.error ?? rows.error} />
      )}
    </StaffFrame>
  )
}

type Status = keyof typeof copy.status

function statusOf(quest: Quest, nowMs: number | null): Status {
  if (quest.phase === 'pre') return 'pre'
  if (quest.paused) return 'paused'
  if (!quest.window || nowMs === null) return 'live'
  if (nowMs < Date.parse(quest.window.start)) return 'soon'
  if (nowMs >= Date.parse(quest.window.end)) return 'over'
  return 'live'
}

function QuestRow({
  row,
  festival,
  nowMs,
  selected,
  onEdit,
}: {
  row: EditorQuest
  festival: Festival
  nowMs: number | null
  selected: boolean
  onEdit: () => void
}) {
  const { quest } = row
  const status = statusOf(quest, nowMs)
  const zoneId = quest.location.kind === 'zone' ? quest.location.zoneId : null
  const zone = festival.zones.find((z) => z.id === zoneId)?.name
  const window = quest.window
    ? copy.window(formatDayTime(quest.window.start, festival.timezone), formatDayTime(quest.window.end, festival.timezone))
    : copy.anyTime
  return (
    <li className={`console__quest quest-editor__row${selected ? ' quest-editor__row--selected' : ''}`}>
      <div className="console__zonehead">
        <span className="Title-M">{quest.title}</span>
        <Button kind="ink" icon={false} onClick={onEdit}>
          {copy.edit}
        </Button>
      </div>
      <div className="console__row">
        <Chip kind={status === 'live' ? 'selected' : 'paper'} icon={false}>
          {copy.status[status]}
        </Chip>
        <Chip kind="paper" icon={false}>
          {copy.source[row.source]}
        </Chip>
        <span className="Mono-M">{copy.points(quest.points)}</span>
        {zone ? <span className="Body-S console__muted">{zone}</span> : null}
        <span className="Body-S console__muted">{window}</span>
        <span className="Body-S console__muted">{copy.maxPeople(row.maxPeople)}</span>
      </div>
    </li>
  )
}

function SidePanel({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  // On a narrow screen the panel opens below the list, often off screen: bring it into view.
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [])
  return (
    <aside ref={ref} className="console__panel quest-editor__side" aria-label={title}>
      <header className="console__panelhead">
        <h2 className="Title-M">{title}</h2>
        <Button kind="ink" icon={false} onClick={onClose}>
          {copy.panel.close}
        </Button>
      </header>
      {children}
    </aside>
  )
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

function toLocalInput(iso: string, festival: Festival): string {
  return new Date(Date.parse(iso) + offsetMinutes(offsetOf(festival)) * 60_000).toISOString().slice(0, 16)
}

function fromLocalInput(value: string, festival: Festival): string {
  return `${value}:00${offsetOf(festival)}`
}

/** Both empty: any time. One empty: an error the form shows. */
function windowOf(start: string, end: string, festival: Festival): Quest['window'] | 'half' {
  if (!start && !end) return null
  if (!start || !end) return 'half'
  return { start: fromLocalInput(start, festival), end: fromLocalInput(end, festival) }
}

const numberOr = (value: string, empty: null | undefined) => (value.trim() === '' ? empty : Number(value))

/** One line per refused field, in the editor's words. */
function issuesOf(error: z.ZodError): string[] {
  const lines = error.issues.map((issue) => copy.invalid[String(issue.path[0])] ?? issue.message)
  return [...new Set(lines)]
}

// ─── Create ──────────────────────────────────────────────────────────────────

function CreateForm({ festival, onDone }: { festival: Festival; onDone: () => void }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    zoneId: festival.zones[0]?.id ?? '',
    stationId: '',
    points: '30',
    durationMin: '10',
    start: '',
    end: '',
    maxPeople: '',
    brandId: '',
    rewardId: '',
  })
  const [issues, setIssues] = useState<string[]>([])
  const create = useQuestWrite(
    (body: CreateQuestRequest) => api.post('/api/admin/editor/quests', body, EditorQuest, { as }),
    onDone,
  )
  const set = (patch: Partial<typeof form>) => {
    setForm((f) => ({ ...f, ...patch }))
    setIssues([])
  }
  const stations = festival.stations.filter((s) => s.zoneId === null || s.zoneId === form.zoneId)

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
        <Field label={copy.panel.reward}>
          <select className="console__input" value={form.rewardId} onChange={(e) => set({ rewardId: e.target.value })}>
            <option value="">{copy.panel.noReward}</option>
            {festival.rewards.map((r) => (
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
        {create.isPending ? copy.panel.saving : copy.panel.creating}
      </Button>
    </form>
  )
}

// ─── Edit ────────────────────────────────────────────────────────────────────

function EditForm({ festival, row, onDone }: { festival: Festival; row: EditorQuest; onDone: () => void }) {
  const { quest } = row
  const [form, setForm] = useState({
    title: quest.title,
    points: String(quest.points),
    start: quest.window ? toLocalInput(quest.window.start, festival) : '',
    end: quest.window ? toLocalInput(quest.window.end, festival) : '',
    paused: quest.paused ?? false,
    maxPeople: row.maxPeople === null ? '' : String(row.maxPeople),
  })
  const [issues, setIssues] = useState<string[]>([])
  const update = useQuestWrite(
    (body: UpdateQuestRequest) =>
      api.patch(`/api/admin/editor/quests/${encodeURIComponent(quest.id)}`, body, EditorQuest, { as }),
    onDone,
  )
  const set = (patch: Partial<typeof form>) => {
    setForm((f) => ({ ...f, ...patch }))
    setIssues([])
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const window = windowOf(form.start, form.end, festival)
    if (window === 'half') return setIssues([copy.panel.bothOrNone])
    // Only what changed is sent, so an edit records only the fields the organizer touched.
    const sameWindow =
      window === null
        ? quest.window === null
        : quest.window !== null &&
          Date.parse(window.start) === Date.parse(quest.window.start) &&
          Date.parse(window.end) === Date.parse(quest.window.end)
    const maxPeople = numberOr(form.maxPeople, null)
    const body: Record<string, unknown> = {}
    if (form.title !== quest.title) body.title = form.title
    if (Number(form.points) !== quest.points) body.points = Number(form.points)
    if (!sameWindow) body.window = window
    if (form.paused !== (quest.paused ?? false)) body.paused = form.paused
    if (maxPeople !== row.maxPeople) body.maxPeople = maxPeople
    const parsed = UpdateQuestRequest.safeParse(body)
    if (!parsed.success) return setIssues(issuesOf(parsed.error))
    setIssues([])
    if (Object.keys(parsed.data).length === 0) return onDone()
    update.mutate(parsed.data)
  }

  return (
    <form className="quest-editor__form" onSubmit={submit} noValidate>
      {row.source === 'content' ? <p className="Body-S console__muted">{copy.panel.contentNote}</p> : null}
      <Field label={copy.panel.title}>
        <input className="console__input" value={form.title} onChange={(e) => set({ title: e.target.value })} maxLength={80} />
      </Field>
      <Field label={copy.panel.points}>
        <NumberInput value={form.points} onChange={(points) => set({ points })} />
      </Field>
      <WindowFields start={form.start} end={form.end} onChange={set} />
      <Field label={copy.panel.maxPeople}>
        <NumberInput value={form.maxPeople} placeholder={copy.panel.noLimit} onChange={(maxPeople) => set({ maxPeople })} />
      </Field>
      <label className="quest-editor__check">
        <input type="checkbox" checked={form.paused} onChange={(e) => set({ paused: e.target.checked })} />
        <span className="Body-M">{copy.panel.paused}</span>
      </label>
      <Issues issues={issues} />
      <WriteError error={update.error} />
      <Button kind="primary" type="submit" disabled={update.isPending}>
        {update.isPending ? copy.panel.saving : copy.panel.save}
      </Button>
    </form>
  )
}

// ─── Fields ──────────────────────────────────────────────────────────────────

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="console__field">
      <span className="Label console__muted">{label}</span>
      {children}
    </label>
  )
}

function NumberInput({ value, placeholder, onChange }: { value: string; placeholder?: string; onChange: (v: string) => void }) {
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

function WindowFields({ start, end, onChange }: { start: string; end: string; onChange: (p: { start?: string; end?: string }) => void }) {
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

function Issues({ issues }: { issues: string[] }) {
  return issues.length ? (
    <ul className="Body-S console__error quest-editor__issues" role="alert">
      {issues.map((issue) => (
        <li key={issue}>{issue}</li>
      ))}
    </ul>
  ) : null
}
