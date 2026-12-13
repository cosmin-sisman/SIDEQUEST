import Link from "next/link";
import { DShell } from "@/features/quests/parts";
import { FailedBody } from "@/features/quests/views";
import type { FailedView } from "@/features/quests/queries";

// Design: design-ref/SqFailedD.dc.html (desktop, 1440). Content comes from features/quests/queries.ts loadFailed().
export default function SqFailedD(v: FailedView) {
  return (
    <DShell title="Not this time" back={v.quest?.href ?? "/quests"} fan={v.fan}>
      <div className="col g16" style={{ maxWidth: "620px", margin: "0 auto" }}>
        <div className="col g8">
          <h1 className="dsp f32">Not this time</h1>
          <p className="mut f16">
            {v.quest ? `${v.quest.title}. ` : ""}We could not accept the proof. Here is why, and what to do.
          </p>
        </div>
        <FailedBody v={v} />
        <div className="rw g10">
          <Link className="bt sec" href="/help">
            Get help
          </Link>
          {v.quest ? (
            <Link className="bt sec" href={v.quest.href}>
              Back to the quest
            </Link>
          ) : null}
          <Link className="bt grow" href={v.canRetry && v.step ? v.step.href : "/quests"}>
            {v.canRetry && v.step ? "Try again" : "Back to quests"}
          </Link>
        </div>
      </div>
    </DShell>
  );
}
