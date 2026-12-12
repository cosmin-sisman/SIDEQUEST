import { createFileRoute } from '@tanstack/react-router'
import { useCan, usePatchSettings, usePlatformSettings } from '@/console/access'
import { NumbersForm } from '@/console/parts'
import { Panel, Pending, StaffFrame } from '@/console/StaffFrame'
import { access } from '@/copy/access'
import { Chip } from '@/ds'

const copy = access.settings

/** The platform's settings, the rules nobody changes, and what is connected (A06, A07). */
export const Route = createFileRoute('/_staff/settings')({ component: SettingsScreen })

function SettingsScreen() {
  const settings = usePlatformSettings()
  const patch = usePatchSettings()
  const canEdit = useCan()('defaults.edit')
  const s = settings.data
  return (
    <StaffFrame title={copy.title}>
      <p className="Body-M console__muted">{copy.lead}</p>
      {s ? (
        <Panel eyebrow={copy.defaults}>
          <NumbersForm
            fields={[
              { key: 'photoSureFrom', label: copy.photoSureFrom, value: s.photoSureFrom, step: 0.05, min: 0.3, max: 0.95 },
              { key: 'boostMultiplier', label: copy.boostMultiplier, value: s.boostMultiplier, min: 2, max: 3 },
              { key: 'invitationDays', label: copy.invitationDays, value: s.invitationDays, min: 1, max: 30 },
              { key: 'supportMinutes', label: copy.supportMinutes, value: s.supportMinutes, min: 5, max: 60 },
              { key: 'pushPerDay', label: copy.pushPerDay, value: s.pushPerDay, min: 1, max: 10 },
              { key: 'quietFromHour', label: copy.quietFromHour, value: s.quietFromHour, min: 0, max: 23 },
              { key: 'quietToHour', label: copy.quietToHour, value: s.quietToHour, min: 0, max: 23 },
            ]}
            save={copy.save}
            disabled={!canEdit}
            pending={patch.isPending}
            error={patch.error}
            onSave={(changed) => patch.mutate(changed)}
          />
        </Panel>
      ) : (
        <Pending error={settings.error} />
      )}
      <Panel eyebrow={copy.lockedTitle}>
        <ul className="access__list Body-M">
          {copy.locked.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </Panel>
      <Panel eyebrow={copy.links}>
        <ul className="console__list">
          {copy.linksList.map((l) => (
            <li key={l.name} className="access__row">
              <span className="access__grow">
                <span className="Title-S">{l.name}</span>
                <br />
                <span className="Body-S console__muted">{l.note}</span>
              </span>
              <Chip kind={l.state === 'on' ? 'selected' : 'paper'} icon={false}>
                {copy.linkState[l.state]}
              </Chip>
            </li>
          ))}
        </ul>
        <p className="Body-S console__muted">{copy.keys}</p>
      </Panel>
    </StaffFrame>
  )
}
