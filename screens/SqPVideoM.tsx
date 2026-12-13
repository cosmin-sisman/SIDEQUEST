import { PhoneShell, type P } from "@/features/proofs-a/ui";
import { VideoBody, type Extra } from "@/features/proofs-a/bodies";

// Design: design-ref/SqPVideoM.dc.html (phone, 390). Frame in features/proofs-a/ui.tsx, control in features/proofs-a/.
export default function SqPVideoM(p: P & Extra) {
  const d = p.d;
  return (
    <PhoneShell d={d} sub={d.step.summary}>
      <VideoBody {...p} />
    </PhoneShell>
  );
}
