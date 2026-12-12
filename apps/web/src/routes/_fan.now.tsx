import type { CopilotIntent, NowResponse } from '@sidequest/contracts'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { ApiError } from '@/api/client'
import { errorText, fan as copy } from '@/copy/fan'
import { fanNotices as noticeCopy } from '@/copy/fan-notices'
import { map as mapCopy } from '@/copy/map'
import { slack as slackCopy } from '@/copy/slack'
import { Button, Chip, NextSetCard, Points, QuestCard } from '@/ds'
import {
  clock,
  lookups,
  minutesBetween,
  TIGHT_SLACK_MIN,
  tileColor,
  useAnswerInvite,
  useCancelQuest,
  useDismissNotice,
  useFestival,
  useNow,
  useQuests,
  useSetZone,
  useStartQuest, useModule } from '@/fan/data'
import { AfterHome } from '@/journey/AfterHome'
import { BeforeHome } from '@/journey/BeforeHome'
import { useJourney } from '@/journey/data'
import { FanHeader } from '@/journey/FanHeader'
import { BlindCallback, MateTeaser } from '@/journey/LiveCards'
import { CrowdAlert } from '@/fan/CrowdAlert'
import { CopilotAsk, CopilotUnderstood } from '@/fan/Copilot'
import '@/fan/fan.css'

export const Route = createFileRoute('/_fan/now')({ component: NowScreen })

/** The fan's home follows the festival: the road to it, the night itself, and what comes after. */
function NowScreen() {
  const road = useJourney()
  if (road.data?.phase === 'before') return <BeforeHome road={road.data} />
  if (road.data?.phase === 'after') return <AfterHome road={road.data} />
  // A failed read must not hide the live screen.
  return road.data || road.error ? <LiveNow /> : null
}

function LiveNow() {
  const [intent, setIntent] = useState<CopilotIntent | null>(null)
  const copilotOn = useModule('copilot')
  const now = useNow(intent)
  const festival = useFestival()
  const look = lookups(festival.data)

  return (
    <div className="fan-stack fan-now">
      <FanHeader />

      {now.data && <CrowdAlert now={now.data} />}
      {now.data && <MovedNotices now={now.data} timeZone={look.timeZone} />}

      {/* Two columns from 1024 px; below that both wrappers are display: contents and the
          blocks keep the phone order through their order classes (fan.css). */}
      <div className="fan-now__side">
        <ZonePicker zoneId={now.data?.zoneId ?? null} />
        <div className="fan-now__people">
          <MateTeaser />
        </div>
        {now.data?.zoneId && (
          <section className="fan-section fan-now__next">
            {/* The card carries its own eyebrow; the empty state needs one here. */}
            {now.data.nextConcert ? (
              <NextSetCard
                label={copy.now.nextSet}
                artist={now.data.nextConcert.artistName}
                stage={now.data.nextConcert.stageName}
                time={clock(now.data.nextConcert.start, look.timeZone)}
                eta={copy.now.eta(
                  minutesBetween(now.data.festivalTime, now.data.nextConcert.start),
                  now.data.nextConcert.walkMin,
                )}
              />
            ) : (
              <div className="fan-card">
                <p className="Label fan-eyebrow">{copy.now.nextSet}</p>
                <p className="Body-M fan-muted">{copy.now.noNextSet}</p>
                <Link to="/schedule" className="fan-link">
                  {copy.now.pickConcerts}
                </Link>
              </div>
            )}
          </section>
        )}
      </div>

      <div className="fan-now__main">
        <div className="fan-now__road">
          <BlindCallback />
        </div>
        {now.data && <ActiveHold now={now.data} />}
        {now.data && <Invite now={now.data} />}
        {now.data?.zoneId && (
          <>
            <section className="fan-section fan-now__top">
              <p className="Label fan-eyebrow">{copy.now.top}</p>
              <CopilotUnderstood now={now.data} onClear={() => setIntent(null)} />
              {now.data.items.length === 0 && <p className="Body-M fan-muted">{copy.now.topEmpty}</p>}
              {now.data.items.map((item) => (
                <Link
                  key={item.questId}
                  to="/quests/$questId"
                  params={{ questId: item.questId }}
                  className={item.slackMin !== null && item.slackMin < TIGHT_SLACK_MIN ? 'fan-quest-link fan-quest-link--tight' : 'fan-quest-link'}
                >
                  <QuestCard
                    title={item.title}
                    meta={copy.now.meta([look.brandName(item.brandId), look.zoneName(item.zoneId), copy.now.walk(item.walkMin)])}
                    icon="zap"
                    color={tileColor(item.questId)}
                    // The slack chip is the last reason chip: the design system's card has no other slot.
                    reasons={[...item.reasons.slice(0, 2), ...(item.slackMin === null ? [] : [slackCopy.toSpare(item.slackMin)])]}
                    points={item.points}
                    multiplier={item.multiplier > 1 ? item.multiplier : undefined}
                  />
                </Link>
              ))}
            </section>

            {/* Below the top 3, so Now looks as before until the fan uses it. */}
            {copilotOn && <CopilotAsk now={now.data} intent={intent} onIntent={setIntent} />}

            {now.data.paused.length > 0 && (
              <section className="fan-section fan-now__paused">
                <p className="Label fan-eyebrow">{copy.now.paused}</p>
                {now.data.paused.map((p) => (
                  <QuestCard
                    key={p.questId}
                    state="paused"
                    title={look.quest(p.questId)?.title ?? p.questId}
                    meta={copy.now.meta([look.zoneName(p.zoneId)])}
                    pausedNote={copy.now.pausedNote[p.reason]}
                    pausedLabel={copy.now.paused}
                  />
                ))}
              </section>
            )}
          </>
        )}
      </div>
    </div>
  )
}

