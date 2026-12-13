import { PhoneShell, type P } from "@/features/proofs-a/ui";
import { PostBody, type Extra } from "@/features/proofs-a/bodies";

// Design: design-ref/SqPPostM.dc.html (phone, 390). Frame in features/proofs-a/ui.tsx, control in features/proofs-a/.
export default function SqPPostM(p: P & Extra) {
  const d = p.d;
  return (
    <PhoneShell d={d} sub={d.step.summary ?? "Share it anywhere public, then paste the link."}>
      <PostBody {...p} />
    </PhoneShell>
  );
}
