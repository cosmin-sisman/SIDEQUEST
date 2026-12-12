// The brand panel's tabs around the numbers (spec §10.4, Brand 01–11): quests and boosts to ask for,
// the crowd at the stand, photos from fans, the brand's page and its messages with the festival.
import type { Boost, BrandAdmin, BrandStats, Festival } from '@sidequest/contracts'
import { useState, type FormEvent } from 'react'
import { brandAdmin as copy } from '@/copy/brand'
import { Button, Chip, Density, StatCard } from '@/ds'
import { MediaView } from '@/fan/Ugc'
import { CampaignAssistant } from './CampaignAssistant'
import { askQuest, useAskBoost, useSendPage } from './partners'
import { Field } from './parts'
import { CreateForm } from './QuestForm'
import { Panel, WriteError } from './StaffFrame'
import { formatDayTime, formatTime } from './time'

type Props = { admin: BrandAdmin; festival: Festival; nowMs: number }

export function Segments({ stats }: { stats: BrandStats }) {
  const top = Math.max(1, ...stats.segments.map((s) => s.users))
  return (
    <Panel eyebrow={copy.segments.title}>
      {stats.hidden.includes('segments') ? (
        <p className="Body-M console__muted">{copy.hidden}</p>
      ) : stats.segments.length === 0 ? (
        <p className="Body-M console__muted">{copy.segments.none}</p>
      ) : (
        <ul className="console__list">
          {stats.segments.map(({ genre, users }) => (
            <li key={genre} className="console__set">
              <span className="Body-Strong access__genre">{genre}</span>
              <div className="console__setname">
                <div className="console__bar">
                  <div className="console__barfill console__barfill--ink" style={{ width: `${(users / top) * 100}%` }} />
                </div>
                <span className="Body-S console__muted">{copy.segments.people(users)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="Body-S console__muted">{copy.segments.rule}</p>
    </Panel>
  )
}

export function BoostEffect({ stats }: { stats: BrandStats }) {
  const effect = stats.boostEffect
  return (
    <Panel eyebrow={copy.boostEffect.title}>
      {stats.hidden.includes('boosts') ? (
        <p className="Body-M console__muted">{copy.hidden}</p>
      ) : effect ? (
        <>
          <div className="console__stats">
            <StatCard label={copy.boostEffect.inside} value={effect.boosted.toFixed(1)} />
            <StatCard label={copy.boostEffect.outside} value={effect.others.toFixed(1)} />
          </div>
          <p className="Body-S console__muted">{copy.boostEffect.hours(effect.hours)}</p>
        </>
      ) : (
        <p className="Body-M console__muted">{copy.boostEffect.none}</p>
      )}
    </Panel>
  )
}

export function QuestsDesk({ admin, festival, canAsk }: Props & { canAsk: boolean }) {
  const [writing, setWriting] = useState(false)
  const { live, waiting } = admin.quests
  const full = live >= admin.policy.questsMax
  return (
    <>
      <div className="console__row">
        <Chip kind={full ? 'boost' : 'selected'} icon={false}>
          {copy.quests.used(live, admin.policy.questsMax)}
        </Chip>
        {waiting > 0 && <Chip kind="paper" icon={false}>{copy.quests.waiting(waiting)}</Chip>}
        <span className="Body-S console__muted">{canAsk ? copy.asks : copy.readOnly}</span>
      </div>
      {canAsk && full && <p className="Body-Strong">{copy.quests.full}</p>}
      {canAsk && !full && (
        <Panel
          eyebrow={copy.quests.write}
          aside={
            <button type="button" className="tabs__tab" aria-expanded={writing} onClick={() => setWriting(!writing)}>
              {writing ? copy.quests.close : copy.quests.write}
            </button>
          }
        >
          <p className="Body-M console__muted">{copy.quests.writeLead}</p>
          {writing && <CreateForm festival={festival} brandId={admin.brandId} send={({ brandId: _own, ...draft }) => askQuest(admin.brandId, draft)} onDone={() => setWriting(false)} />}
        </Panel>
      )}
      <CampaignAssistant brandId={admin.brandId} festival={festival} canAsk={canAsk && !full} />
    </>
  )
}

const HOUR = 60 * 60_000
const CHOICES = 10

export function BoostsDesk({ admin, festival, nowMs, canAsk }: Props & { canAsk: boolean }) {
  const ask = useAskBoost(admin.brandId)
  const [form, setForm] = useState({ start: '', hours: 1, note: '' })
  // The next full hours of festival time; the running one first, so a quiet stand can ask for now.
  const thisHour = Math.floor(nowMs / HOUR) * HOUR
  const starts = Array.from({ length: CHOICES }, (_, i) => new Date(thisHour + i * HOUR).toISOString())
  const used = admin.boosts.filter((b) => b.status !== 'rejected').length
  const submit = (event: FormEvent) => {
    event.preventDefault()
    ask.mutate({ ...form, start: form.start || starts[0]! }, { onSuccess: () => setForm({ start: '', hours: 1, note: '' }) })
  }
  return (
    <>
      <Panel eyebrow={copy.boosts.title} aside={<Chip kind="paper" icon={false}>{copy.boosts.used(used, admin.policy.boostsMax)}</Chip>}>
        <p className="Body-M console__muted">{copy.boosts.lead(admin.boostMultiplier)}</p>
        {canAsk ? (
          <form className="access__form" onSubmit={submit}>
            <Field label={copy.boosts.start}>
              <select className="console__input" value={form.start || starts[0]} onChange={(e) => setForm({ ...form, start: e.target.value })}>
                {starts.map((iso) => (
                  <option key={iso} value={iso}>
                    {formatDayTime(iso, festival.timezone)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={copy.boosts.hours}>
              <select className="console__input" value={form.hours} onChange={(e) => setForm({ ...form, hours: Number(e.target.value) })}>
                {[1, 2, 3, 4].map((h) => (
                  <option key={h} value={h}>
                    {copy.boosts.hour(h)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={copy.boosts.note}>
              <input className="console__input" maxLength={140} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
            </Field>
            <Button kind="ink" icon={false} type="submit" disabled={ask.isPending || used >= admin.policy.boostsMax}>
              {copy.boosts.submit}
            </Button>
          </form>
        ) : (
          <p className="Body-S console__muted">{copy.readOnly}</p>
        )}
        <WriteError error={ask.error} />
      </Panel>
      <Panel eyebrow={copy.boosts.list}>
        {admin.boosts.length === 0 && <p className="Body-M console__muted">{copy.boosts.none}</p>}
        <ul className="console__list">
          {admin.boosts.map((b) => (
            <li key={b.id} className="access__row">
              <span className="access__grow">
                <span className="Title-S">
                  {formatDayTime(b.start, festival.timezone)} → {formatTime(b.end, festival.timezone)}
                </span>
                {(b.reason || b.note) && (
                  <>
                    <br />
                    <span className="Body-S console__muted">{b.reason ? copy.page.because(b.reason) : b.note}</span>
                  </>
                )}
              </span>
              <span className="Mono-M">{b.multiplier}×</span>
              <BoostState boost={b} nowMs={nowMs} />
            </li>
          ))}
        </ul>
      </Panel>
    </>
  )
}

function BoostState({ boost: b, nowMs }: { boost: Boost; nowMs: number }) {
  if (b.status !== 'approved') return <Chip kind="paper" icon={false}>{copy.boosts.status[b.status]}</Chip>
  if (nowMs >= Date.parse(b.end)) return <Chip kind="paper" icon={false}>{copy.boosts.ended}</Chip>
  return nowMs >= Date.parse(b.start) ? <Chip kind="boost">{copy.boosts.running}</Chip> : <Chip kind="selected" icon={false}>{copy.boosts.status.approved}</Chip>
}

export function Stands({ admin, simulated }: { admin: BrandAdmin; simulated: boolean }) {
  return (
    <Panel eyebrow={copy.stand.title} aside={simulated ? <Chip kind="boost">{copy.stand.simulated}</Chip> : null}>
      <ul className="console__list">
        {admin.stands.map((s) => (
          <li key={s.stationId} className="access__row">
            <span className="Title-S access__grow">{s.name}</span>
            <Density state={s.rho > 0.85 ? 'full' : s.rho >= 0.4 ? 'busy' : 'free'} percent={Math.round(s.rho * 100)} />
          </li>
        ))}
      </ul>
      <p className="Body-S console__muted">{copy.stand.lead}</p>
    </Panel>
  )
}

export function MomentsDesk({ admin, festival }: Props) {
  return (
    <Panel eyebrow={copy.moments.title}>
      <p className="Body-M console__muted">{copy.moments.lead}</p>
      {admin.moments.length === 0 && <p className="Title-S">{copy.moments.none}</p>}
      <div className="who__list">
        {admin.moments.map((m) => (
          <figure key={m.submissionId} className="access__moment">
            <MediaView mediaId={m.mediaId} kind={m.kind} className="console__media" />
            <figcaption>
              <span className="Title-S">{copy.moments.by(m.nickname)}</span>
              <br />
              <span className="Body-S console__muted">
                {m.questTitle} · {formatDayTime(m.at, festival.timezone)}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Panel>
  )
}

export function PageDesk({ admin, canEdit }: { admin: BrandAdmin; canEdit: boolean }) {
  const { live, draft, status, reason } = admin.page
  const send = useSendPage(admin.brandId)
  const [form, setForm] = useState(() => draft ?? live ?? { headline: '', story: '' })
  return (
    <Panel eyebrow={copy.page.title} aside={status && <Chip kind={status === 'approved' ? 'selected' : 'boost'} icon={false}>{copy.page.status[status]}</Chip>}>
      <p className="Body-M console__muted">{copy.page.lead}</p>
      <div className="access__columns">
        <div className="console__quest">
          <p className="Label console__muted">{copy.page.live}</p>
          {live ? (
            <>
              <p className="Title-M">{live.headline}</p>
              <p className="Body-M">{live.story}</p>
            </>
          ) : (
            <p className="Body-M">{copy.page.none}</p>
          )}
        </div>
        {canEdit && (
          <form
            className="quest-editor__form"
            onSubmit={(event) => {
              event.preventDefault()
              send.mutate(form)
            }}
          >
            {status === 'rejected' && reason && <p className="Body-Strong">{copy.page.because(reason)}</p>}
            <Field label={copy.page.headline}>
              <input className="console__input" required minLength={3} maxLength={60} value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} />
            </Field>
            <Field label={copy.page.story}>
              <textarea className="console__input quest-editor__textarea" required minLength={3} maxLength={200} rows={3} value={form.story} onChange={(e) => setForm({ ...form, story: e.target.value })} />
            </Field>
            <Button kind="ink" icon={false} type="submit" disabled={send.isPending}>
              {copy.page.submit}
            </Button>
            <WriteError error={send.error} />
          </form>
        )}
      </div>
    </Panel>
  )
}
