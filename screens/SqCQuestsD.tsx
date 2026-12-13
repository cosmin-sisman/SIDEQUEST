import Link from "next/link";
import { DShell, QuestsBody, Plus, QuestTabs } from "@/features/console/views";
import type { QuestsData } from "@/features/console/queries";

// Design: design-ref/SqCQuestsD.dc.html (desktop, 1440). Shell and content live in features/console/views.tsx.
export default function SqCQuestsD(p: QuestsData) {
  return (
    <DShell active="Quests" mActive="Quests" title="Quests" sub={`${p.total} quests, ${p.live} live`} actions={<><Link className="bt md" href="/console/quests/new"><Plus /> New quest</Link></>} tabs={<QuestTabs tabs={p.tabs} status={p.status} />}>
      <QuestsBody {...p} wide />
    </DShell>
  );
}
