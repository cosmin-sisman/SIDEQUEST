import { DeskShell, type P } from "@/features/proofs-a/ui";
import { AudioBody, type Extra } from "@/features/proofs-a/bodies";

// Design: design-ref/SqPAudioD.dc.html (desktop, 1440). Frame in features/proofs-a/ui.tsx, control in features/proofs-a/.
export default function SqPAudioD(p: P & Extra) {
  const d = p.d;
  return (
    <DeskShell d={d} sub={d.place?.name ?? d.step.summary}>
      <AudioBody {...p} desk />
    </DeskShell>
  );
}
