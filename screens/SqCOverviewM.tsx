import { MShell, OverviewBody } from "@/features/console/views";
import type { OverviewData } from "@/features/console/queries";

// Design: design-ref/SqCOverviewM.dc.html (phone, 390). Shell and content live in features/console/views.tsx.
export default function SqCOverviewM(p: OverviewData) {
  return (
    <MShell active="Overview" mActive="Overview" title={p.event.name} sub={`${p.event.status === "live" ? "Live now" : p.event.status}, ${[p.event.venue, p.event.city].filter(Boolean).join(", ")}`}>
      <OverviewBody {...p} />
    </MShell>
  );
}
