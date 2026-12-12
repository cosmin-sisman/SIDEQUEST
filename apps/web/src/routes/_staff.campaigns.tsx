import type { AdminFlowResponse, Festival, PlacesCount } from '@sidequest/contracts'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState, type FormEvent } from 'react'
import { Button, Chip } from '@/ds'
import { consoleCopy as copy } from '@/copy/console'
import { useCampaign, useFestival, useFlow, usePatchQuest, usePatchZone } from '@/console/api'
import { Panel, Pending, StaffFrame, WriteError } from '@/console/StaffFrame'

export const Route = createFileRoute('/_staff/campaigns')({
  component: CampaignsScreen,
})

/** Places and notifications (§7.5, §10.7): limits per quest and zone, the waves and their funnel. */
function CampaignsScreen() {
  const festival = useFestival()
  const flow = useFlow()
  return (
    <StaffFrame title={copy.places.title}>
      {festival.data && flow.data ? (
        <div className="console__stack">
          <Audience audience={flow.data.audience} />
          <QuestsPanel festival={festival.data} quests={flow.data.quests} />
          <ZonesPanel festival={festival.data} zones={flow.data.zones} />
          <p className="Body-S console__muted">{copy.places.totalsOnly}</p>
        </div>
      ) : (
        <Pending error={festival.error ?? flow.error} />
      )}
    </StaffFrame>
  )
}

function Audience({ audience }: { audience: AdminFlowResponse['audience'] }) {
  return (
    <div className="console__row">
      <span className="Label console__muted">{copy.places.audience}</span>
      <Chip kind="paper">{copy.places.appOpen(audience.appOpen)}</Chip>
      <Chip kind="paper">{copy.places.pushEnabled(audience.pushEnabled)}</Chip>
    </div>
  )
}

type QuestFlow = AdminFlowResponse['quests'][number]

function QuestsPanel({ festival, quests }: { festival: Festival; quests: QuestFlow[] }) {
  const patchQuest = usePatchQuest()
  const campaign = useCampaign()
  const title = (id: string) => festival.quests.find((q) => q.id === id)?.title ?? id

  return (
    <Panel eyebrow={copy.places.quests}>
      <ul className="console__list">
        {quests.map((quest) => (
          <li key={quest.questId} className="console__quest">
            <div className="console__zonehead">
              <span className="Title-M">{title(quest.questId)}</span>
              <span className="Body-S console__muted">{copy.places.waves(quest.wavesSent)}</span>
            </div>
            <div className="console__row">
              <MaxPeople
                label={`${copy.places.maxPeople}: ${title(quest.questId)}`}
                value={quest.maxPeople}
                onSave={(maxPeople) => patchQuest.mutate({ questId: quest.questId, maxPeople })}
              />
              <Counts places={quest} />
              <span className="console__spacer" />
              <Button
                kind={quest.campaignActive ? 'ink' : 'primary'}
                icon={quest.campaignActive ? false : 'arrow'}
                onClick={() => campaign.mutate({ questId: quest.questId, active: !quest.campaignActive })}
              >
                {quest.campaignActive ? copy.places.stop : copy.places.send}
              </Button>
            </div>
            <Funnel funnel={quest.funnel} />
          </li>
        ))}
      </ul>
      <WriteError error={patchQuest.error ?? campaign.error} />
    </Panel>
  )
}

function ZonesPanel({ festival, zones }: { festival: Festival; zones: AdminFlowResponse['zones'] }) {
  const patchZone = usePatchZone()
  const name = (id: string) => festival.zones.find((z) => z.id === id)?.name ?? id

  return (
    <Panel eyebrow={copy.places.zones}>
      <ul className="console__list">
        {zones.map((zone) => (
          <li key={zone.zoneId} className="console__row console__zoneplaces">
            <span className="Title-S console__zonename">{name(zone.zoneId)}</span>
            <MaxPeople
              label={`${copy.places.maxPeople}: ${name(zone.zoneId)}`}
              value={zone.maxPeople}
              onSave={(maxPeople) => patchZone.mutate({ zoneId: zone.zoneId, maxPeople })}
            />
            <Counts places={zone} />
          </li>
        ))}
      </ul>
      <WriteError error={patchZone.error} />
    </Panel>
  )
}

/** A number field for a place limit; empty means no limit. */
function MaxPeople({ label, value, onSave }: { label: string; value: number | null; onSave: (max: number | null) => void }) {
  const [draft, setDraft] = useState(value === null ? '' : String(value))
  useEffect(() => setDraft(value === null ? '' : String(value)), [value])
  const submit = (event: FormEvent) => {
    event.preventDefault()
    const max = draft.trim() === '' ? null : Math.max(0, Math.floor(Number(draft)))
    if (max === null || Number.isFinite(max)) onSave(max)
  }
  return (
    <form className="console__max" onSubmit={submit}>
      <label className="console__field console__field--tight">
        <span className="Label console__muted">{copy.places.maxPeople}</span>
        <input
          className="console__input console__input--number"
          type="number"
          min={0}
          inputMode="numeric"
          aria-label={label}
          placeholder={copy.places.noLimit}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
      </label>
      <Button kind="ink" icon={false} type="submit">
        {copy.places.save}
      </Button>
    </form>
  )
}

function Counts({ places }: { places: PlacesCount }) {
  return (
    <dl className="console__counts">
      <Count label={copy.places.held} value={places.held} />
      <Count label={copy.places.arrived} value={places.arrived} />
      <Count label={copy.places.free} value={places.free ?? '∞'} />
    </dl>
  )
}

function Count({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="console__count">
      <dt className="Label console__muted">{label}</dt>
      <dd className="Mono-M">{value}</dd>
    </div>
  )
}

function Funnel({ funnel }: { funnel: QuestFlow['funnel'] }) {
  const steps = [
    [copy.places.funnel.notified, funnel.notified],
    [copy.places.funnel.opened, funnel.opened],
    [copy.places.funnel.started, funnel.started],
    [copy.places.funnel.arrived, funnel.arrived],
  ] as const
  const top = Math.max(1, funnel.notified)
  return (
    <div className="console__funnel">
      {steps.map(([label, value]) => (
        <div key={label} className="console__funnelstep">
          <span className="Label console__muted">{label}</span>
          <span className="Display-L">{value}</span>
          <div className="console__bar">
            <div className="console__barfill console__barfill--ink" style={{ width: `${(value / top) * 100}%` }} />
          </div>
        </div>
      ))}
      <div className="console__funnelstep">
        <span className="Label console__muted">{copy.places.funnel.fromOtherZone}</span>
        <span className="Display-L">{funnel.fromOtherZone}</span>
      </div>
      <div className="console__funnelstep">
        <span className="Label console__muted">{copy.places.funnel.medianMinToStand}</span>
        <span className="Display-L">{funnel.medianMinToStand === null ? '–' : Math.round(funnel.medianMinToStand)}</span>
      </div>
    </div>
  )
}
