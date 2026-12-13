import { FriendsOn, H2, Notes, QuestBody, QuestD, WeekRing } from "@/features/quests/parts";
import type { QuestView } from "@/features/quests/queries";

// Design: design-ref/SqQuestWeeklyD.dc.html (desktop, 1440). Content comes from features/quests/queries.ts loadQuest().
export default function SqQuestWeeklyD(v: QuestView) {
  return (
    <QuestD v={v}>
      <div className="col g12">
        <H2>This week</H2>
        <WeekRing v={v} />
        <QuestBody v={v} wide />
      </div>
      <FriendsOn v={v} />
      <Notes v={v} />
    </QuestD>
  );
}
