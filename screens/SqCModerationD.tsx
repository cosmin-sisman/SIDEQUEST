import { DShell, ModerationBody } from "@/features/console/views";
import type { ModerationData } from "@/features/console/queries";

// Design: design-ref/SqCModerationD.dc.html (desktop, 1440). Shell and content live in features/console/views.tsx.
export default function SqCModerationD(p: ModerationData) {
  return (
    <DShell active="Moderation" mActive="Review" title="Moderation" sub={`${p.queue.length} waiting, oldest first`}>
      <ModerationBody {...p} wide />
    </DShell>
  );
}
