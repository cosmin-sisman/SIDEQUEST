// Small controls the platform, team and brand screens share.
import { useState, type ReactNode } from 'react'
import { Button } from '@/ds'
import { WriteError } from './StaffFrame'

export function Switch({ label, note, checked, disabled, onChange }: { label: string; note?: string; checked: boolean; disabled?: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="switch">
      <span className="switch__text">
        <span className="Body-Strong">{label}</span>
        {note && <span className="Body-S console__muted">{note}</span>}
      </span>
      <input type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
    </label>
  )
}

export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; name: string }[]; value: T; onChange: (id: T) => void }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map(({ id, name }) => (
        <button key={id} type="button" role="tab" aria-selected={id === value} className="tabs__tab" onClick={() => onChange(id)}>
          {name}
        </button>
      ))}
    </div>
  )
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="console__field console__field--tight">
      <span className="Label console__muted">{label}</span>
      {children}
    </label>
  )
}

type NumberField = { key: string; label: string; value: number; step?: number; min: number; max: number }
/** A row of numbers saved together; only what changed is sent. */
export function NumbersForm({ fields, save, disabled, pending, error, onSave }: { fields: NumberField[]; save: string; disabled?: boolean; pending: boolean; error: Error | null; onSave: (changed: Record<string, number>) => void }) {
  const [draft, setDraft] = useState<Record<string, string>>({})
  const changed = Object.fromEntries(
    fields.flatMap((f) => {
      const typed = draft[f.key]
      return typed !== undefined && typed !== '' && Number(typed) !== f.value ? [[f.key, Number(typed)]] : []
    }),
  )
  return (
    <form
      className="access__form"
      onSubmit={(event) => {
        event.preventDefault()
        onSave(changed)
        setDraft({})
      }}
    >
      {fields.map((f) => (
        <Field key={f.key} label={f.label}>
          <input className="console__input" type="number" step={f.step ?? 1} min={f.min} max={f.max} disabled={disabled} value={draft[f.key] ?? f.value} onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })} />
        </Field>
      ))}
      {!disabled && (
        <Button kind="ink" icon={false} type="submit" disabled={pending || Object.keys(changed).length === 0}>
          {save}
        </Button>
      )}
      <WriteError error={error} />
    </form>
  )
}