/** B15: "Nova Kairo moved: 22:00 → 22:30 · Main Stage", one per moved concert the fan cares about, each with ×. */
function MovedNotices({ now, timeZone }: { now: NowResponse; timeZone: string }) {
  const dismiss = useDismissNotice()
  const notices = now.notices ?? []
  if (notices.length === 0) return null
  return (
    <section className="fan-now__notices" aria-live="polite">
      {notices.map((n) => (
        <div key={n.concertId} className="fan-card fan-card--accent fan-notice">
          <div>
            <p className="Label fan-eyebrow">{noticeCopy.label}</p>
            <p className="Body-Strong">{noticeCopy.moved(n.artistName, clock(n.from, timeZone), clock(n.to, timeZone), n.stageName)}</p>
          </div>
          <button
            type="button"
            className="fan-link fan-notice__close"
            aria-label={noticeCopy.dismiss(n.artistName)}
            disabled={dismiss.isPending}
            onClick={() => dismiss.mutate(n.concertId)}
          >
            ×
          </button>
        </div>
      ))}
    </section>
  )
}

/** "Where are you?": the fan picks a zone (no coordinates, §7.4). */
function ZonePicker({ zoneId }: { zoneId: string | null }) {
  const festival = useFestival()
  const setZone = useSetZone()
  const [open, setOpen] = useState(false)
  const look = lookups(festival.data)
  const picking = open || !zoneId

  return (
    <section className="fan-card fan-now__zone">
      {picking ? (
        <>
          <h2 className="Title-S">{copy.now.whereAreYou}</h2>
          {!zoneId && <p className="Body-S fan-muted">{copy.now.pickZoneFirst}</p>}
          <div className="fan-row">
            {(festival.data?.zones ?? []).map((zone) => (
              <Chip
                key={zone.id}
                kind={zone.id === zoneId ? 'selected' : 'default'}
                onClick={() =>
                  zone.id === zoneId ? setOpen(false) : setZone.mutate(zone.id, { onSuccess: () => setOpen(false) })
                }
              >
                {zone.name}
              </Chip>
            ))}
          </div>
        </>
      ) : (
        <div className="fan-between">
          <span className="Body-Strong">{copy.now.youAreIn(look.zoneName(zoneId) ?? '')}</span>
          <span className="fan-row">
            <Link to="/map" className="fan-link">
              {mapCopy.fan.link}
            </Link>
            <button type="button" className="fan-link" onClick={() => setOpen(true)}>
              {copy.now.change}
            </button>
          </span>
        </div>
      )}
    </section>
  )
}

