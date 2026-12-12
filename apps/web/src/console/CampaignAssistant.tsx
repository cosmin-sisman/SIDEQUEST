// The brand's campaign assistant (F17): an objective in, 3 proposals out, each with its SIMULATION
// estimate. The brand panel shows its own; the quest editor shows what waits for the organizer.
import { CampaignProposal, CampaignProposalsResponse, EditorQuest, type Festival } from '@sidequest/contracts'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent, type ReactNode } from 'react'
import { api } from '@/api/client'
import { campaignAssistant as copy } from '@/copy/campaign-assistant'
import { Button, Chip } from '@/ds'
import { Panel, WriteError } from './StaffFrame'
import { formatDayTime } from './time'
import './assistant.css'

const proposalsPath = (brandId: string) => `/api/brands/${encodeURIComponent(brandId)}/campaign-proposals`

/** On the brand panel: the objective form and the brand's proposals, newest first. */
export function CampaignAssistant({ brandId, festival, canAsk }: { brandId: string; festival: Festival; canAsk: boolean }) {
  const queryClient = useQueryClient()
  const key = ['brand', brandId, 'proposals']
  const proposals = useQuery({
    queryKey: key,
    queryFn: () => api.get(proposalsPath(brandId), CampaignProposalsResponse, { as: 'brand' }),
  })
  const [objective, setObjective] = useState('')
  const [short, setShort] = useState(false)
  const propose = useMutation({
    mutationFn: (body: { objective: string }) => api.post(proposalsPath(brandId), body, CampaignProposalsResponse, { as: 'brand' }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: key }),
  })
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (objective.trim().length < 10) return setShort(true)
    setShort(false)
    propose.mutate({ objective: objective.trim() })
  }

  return (
    <Panel eyebrow={copy.title}>
      <p className="Body-M console__muted">{copy.lead}</p>
      {canAsk && (
        <form className="assistant__form" onSubmit={submit}>
          <label className="console__field">
            <span className="Label console__muted">{copy.objective}</span>
            <textarea
              className="console__input assistant__objective"
              rows={2}
              maxLength={400}
              placeholder={copy.placeholder}
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
            />
          </label>
          <Button kind="ink" type="submit" disabled={propose.isPending}>
            {propose.isPending ? copy.proposing : copy.propose}
          </Button>
        </form>
      )}
      {short ? (
        <p className="Body-S console__error" role="alert">
          {copy.tooShort}
        </p>
      ) : null}
      <WriteError error={propose.error} />
      {proposals.data && proposals.data.length === 0 ? <p className="Body-M console__muted">{copy.none}</p> : null}
      <ul className="console__list">
        {proposals.data?.map((p) => (
          <li key={p.id}>
            <ProposalCard proposal={p} festival={festival} />
          </li>
        ))}
      </ul>
    </Panel>
  )
}

/** In the quest editor: what brands proposed, for the organizer to approve (it becomes a quest) or dismiss. */
export function PendingProposals({ festival }: { festival: Festival }) {
  const queryClient = useQueryClient()
  const pending = useQuery({
    queryKey: ['admin', 'editor', 'proposals'],
    queryFn: () => api.get('/api/admin/editor/proposals', CampaignProposalsResponse, { as: 'organizer' }),
  })
  // A decision changes quests everywhere: refresh every read.
  const decide = useMutation({
    mutationFn: ({ id, decision }: { id: string; decision: 'approve' | 'dismiss' }): Promise<unknown> =>
      decision === 'approve'
        ? api.post(`/api/admin/editor/proposals/${encodeURIComponent(id)}/approve`, {}, EditorQuest, { as: 'organizer' })
        : api.post(`/api/admin/editor/proposals/${encodeURIComponent(id)}/dismiss`, {}, CampaignProposal, { as: 'organizer' }),
    onSuccess: () => queryClient.invalidateQueries(),
  })
  if (!pending.data) return null
  const brandName = (id: string) => festival.brands.find((b) => b.id === id)?.name ?? id

  return (
    <Panel eyebrow={copy.pendingTitle}>
      {pending.data.length === 0 ? (
        <p className="Body-M console__muted">{copy.pendingNone}</p>
      ) : (
        <ul className="console__list">
          {pending.data.map((p) => (
            <li key={p.id}>
              <ProposalCard
                proposal={p}
                festival={festival}
                heading={copy.from(brandName(p.brandId))}
                actions={
                  <>
                    <Button
                      kind="primary"
                      icon={false}
                      disabled={decide.isPending || p.problems.length > 0}
                      onClick={() => decide.mutate({ id: p.id, decision: 'approve' })}
                    >
                      {copy.approve}
                    </Button>
                    <Button kind="ink" icon={false} disabled={decide.isPending} onClick={() => decide.mutate({ id: p.id, decision: 'dismiss' })}>
                      {copy.dismiss}
                    </Button>
                  </>
                }
              />
            </li>
          ))}
        </ul>
      )}
      <WriteError error={decide.error} />
    </Panel>
  )
}

function ProposalCard({
  proposal,
  festival,
  heading,
  actions,
}: {
  proposal: CampaignProposal
  festival: Festival
  heading?: string
  actions?: ReactNode
}) {
  const { draft, estimate } = proposal
  const tz = festival.timezone
  const zone = festival.zones.find((z) => z.id === draft.zoneId)?.name ?? draft.zoneId
  const station = draft.stationId ? (festival.stations.find((s) => s.id === draft.stationId)?.name ?? draft.stationId) : copy.selfConfirmed
  const reward = draft.rewardId ? festival.rewards.find((r) => r.id === draft.rewardId)?.name : null
  const window = draft.window ? `${formatDayTime(draft.window.start, tz)} → ${formatDayTime(draft.window.end, tz)}` : copy.anyTime

  return (
    <article className="console__quest assistant__card">
      {heading ? <p className="Label console__muted">{heading}</p> : null}
      <div className="console__zonehead">
        <span className="Title-M">{draft.title}</span>
        <span className="console__row">
          <Chip kind="paper" icon={false}>
            {copy.source[proposal.source]}
          </Chip>
          <Chip kind={proposal.status === 'approved' ? 'selected' : 'paper'} icon={false}>
            {copy.status[proposal.status]}
          </Chip>
        </span>
      </div>
      {draft.description ? <p className="Body-M">{draft.description}</p> : null}
      {proposal.objective && <p className="Body-S console__muted">{copy.objectiveQuote(proposal.objective)}</p>}
      <div className="console__row">
        <span className="Mono-M">{copy.points(draft.points)}</span>
        <span className="Body-S console__muted">{zone}</span>
        <span className="Body-S console__muted">{station}</span>
        <span className="Body-S console__muted">{window}</span>
        <span className="Body-S console__muted">{copy.minutes(draft.durationMin)}</span>
        <span className="Body-S console__muted">{copy.places(draft.maxPeople)}</span>
        {reward ? <span className="Body-S console__muted">{reward}</span> : null}
        {draft.minAge === 18 ? <span className="Body-S console__muted">{copy.adults}</span> : null}
      </div>
      <div className="console__row">
        <Chip kind="boost" icon={false}>
          {copy.simulation}
        </Chip>
        <span className="Body-S">
          {copy.estimate(estimate.brandVisits, estimate.extraVisits, formatDayTime(estimate.from, tz), formatDayTime(estimate.to, tz))}
        </span>
      </div>
      {proposal.problems.length > 0 ? (
        <ul className="Body-S console__error assistant__problems" aria-label={copy.problems}>
          {proposal.problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      ) : null}
      {actions ? <div className="console__row">{actions}</div> : null}
    </article>
  )
}
