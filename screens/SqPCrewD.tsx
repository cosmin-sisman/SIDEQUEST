import { DeskShell, type P } from "@/features/proofs-a/ui";
import { CrewBody, type Extra } from "@/features/proofs-a/bodies";

// Design: design-ref/SqPCrewD.dc.html (desktop, 1440). Frame in features/proofs-a/ui.tsx, control in features/proofs-a/.
export default function SqPCrewD(p: P & Extra) {
  const d = p.d;
  return (
    <DeskShell d={d} sub={d.step.summary ?? "The crew scans it once and tells you the stand code."}>
      <CrewBody {...p} desk />
    </DeskShell>
  );
}
