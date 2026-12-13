import { MShell, PushBody } from "@/features/console/views";
import type { PushData } from "@/features/console/queries";

// Design: design-ref/SqCPushM.dc.html (phone, 390). Shell and content live in features/console/views.tsx.
export default function SqCPushM(p: PushData) {
  return (
    <MShell active="Push" mActive="More" title="Push" sub={`${p.fans} fans can be reached`}>
      <PushBody {...p} />
    </MShell>
  );
}
