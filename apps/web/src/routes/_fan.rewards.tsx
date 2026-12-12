import type { Festival, RewardView } from '@sidequest/contracts'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ApiError } from '@/api/client'
import { fan } from '@/copy/fan'
import { recap as recapCopy } from '@/copy/recap'
import { rewards as copy } from '@/copy/rewards'
import { Button, ChainProgress, Chip, Icon } from '@/ds'
import { useClaimReward, useFestival, useMe, useRewards } from '@/fan/data'

export const Route = createFileRoute('/_fan/rewards')({
  component: RewardsScreen,
})

/** D11: the points total, the rewards to claim or show, then the locked ones and what opens them. */
function RewardsScreen() {
  const me = useMe()
  const list = useRewards()
  const festival = useFestival().data

  const all = list.data ?? []
  const ready = all.filter((r) => r.status === 'unlocked' || r.status === 'claimed')
  const locked = all.filter((r) => r.status === 'locked')
  const used = all.filter((r) => r.status === 'redeemed')

  return (
    <div className="fan-stack">
      <section className="fan-section">
        <h1 className="Title-M">{fan.rewards.title}</h1>
        <div className="fan-card fan-between">
          <span className="Body-M fan-muted">{fan.rewards.points}</span>
          <span className="Title-M fan-points">{me.data?.points ?? '…'}</span>
        </div>
      </section>

      {list.isPending && <p className="Body-M fan-muted">{copy.loading}</p>}
      {list.isError && <p className="fan-note fan-note--error Body-S">{copy.error}</p>}

      {list.data && (
        <>
          <section className="fan-section" aria-labelledby="rewards-ready">
            <h2 id="rewards-ready" className="Label fan-eyebrow">
              {copy.readyTitle}
            </h2>
            {ready.length === 0 ? (
              <p className="Body-M fan-muted">{fan.rewards.empty}</p>
            ) : (
              <div className="fan-grid">
                {ready.map((reward) => <ReadyReward key={reward.id} reward={reward} festival={festival} />)}
              </div>
            )}
          </section>

          {locked.length > 0 && (
            <section className="fan-section" aria-labelledby="rewards-locked">
              <h2 id="rewards-locked" className="Label fan-eyebrow">
                {copy.lockedTitle}
              </h2>
              <div className="fan-grid">
                {locked.map((reward) => (
                  <LockedReward key={reward.id} reward={reward} festival={festival} />
                ))}
              </div>
            </section>
          )}

          {used.length > 0 && (
            <section className="fan-section" aria-labelledby="rewards-used">
              <h2 id="rewards-used" className="Label fan-eyebrow">
                {copy.usedTitle}
              </h2>
              <div className="fan-grid">
                {used.map((reward) => (
                  <article key={reward.id} className="fan-card">
                    <div className="fan-between">
                      <h3 className="Title-S">{reward.name}</h3>
                      <Chip kind="selected" icon="check">
                        {fan.rewards.used}
                      </Chip>
                    </div>
                    <Source reward={reward} festival={festival} />
                  </article>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* F14: the night's story, below everything the demo uses on this screen. */}
      <Link to="/recap" className="fan-link fan-row">
        <Icon name="sparkle" size={18} /> {recapCopy.link}
      </Link>
    </div>
  )
}

function ReadyReward({ reward, festival }: { reward: RewardView; festival: Festival | undefined }) {
  const claim = useClaimReward()
  const code = reward.code ?? claim.data?.code ?? null
  const claimError =
    claim.error && (copy.claimErrors[claim.error instanceof ApiError ? claim.error.code : 'fallback'] ?? copy.claimErrors.fallback)

  return (
    <article className="fan-card fan-card--accent" aria-live="polite">
      <div className="fan-between">
        <h3 className="Title-S">{reward.name}</h3>
        {reward.kind === 'raffle' && <Chip kind="boost">{copy.raffle}</Chip>}
      </div>
      {reward.description && <p className="Body-S fan-muted">{reward.description}</p>}
      <Source reward={reward} festival={festival} />
      {code ? (
        <>
          <p className="Display-L fan-code" aria-label={code.split('').join(' ')}>
            {code}
          </p>
          <p className="Body-S fan-muted">
            {fan.rewards.showCode}. {copy.worksOnce}
          </p>
        </>
      ) : (
        <Button icon="gift" block disabled={claim.isPending} onClick={() => claim.mutate(reward.id)}>
          {claim.isPending ? copy.gettingCode : fan.rewards.getCode}
        </Button>
      )}
      {claimError && <p className="fan-note fan-note--error Body-S">{claimError}</p>}
    </article>
  )
}

function LockedReward({ reward, festival }: { reward: RewardView; festival: Festival | undefined }) {
  return (
    <article className="fan-card">
      <div className="fan-between">
        <h3 className="Title-S">{reward.name}</h3>
        <span className="Body-S fan-muted">{fan.rewards.left(reward.stockLeft)}</span>
      </div>
      {reward.chain ? (
        <ChainProgress
          title={copy.finishChain(reward.chain.name)}
          done={reward.chain.done}
          total={reward.chain.total}
          reward={reward.name}
        />
      ) : (
        <Source reward={reward} festival={festival} locked />
      )}
    </article>
  )
}

/** Where a reward comes from: its chain, or the one quest that unlocks it. */
function Source({ reward, festival, locked = false }: { reward: RewardView; festival: Festival | undefined; locked?: boolean }) {
  if (reward.chain) return <p className="Body-S fan-muted">{copy.fromChain(reward.chain.name)}</p>
  const quest = festival?.quests.find((q) => q.rewardId === reward.id)
  if (!quest) return null
  return <p className="Body-S fan-muted">{locked ? copy.unlocksWith(quest.title) : copy.fromQuest(quest.title)}</p>
}
