import { DShell, InventoryBody } from "@/features/console/views";
import type { InventoryData } from "@/features/console/queries";

// Design: design-ref/SqCInventoryD.dc.html (desktop, 1440). Shell and content live in features/console/views.tsx.
export default function SqCInventoryD(p: InventoryData) {
  return (
    <DShell active="Rewards" mActive="More" title="Inventory" sub={`${p.rewards.length} rewards, ${p.totals.held} held right now`}>
      <InventoryBody {...p} wide />
    </DShell>
  );
}
