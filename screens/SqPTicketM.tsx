import { PhoneShell, type P } from "@/features/proofs-a/ui";
import { TicketBody, type Extra } from "@/features/proofs-a/bodies";

// Design: design-ref/SqPTicketM.dc.html (phone, 390). Frame in features/proofs-a/ui.tsx, control in features/proofs-a/.
export default function SqPTicketM(p: P & Extra) {
  const d = p.d;
  return (
    <PhoneShell d={d} sub={d.step.summary}>
      <TicketBody {...p} />
    </PhoneShell>
  );
}
