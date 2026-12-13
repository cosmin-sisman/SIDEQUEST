import { H2, Notes, QuestBody, QuestD } from "@/features/quests/parts";
import type { QuestView } from "@/features/quests/queries";

// Design: design-ref/SqQuestCollectionD.dc.html (desktop, 1440). Content comes from features/quests/queries.ts loadQuest().
export default function SqQuestCollectionD(v: QuestView) {
  return (
    <QuestD v={v}>
      <div className="col g12">
        <H2>Your collection</H2>
        <QuestBody v={v} wide />
      </div>
      <Notes v={v} />
    </QuestD>
  );
}
