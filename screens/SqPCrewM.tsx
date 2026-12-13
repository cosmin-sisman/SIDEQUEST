import { PhoneShell, type P } from "@/features/proofs-a/ui";
import { CrewBody, type Extra } from "@/features/proofs-a/bodies";

// Design: design-ref/SqPCrewM.dc.html (phone, 390). Frame in features/proofs-a/ui.tsx, control in features/proofs-a/.
export default function SqPCrewM(p: P & Extra) {
  const d = p.d;
  return (
    <PhoneShell d={d} sub={d.step.summary ?? "The crew scans it once and tells you the stand code."}>
      <CrewBody {...p} />
    </PhoneShell>
  );
}
