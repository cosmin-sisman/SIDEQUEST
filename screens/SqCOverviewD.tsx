import Link from "next/link";
import { DShell, OverviewBody, Plus } from "@/features/console/views";
import type { OverviewData } from "@/features/console/queries";

// Design: design-ref/SqCOverviewD.dc.html (desktop, 1440). Shell and content live in features/console/views.tsx.
export default function SqCOverviewD(p: OverviewData) {
  return (
    <DShell active="Overview" mActive="Overview" title={p.event.name} sub={`${p.event.status === "live" ? "Live now" : p.event.status}, ${[p.event.venue, p.event.city].filter(Boolean).join(", ")}`} actions={<><Link className="bt md sec" href="/console/live">Live ops</Link><Link className="bt md" href="/console/quests/new"><Plus /> New quest</Link></>}>
      <OverviewBody {...p} wide />
    </DShell>
  );
}
