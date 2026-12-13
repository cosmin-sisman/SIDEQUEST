import Link from "next/link";
import { Ic } from "@/features/quests/parts";
import { FailedBody } from "@/features/quests/views";
import type { FailedView } from "@/features/quests/queries";

// Design: design-ref/SqFailedM.dc.html (phone, 390). Content comes from features/quests/queries.ts loadFailed().
export default function SqFailedM(v: FailedView) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{}}>
        <Link className="ib" href={v.quest?.href ?? "/quests"} aria-label="Close">
          <Ic n="x" />
        </Link>
        <span className="cp">{v.step && v.step.of > 1 ? `Step ${v.step.number} of ${v.step.of}` : v.quest?.title ?? "Proof"}</span>
      </div>
      <div className="px col g16" style={{ paddingTop: "18px" }}>
        <div className="col g8">
          <h1 className="dsp f32">Not this time</h1>
          <p className="mut f16">We could not accept the proof. Here is why, and what to do.</p>
        </div>
        <FailedBody v={v} />
      </div>
      <div className="mfoot">
        <Link className="ib lg" href="/help" aria-label="Get help">
          <Ic n="help" />
        </Link>
        {v.quest ? (
          <Link className="bt sec" href={v.quest.href}>
            Quest
          </Link>
        ) : null}
        <Link className="bt grow" href={v.canRetry && v.step ? v.step.href : "/quests"}>
          {v.canRetry && v.step ? "Try again" : "Back to quests"}
        </Link>
      </div>
    </div>
  );
}
