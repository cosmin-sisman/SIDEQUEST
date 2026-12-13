import { DeskShell, type P } from "@/features/proofs-a/ui";
import { VideoBody, type Extra } from "@/features/proofs-a/bodies";

// Design: design-ref/SqPVideoD.dc.html (desktop, 1440). Frame in features/proofs-a/ui.tsx, control in features/proofs-a/.
export default function SqPVideoD(p: P & Extra) {
  const d = p.d;
  return (
    <DeskShell d={d} sub={d.step.summary}>
      <VideoBody {...p} desk />
    </DeskShell>
  );
}
