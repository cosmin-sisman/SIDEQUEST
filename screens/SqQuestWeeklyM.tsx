import { Earn, Notes, QuestBody, QuestM } from "@/features/quests/parts";
import type { QuestView } from "@/features/quests/queries";

// Design: design-ref/SqQuestWeeklyM.dc.html (phone, 390). Content comes from features/quests/queries.ts loadQuest().
export default function SqQuestWeeklyM(v: QuestView) {
  return (
    <QuestM v={v}>
      <QuestBody v={v} />
      <Earn v={v} />
      <Notes v={v} />
    </QuestM>
  );
}
