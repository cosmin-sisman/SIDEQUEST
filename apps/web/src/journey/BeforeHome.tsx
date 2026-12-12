import type { JourneyView } from '@sidequest/contracts'
import { Link, useNavigate } from '@tanstack/react-router'
import { journey as copy, sentence } from '@/copy/journey'
import { fan as fanCopy } from '@/copy/fan'
import { Button, ChainProgress, Points } from '@/ds'
import { useChains, useQuests } from '@/fan/data'
import { QuestActions } from '@/fan/QuestActions'
import { FanHeader } from './FanHeader'
import { CrewCard } from './Crew'
import './journey.css'

/** Home in the days before the festival: the road starts here, not at the gate. */
export function BeforeHome({ road }: { road: JourneyView }) {
  const quests = useQuests()
  const chain = useChains().data?.find((c) => c.phase === 'pre')
  const daily = quests.data?.find((q) => q.id === road.dailyQuestId)

  return (
    <div className="fan-stack road">
      <FanHeader />
      <section className="road__hero road__hero--before">
        <p className="road__count">{copy.before.days(road.daysToGo)}</p>
        <p className="Title-S">{copy.before.until(road.festivalName)}</p>
        <h2 className="Title-M">{copy.before.title}</h2>
        <p className="Body-M fan-muted">{copy.before.lead}</p>
      </section>

      <BlindCard road={road} />

      {daily && (
        <section className="fan-card">
          <p className="Label fan-eyebrow">{copy.before.today}</p>
          <div className="fan-between">
            <h2 className="Title-S">{daily.title}</h2>
            <Points value={daily.points} />
          </div>
          <p className="Body-M fan-muted">{daily.description}</p>
          <QuestActions quest={daily} />
        </section>
      )}

      <CrewCard road={road} compact />

      {chain && (
        <section className="fan-section">
          <p className="Label fan-eyebrow">{copy.before.chain}</p>
          <ChainProgress
            title={chain.name}
            done={chain.done}
            total={chain.total}
            reward={chain.rewardName ? fanCopy.quests.chainReward(chain.rewardName) : undefined}
          />
          <Link to="/quests" className="fan-link">
            {copy.before.allQuests}
          </Link>
        </section>
      )}
    </div>
  )
}

function BlindCard({ road }: { road: JourneyView }) {
  const navigate = useNavigate()
  const { results, target, points, nextArtistId } = road.blind
  const liked = results.filter((r) => r.liked)
  const done = nextArtistId === null
  return (
    <section className="fan-card road__blind">
      <div className="road__bars" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i} style={{ height: `${25 + ((i * 37) % 70)}%`, animationDelay: `${(i % 7) * -0.35}s` }} />
        ))}
      </div>
      <div className="fan-between">
        <h2 className="Title-M">{done ? copy.blind.doneTitle : copy.blind.title}</h2>
        {!done && <Points value={points} />}
      </div>
      <p className="Body-M">
        {done ? (liked.length > 0 ? copy.blind.result(sentence(liked.map((r) => r.name))) : copy.blind.doneNone) : copy.blind.lead}
      </p>
      <Button block icon="music" onClick={() => void navigate({ to: '/blind' })}>
        {done ? copy.blind.finish : results.length > 0 ? `${copy.blind.resume} · ${results.length}/${target}` : copy.blind.start}
      </Button>
    </section>
  )
}
