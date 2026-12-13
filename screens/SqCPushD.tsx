import { DShell, PushBody } from "@/features/console/views";
import type { PushData } from "@/features/console/queries";

// Design: design-ref/SqCPushD.dc.html (desktop, 1440). Shell and content live in features/console/views.tsx.
export default function SqCPushD(p: PushData) {
  return (
    <DShell active="Push" mActive="More" title="Push" sub={`${p.fans} fans can be reached`}>
      <PushBody {...p} wide />
    </DShell>
  );
}
