import type { QuestPhase, QuestView } from '@sidequest/contracts'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { fan as copy } from '@/copy/fan'
import { phone } from '@/copy/phone'
import { ChainProgress, Chip, QuestCard } from '@/ds'
import { lookups, tileColor, useChains, useFestival, useQuests } from '@/fan/data'
import { useJourney } from '@/journey/data'
import { CodeEntry, QuestActions } from '@/fan/QuestActions'
import { QuestSearch } from '@/fan/QuestSearch'
import '@/fan/fan.css'

export const Route = createFileRoute('/_fan/quests/')({ component: QuestsScreen })

const PHASE_NOW = { before: 'pre', live: 'festival', after: 'after' } as const
const PAUSED = new Set(['zone_full', 'organizer', 'no_places'])

/** The list by what a quest needs: what the crowd opened first, then the place, the camera, the phone and the city. */
function groupsOf(quests: QuestView[], phase: QuestPhase) {
  const rest = { pre: phone.groups.pre, festival: phone.groups.rest, after: phone.groups.after }[phase]
  const titles = { crowd: phone.groups.crowd, rest, photo: phone.groups.photo, phone: phone.groups.phone, city: phone.groups.city }
  const keyOf = (q: QuestView): keyof typeof titles =>
    q.whenCrowded ? 'crowd' : q.verification === 'photo_ai' || q.verification === 'ugc_review' ? 'photo' : q.location.kind === 'city' ? 'city' : q.action ? 'phone' : 'rest'
  return (Object.keys(titles) as (keyof typeof titles)[])
    .map((key) => ({ key, title: titles[key], quests: quests.filter((q) => keyOf(q) === key) }))
    .filter((group) => group.quests.length > 0)
}

function QuestsScreen() {
  const quests = useQuests()
  const chains = useChains()
  const festival = useFestival()
  const look = lookups(festival.data)
  const road = useJourney().data
  const [picked, setPhase] = useState<QuestPhase | null>(null)
  const phase = picked ?? (road ? PHASE_NOW[road.phase] : 'festival')

  // Of the quests of the day, only today's: the others are not open, or gone.
  const list = (quests.data ?? []).filter((q) => q.phase === phase && (!q.id.startsWith('q-day-') || q.id === road?.dailyQuestId || q.status === 'completed'))
  const paused = list.filter((q) => q.status !== 'completed' && q.unavailableReason && PAUSED.has(q.unavailableReason))
  const open = list.filter((q) => !paused.includes(q)).sort((a, b) => Number(a.status === 'completed') - Number(b.status === 'completed'))

  const meta = (q: QuestView) =>
    copy.now.meta([
      look.brandName(q.brandId),
      q.location.kind === 'zone' ? look.zoneName(q.location.zoneId) : phone.place(q),
    ])

  return (
    <div className="fan-stack">
      <h1 className="Title-M">{copy.quests.title}</h1>
      <div className="fan-row" role="tablist">
        {(['pre', 'festival', 'after'] as const).map((p) => (
          <Chip key={p} kind={phase === p ? 'selected' : 'default'} onClick={() => setPhase(p)}>
            {{ pre: copy.quests.before, festival: copy.quests.during, after: copy.quests.after }[p]}
          </Chip>
        ))}
      </div>

      {(chains.data ?? [])
        .filter((c) => c.phase === phase)
        .map((c) => (
          <ChainProgress
            key={c.chainId}
            title={c.name}
            done={c.done}
            total={c.total}
            reward={c.rewardName ? copy.quests.chainReward(c.rewardName) : undefined}
          />
        ))}

      <QuestSearch key={phase} quests={list} phase={phase} />

      {phase !== 'after' && <CodeEntry />}

      {groupsOf(open, phase).map(({ key, title, quests: group }) => (
        <section key={key} className="fan-section">
          <p className="Label fan-eyebrow">{title}</p>
          <div className="fan-grid">
            {group.map((q) => (
          <div key={q.id} className="fan-stack fan-questitem" style={{ gap: 'var(--space-8)' }}>
            <Link to="/quests/$questId" params={{ questId: q.id }} className="fan-quest-link">
              <QuestCard
                title={q.title}
                meta={meta(q)}
                icon={q.status === 'completed' ? 'check' : 'zap'}
                color={tileColor(q.id)}
                points={q.points}
                multiplier={q.multiplier > 1 ? q.multiplier : undefined}
              />
            </Link>
            <QuestActions quest={q} compact />
          </div>
            ))}
          </div>
        </section>
      ))}

      {paused.length > 0 && (
        <section className="fan-section">
          <p className="Label fan-eyebrow">{copy.quests.paused}</p>
          <div className="fan-grid">
            {paused.map((q) => (
              <QuestCard
                key={q.id}
                state="paused"
                title={q.title}
                meta={meta(q)}
                pausedNote={copy.quests.unavailable[q.unavailableReason!]}
                pausedLabel={copy.quests.paused}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
