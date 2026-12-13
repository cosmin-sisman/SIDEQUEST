import { PhoneShell, type P } from "@/features/proofs-a/ui";
import { QrBody, type Extra } from "@/features/proofs-a/bodies";

// Design: design-ref/SqPQrM.dc.html (phone, 390). Frame in features/proofs-a/ui.tsx, control in features/proofs-a/.
export default function SqPQrM(p: P & Extra) {
  const d = p.d;
  return (
    <PhoneShell d={d} photo sub={d.step.summary}>
      <QrBody {...p} />
    </PhoneShell>
  );
}
