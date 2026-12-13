import { DeskShell, type P } from "@/features/proofs-a/ui";
import { TicketBody, type Extra } from "@/features/proofs-a/bodies";

// Design: design-ref/SqPTicketD.dc.html (desktop, 1440). Frame in features/proofs-a/ui.tsx, control in features/proofs-a/.
export default function SqPTicketD(p: P & Extra) {
  const d = p.d;
  return (
    <DeskShell d={d} sub={d.step.summary}>
      <TicketBody {...p} desk />
    </DeskShell>
  );
}
