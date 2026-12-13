import { PhoneShell, type P } from "@/features/proofs-a/ui";
import { NfcBody, type Extra } from "@/features/proofs-a/bodies";

// Design: design-ref/SqPNfcM.dc.html (phone, 390). Frame in features/proofs-a/ui.tsx, control in features/proofs-a/.
export default function SqPNfcM(p: P & Extra) {
  const d = p.d;
  return (
    <PhoneShell d={d} photo sub={d.place?.name ?? d.step.summary}>
      <NfcBody {...p} />
    </PhoneShell>
  );
}
