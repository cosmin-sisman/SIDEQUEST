import { MShell, InventoryBody } from "@/features/console/views";
import type { InventoryData } from "@/features/console/queries";

// Design: design-ref/SqCInventoryM.dc.html (phone, 390). Shell and content live in features/console/views.tsx.
export default function SqCInventoryM(p: InventoryData) {
  return (
    <MShell active="Rewards" mActive="More" title="Inventory" sub={`${p.rewards.length} rewards, ${p.totals.held} held right now`}>
      <InventoryBody {...p} />
    </MShell>
  );
}
