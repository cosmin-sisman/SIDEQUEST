import Link from "next/link";
import { DShell, LiveBody } from "@/features/console/views";
import type { LiveData } from "@/features/console/queries";

// Design: design-ref/SqCLiveD.dc.html (desktop, 1440). Shell and content live in features/console/views.tsx.
export default function SqCLiveD(p: LiveData) {
  return (
    <DShell active="Live ops" mActive="Live" title="Live ops" sub={`${p.quests.filter((q) => q.status === "live").length} quests live, ${p.places.filter((x) => x.density === "full").length} places full`} actions={<><Link className="bt md sec" href="/wall">Open the live wall</Link></>}>
      <LiveBody {...p} wide />
    </DShell>
  );
}
