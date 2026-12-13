import Link from "next/link";
import { DShell } from "@/features/quests/parts";
import { SuccessBadge, SuccessDetails, successTitle } from "@/features/quests/views";
import type { SuccessView } from "@/features/quests/queries";

// Design: design-ref/SqSuccessD.dc.html (desktop, 1440). Content comes from features/quests/queries.ts loadSuccess().
export default function SqSuccessD(v: SuccessView) {
  return (
    <DShell title="Proof accepted" back={v.quest.href} fan={v.fan}>
      <div className="col g20" style={{ maxWidth: "560px", margin: "0 auto", padding: "40px 32px 32px", borderRadius: "30px", background: "#d4ff3a", color: "#100c24" }}>
        <SuccessBadge v={v} />
        <h1 className="dsp f36 tc">{successTitle(v)}</h1>
        <SuccessDetails v={v} />
        <div className="rw g10">
          <Link className="bt dark sec" href={v.quest.href} style={{ flex: "0 0 auto" }}>
            Back to the quest
          </Link>
          <Link className="bt dark grow" href={v.next.href}>
            {v.next.label}
          </Link>
        </div>
      </div>
    </DShell>
  );
}
