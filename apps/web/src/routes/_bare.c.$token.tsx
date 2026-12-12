import { CheckinResult, ClaimRewardResponse, GetFestivalResponse } from '@sidequest/contracts'
import { useMutation, useQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useRef, type CSSProperties } from 'react'
import { api, ApiError } from '@/api/client'
import { checkin as copy } from '@/copy/checkin'
import { Button, ChainProgress, Chip, Points } from '@/ds'
import { getFan } from '@/session'

export const Route = createFileRoute('/_bare/c/$token')({
  component: CheckinLinkScreen,
})

/** The phone camera opens this link from the station's QR: check in once, show the result. */
function CheckinLinkScreen() {
  const { token } = Route.useParams()
  const fan = getFan()
  if (!fan) return <NeedSession token={token} />
  return <CheckIn token={token} />
}

function NeedSession({ token }: { token: string }) {
  const next = `/c/${encodeURIComponent(token)}`
  return (
    <Screen>
      <p className="Body-M">{copy.needSession}</p>
      <Button href={`/join?next=${encodeURIComponent(next)}`} block>
        {copy.joinButton}
      </Button>
    </Screen>
  )
}

function CheckIn({ token }: { token: string }) {
  const scan = useMutation({
    mutationFn: () => api.post('/api/checkins', { token }, CheckinResult),
  })
  // One check-in per opened link, even when React runs the effect twice in development.
  const sent = useRef(false)
  useEffect(() => {
    if (sent.current) return
    sent.current = true
    scan.mutate()
  }, [scan])

  if (scan.error) return <Refused error={scan.error} />
  if (!scan.data) {
    return (
      <Screen>
        <p className="Title-S" role="status">
          {copy.checkingIn}
        </p>
      </Screen>
    )
  }
  return <Result result={scan.data} />
}

function Result({ result }: { result: CheckinResult }) {
  const festival = useQuery({ queryKey: ['festival'], queryFn: () => api.get('/api/festival', GetFestivalResponse) })
  const quest = festival.data?.quests.find((q) => q.id === result.questId)
  const chain = result.chainProgress && festival.data?.chains.find((c) => c.id === result.chainProgress!.chainId)
  const chainReward = chain && festival.data?.rewards.find((r) => r.id === chain.rewardId)
  const basePoints = Math.round(result.pointsAwarded / result.multiplier)

  return (
    <Screen>
      {quest && (
        <p className="Label" style={styles.muted}>
          {quest.title}
        </p>
      )}
      <h1 className="Display-L">{copy.pointsTitle(result.pointsAwarded)}</h1>
      <Points value={basePoints} multiplier={result.multiplier > 1 ? result.multiplier : undefined} />
      <p className="Body-M" style={styles.muted}>
        {copy.total(result.totalPoints)}
      </p>
      {result.multiplier > 1 && <Chip kind="boost">{copy.doubleReason}</Chip>}
      {result.chainProgress && (
        // Full width like the reward card below: the screen aligns its children to the start.
        <div style={styles.full}>
          <ChainProgress
            title={chain ? copy.chainTitle(chain.name) : copy.chainFallback}
            done={result.chainProgress.done}
            total={result.chainProgress.total}
            reward={chainReward?.name}
          />
        </div>
      )}
      {result.rewardUnlocked && <RewardUnlocked rewardId={result.rewardUnlocked.rewardId} name={result.rewardUnlocked.name} />}
      <Link to="/now" className="Body-Strong" style={styles.link}>
        {copy.toNow}
      </Link>
    </Screen>
  )
}

function RewardUnlocked({ rewardId, name }: { rewardId: string; name: string }) {
  const claim = useMutation({
    mutationFn: () => api.post(`/api/rewards/${encodeURIComponent(rewardId)}/claim`, undefined, ClaimRewardResponse),
  })
  return (
    <section style={styles.reward} aria-live="polite">
      <p className="Title-S">{copy.rewardUnlocked(name)}</p>
      {claim.data ? (
        <>
          <p className="Body-S" style={styles.muted}>
            {copy.yourCode}
          </p>
          <p className="Display-L" style={styles.code}>
            {claim.data.code}
          </p>
        </>
      ) : (
        <Button icon="gift" block disabled={claim.isPending} onClick={() => claim.mutate()}>
          {claim.isPending ? copy.gettingCode : copy.getCode}
        </Button>
      )}
      {claim.error && <p className="Body-S">{copy.codeError}</p>}
    </section>
  )
}

function Refused({ error }: { error: Error }) {
  // Only a failed fetch means no signal; anything else may have been recorded already.
  const code = error instanceof ApiError ? error.code : error instanceof TypeError ? 'network' : 'fallback'
  return (
    <Screen>
      <h1 className="Title-M">{copy.refusedTitle}</h1>
      <p className="Body-M" role="alert">
        {copy.errors[code] ?? copy.errors.fallback}
      </p>
      <Link to="/now" className="Body-Strong" style={styles.link}>
        {copy.toNow}
      </Link>
    </Screen>
  )
}

function Screen({ children }: { children: React.ReactNode }) {
  return <div style={styles.screen}>{children}</div>
}

const styles = {
  screen: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 'var(--space-16)',
    padding: 'var(--space-24)',
    maxWidth: 430,
    margin: '0 auto',
  },
  reward: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-12)',
    padding: 'var(--space-20)',
    borderRadius: 'var(--radius-lg)',
    background: 'var(--color-night-raised)',
  },
  full: { width: '100%' },
  code: { fontFamily: 'var(--font-mono)', letterSpacing: '0.2em', color: 'var(--color-accent-lime)' },
  link: { color: 'var(--color-accent-lime)' },
  muted: { color: 'var(--color-night-muted)' },
} satisfies Record<string, CSSProperties>
