import Link from "next/link";
import { MShell, QuestsBody, QuestFilters, Plus, QuestTabs } from "@/features/console/views";
import type { QuestsData } from "@/features/console/queries";

// Design: design-ref/SqCQuestsM.dc.html (phone, 390). Shell and content live in features/console/views.tsx.
export default function SqCQuestsM(p: QuestsData) {
  return (
    <MShell active="Quests" mActive="Quests" title="Quests" sub={`${p.total} quests, ${p.live} live`} actions={<><Link className="ib sm lime" href="/console/quests/new" aria-label="New quest"><Plus /></Link></>} tabs={<QuestTabs tabs={p.tabs} status={p.status} />}>
      <QuestFilters {...p} />
      <QuestsBody {...p} />
    </MShell>
  );
}
