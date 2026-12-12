import { createFileRoute, Link } from '@tanstack/react-router'
import { fan as copy } from '@/copy/fan'
import { phone } from '@/copy/phone'
import { Points } from '@/ds'
import { lookups, useFestival, useQuests } from '@/fan/data'
import { QuestActions } from '@/fan/QuestActions'
import '@/fan/fan.css'

export const Route = createFileRoute('/_fan/quests/$questId')({ component: QuestScreen })

function QuestScreen() {
  const { questId } = Route.useParams()
  const quests = useQuests()
  const festival = useFestival()
  const look = lookups(festival.data)
  const quest = quests.data?.find((q) => q.id === questId)

  return (
    <div className="fan-stack">
      <Link to="/quests" className="fan-link">
        {copy.quests.back}
      </Link>
      {quest && (
        <>
          <h1 className="Title-M">{quest.title}</h1>
          <p className="Caption fan-muted">
            {copy.now.meta([
              look.brandName(quest.brandId),
              quest.location.kind === 'zone' ? look.zoneName(quest.location.zoneId) : phone.place(quest),
              look.stationName(quest.stationId),
            ])}
          </p>
          {quest.description && <p className="Body-M">{quest.description}</p>}
          {/* A block wrapper keeps the points at the left edge, with the text. */}
          <div>
            <Points value={quest.points} multiplier={quest.multiplier > 1 ? quest.multiplier : undefined} />
          </div>
          <QuestActions quest={quest} />
        </>
      )}
    </div>
  )
}