/** The festival's invitation (D8): Start quest holds a place; Not now closes it. */
function Invite({ now }: { now: NowResponse }) {
  const festival = useFestival()
  const start = useStartQuest()
  const answer = useAnswerInvite()
  const invite = now.invite
  if (!invite || now.activeQuest) return null
  const look = lookups(festival.data)
  const quest = look.quest(invite.questId)
  const item = now.items.find((i) => i.questId === invite.questId)
  const zoneId = quest?.location.kind === 'zone' ? quest.location.zoneId : null
  const error = start.error ?? answer.error

  return (
    <section className="fan-card fan-card--accent fan-now__invite" aria-live="polite">
      <p className="Label fan-eyebrow">{copy.now.invite.label}</p>
      <h2 className="Title-M">{quest?.title ?? invite.questId}</h2>
      <p className="Caption fan-muted">
        {copy.now.meta([look.zoneName(zoneId), item ? copy.now.walk(item.walkMin) : null])}
      </p>
      <div className="fan-row">
        {quest && <Points value={item?.points ?? quest.points} multiplier={item && item.multiplier > 1 ? item.multiplier : undefined} />}
        <InvitePlaces questId={invite.questId} />
      </div>
      {error && <p className="Body-S fan-note fan-note--error">{errorText(error instanceof ApiError ? error.code : undefined)}</p>}
      <div className="fan-row">
        <Button
          disabled={start.isPending}
          onClick={() => {
            answer.mutate({ waveId: invite.waveId, action: 'open' })
            start.mutate(invite.questId)
          }}
        >
          {copy.now.invite.start}
        </Button>
        <Button kind="secondary" icon={false} onClick={() => answer.mutate({ waveId: invite.waveId, action: 'dismiss' })}>
          {copy.now.invite.notNow}
        </Button>
      </div>
    </section>
  )
}

/** "3 places left", from the quest list (`placesLeft`); nothing without a limit. */
function InvitePlaces({ questId }: { questId: string }) {
  // The Now response has no places; the quests view carries them.
  const quests = useQuestsPlaces()
  const left = quests.get(questId)
  return left == null ? null : <Chip kind="boost" icon="users">{copy.now.invite.placesLeft(left)}</Chip>
}

function useQuestsPlaces(): Map<string, number | null> {
  const quests = useQuests()
  return new Map((quests.data ?? []).map((q) => [q.id, q.placesLeft]))
}

/** The held place (D9): until when, and "Give up my place". */
function ActiveHold({ now }: { now: NowResponse }) {
  const festival = useFestival()
  const cancel = useCancelQuest()
  const hold = now.activeQuest
  if (!hold) return null
  const look = lookups(festival.data)
  const quest = look.quest(hold.questId)
  const place = look.stationName(quest?.stationId) ?? quest?.title ?? hold.questId

  return (
    <section className="fan-card fan-card--accent fan-now__hold" aria-live="polite">
      <p className="Label fan-eyebrow">{copy.now.hold.title}</p>
      <h2 className="Title-M">{quest?.title ?? hold.questId}</h2>
      <p className="Body-M">
        {copy.now.hold.goTo(place)} {copy.now.hold.until(clock(hold.holdUntil, look.timeZone))}
      </p>
      <Button kind="secondary" icon="x" disabled={cancel.isPending} onClick={() => cancel.mutate(hold.questId)}>
        {copy.now.hold.giveUp}
      </Button>
    </section>
  )
}
