import {
  EditorQuest,
  EditorQuestsResponse,
  UpdateQuestRequest,
  type Festival,
  type Quest,
} from '@sidequest/contracts'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Button, Chip } from '@/ds'
import { api } from '@/api/client'
import { questsAdmin as copy } from '@/copy/quests-admin'
import { useClock, useFestival } from '@/console/api'
import { PendingProposals } from '@/console/CampaignAssistant'
import { CreateForm, Field, Issues, issuesOf, numberOr, NumberInput, toLocalInput, useQuestWrite, WindowFields, windowOf } from '@/console/QuestForm'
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
                <CreateForm festival={festival.data} send={(body) => api.post('/api/admin/editor/quests', body, EditorQuest, { as })} onDone={() => setEditing(null)} />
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
