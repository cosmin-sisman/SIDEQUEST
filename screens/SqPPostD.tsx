import { DeskShell, type P } from "@/features/proofs-a/ui";
import { PostBody, type Extra } from "@/features/proofs-a/bodies";

// Design: design-ref/SqPPostD.dc.html (desktop, 1440). Frame in features/proofs-a/ui.tsx, control in features/proofs-a/.
export default function SqPPostD(p: P & Extra) {
  const d = p.d;
  return (
    <DeskShell d={d} sub={d.step.summary ?? "Share it anywhere public, then paste the link."}>
      <PostBody {...p} desk />
    </DeskShell>
  );
}
