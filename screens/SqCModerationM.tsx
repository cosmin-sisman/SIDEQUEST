import { MShell, ModerationBody } from "@/features/console/views";
import type { ModerationData } from "@/features/console/queries";

// Design: design-ref/SqCModerationM.dc.html (phone, 390). Shell and content live in features/console/views.tsx.
export default function SqCModerationM(p: ModerationData) {
  return (
    <MShell active="Moderation" mActive="Review" title="Moderation" sub={`${p.queue.length} waiting, oldest first`}>
      <ModerationBody {...p} />
    </MShell>
  );
}
