import Link from "next/link";
import { DShell, QuestsBody, QuestFilters, Plus, QuestTabs } from "@/features/console/views";
import type { QuestsData } from "@/features/console/queries";

// Design: design-ref/SqCQuestsD.dc.html (desktop, 1440). Shell and content live in features/console/views.tsx.
export default function SqCQuestsD(p: QuestsData) {
  return (
    <DShell active="Quests" mActive="Quests" title="Quests" sub={`${p.total} quests, ${p.live} live`} actions={<><Link className="bt md sec" href="/console/quests/new/proofs"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5" /></svg> Proof library</Link><Link className="bt md" href="/console/quests/new"><Plus /> New quest</Link></>} tabs={<QuestTabs tabs={p.tabs} status={p.status} />}>
      <QuestFilters {...p} />
      <QuestsBody {...p} wide />
    </DShell>
  );
}
