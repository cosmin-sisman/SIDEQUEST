import { MShell, LiveBody } from "@/features/console/views";
import type { LiveData } from "@/features/console/queries";

// Design: design-ref/SqCLiveM.dc.html (phone, 390). Shell and content live in features/console/views.tsx.
export default function SqCLiveM(p: LiveData) {
  return (
    <MShell active="Live ops" mActive="Live" title="Live ops" sub={`${p.quests.filter((q) => q.status === "live").length} quests live, ${p.places.filter((x) => x.density === "full").length} places full`}>
      <LiveBody {...p} />
    </MShell>
  );
}
