import { PhoneShell, type P } from "@/features/proofs-a/ui";
import { GpsBody, type Extra } from "@/features/proofs-a/bodies";

// Design: design-ref/SqPGpsM.dc.html (phone, 390). Frame in features/proofs-a/ui.tsx, control in features/proofs-a/.
export default function SqPGpsM(p: P & Extra) {
  const d = p.d;
  return (
    <PhoneShell d={d} sub={d.place?.name ?? d.step.summary}>
      <GpsBody {...p} />
    </PhoneShell>
  );
}
