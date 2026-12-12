import { BrandStatPart, type DecideRequest, type Festival, type PartnerRow } from '@sidequest/contracts'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { useCan } from '@/console/access'
import { useFestival } from '@/console/api'
import { Chat } from '@/console/Chat'
import { useBrandAdmin, useDecideBoost, useDecidePage, usePartners, useSetPolicy } from '@/console/partners'
import { NumbersForm, Switch } from '@/console/parts'
import { Panel, Pending, StaffFrame, WriteError } from '@/console/StaffFrame'
import { formatDayTime, formatTime } from '@/console/time'
import { partnersCopy as copy } from '@/copy/brand'
import { Button, Chip } from '@/ds'

/** The festival's side of its brands (A08, B12): limits, what each one sees, and every ask waiting for an answer. */
export const Route = createFileRoute('/_staff/partners')({ component: PartnersScreen })

function PartnersScreen() {
  const partners = usePartners()
  const festival = useFestival().data
  return (
    <StaffFrame title={copy.title}>
      <p className="Body-M console__muted">{copy.lead}</p>
      {partners.data && festival ? (
        <ul className="console__list">
          {partners.data.map((p) => (
            <PartnerCard key={p.brandId} partner={p} festival={festival} />
          ))}
        </ul>
      ) : (
        <Pending error={partners.error} />
      )}
    </StaffFrame>
  )
}

function PartnerCard({ partner: p, festival }: { partner: PartnerRow; festival: Festival }) {
  const waiting = p.waiting.quests + p.waiting.boosts + p.waiting.page + p.waiting.unanswered
  const [open, setOpen] = useState(false)
  return (
    <li className="console__panel">
      <div className="access__row">
        <div className="access__grow">
          <p className="Title-M">{p.name}</p>
          <p className="Body-S console__muted">{copy.numbers(p.questsLive, p.policy.questsMax, p.checkins, p.people)}</p>
        </div>
        <Chip kind={waiting > 0 ? 'boost' : 'paper'} icon={false}>
          {copy.waiting(waiting)}
        </Chip>
        <Link to="/brand/$brandId" params={{ brandId: p.brandId }} className="tabs__tab">
          {copy.panel}
        </Link>
        <button type="button" className="tabs__tab" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? copy.close : copy.open}
        </button>
      </div>
      {open && <PartnerDetail partner={p} festival={festival} />}
    </li>
  )
}

function PartnerDetail({ partner: p, festival }: { partner: PartnerRow; festival: Festival }) {
  const can = useCan()
  const admin = useBrandAdmin(p.brandId, 'organizer')
  const policy = useSetPolicy(p.brandId)
  const decidePage = useDecidePage(p.brandId)
  const decideBoost = useDecideBoost()
  const canEdit = can('partners.edit')
  const canDecide = can('partners.approve')
  if (!admin.data) return <Pending error={admin.error} />
  const { page, messages } = admin.data
  const boosts = admin.data.boosts.filter((b) => b.status === 'waiting')
  const pageWaits = page.status === 'waiting' && page.draft
  const tz = festival.timezone
  return (
    <div className="console__stack">
      <section className="console__stack">
        <h3 className="Label console__muted">{copy.requests}</h3>
        {p.waiting.quests > 0 && (
          <Link to="/quest-editor" className="Title-S console__hublink">
            {copy.questRequests(p.waiting.quests)}
          </Link>
        )}
        {boosts.map((b) => (
          <Request
            key={b.id}
            title={copy.boost(`${formatDayTime(b.start, tz)} → ${formatTime(b.end, tz)}`, b.multiplier)}
            text={b.note}
            canDecide={canDecide}
            pending={decideBoost.isPending}
            onDecide={(decision) => decideBoost.mutate({ id: b.id, ...decision })}
          />
        ))}
        {pageWaits && (
          <Request title={`${copy.page}: ${pageWaits.headline}`} text={pageWaits.story} canDecide={canDecide} pending={decidePage.isPending} onDecide={(decision) => decidePage.mutate(decision)} />
        )}
        {p.waiting.quests + boosts.length === 0 && !pageWaits && <p className="Body-M console__muted">{copy.noRequests}</p>}
        <WriteError error={decideBoost.error ?? decidePage.error} />
      </section>
      <div className="access__columns">
        <section className="console__stack">
          <h3 className="Label console__muted">{copy.limits}</h3>
          <NumbersForm
            fields={[
              { key: 'questsMax', label: copy.questsMax, value: p.policy.questsMax, min: 0, max: 50 },
              { key: 'boostsMax', label: copy.boostsMax, value: p.policy.boostsMax, min: 0, max: 20 },
            ]}
            save={copy.save}
            disabled={!canEdit}
            pending={policy.isPending}
            error={policy.error}
            onSave={(changed) => policy.mutate(changed)}
          />
          <h3 className="Label console__muted">{copy.shares}</h3>
          {BrandStatPart.options.map((part) => (
            <Switch
              key={part}
              label={copy.stats[part][0]}
              note={copy.stats[part][1]}
              checked={p.policy.stats.includes(part)}
              disabled={!canEdit || policy.isPending}
              onChange={(on) => policy.mutate({ stats: on ? [...p.policy.stats, part] : p.policy.stats.filter((x) => x !== part) })}
            />
          ))}
        </section>
        <Panel eyebrow={copy.messages}>
          <Chat brandId={p.brandId} messages={messages} side="festival" canWrite={canEdit} />
        </Panel>
      </div>
    </div>
  )
}

function Request({ title, text, canDecide, pending, onDecide }: { title: string; text: string; canDecide: boolean; pending: boolean; onDecide: (decision: DecideRequest) => void }) {
  const [reason, setReason] = useState('')
  return (
    <article className="console__quest">
      <p className="Title-S">{title}</p>
      {text && <p className="Body-M">{text}</p>}
      {canDecide && (
        <div className="access__row">
          <Button kind="primary" icon={false} disabled={pending} onClick={() => onDecide({ approved: true })}>
            {copy.approve}
          </Button>
          <input className="console__input access__text access__grow" maxLength={200} placeholder={copy.reason} aria-label={copy.reason} value={reason} onChange={(e) => setReason(e.target.value)} />
          <Button kind="ink" icon={false} disabled={pending || reason.trim().length < 3} onClick={() => onDecide({ approved: false, reason })}>
            {copy.reject}
          </Button>
        </div>
      )}
    </article>
  )
}
