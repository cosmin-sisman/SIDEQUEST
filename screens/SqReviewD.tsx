import Link from "next/link";
import { DShell } from "@/features/quests/parts";
import { ReviewBody } from "@/features/quests/views";
import type { ReviewView } from "@/features/quests/queries";

// Design: design-ref/SqReviewD.dc.html (desktop, 1440). Content comes from features/quests/queries.ts loadReview().
export default function SqReviewD(v: ReviewView) {
  return (
    <DShell title="In review" back={v.quest.href} fan={v.fan}>
      <div className="col g16" style={{ maxWidth: "620px", margin: "0 auto" }}>
        <div className="col g8">
          <h1 className="dsp f32">A person will take a look</h1>
          <p className="mut f16">
            {v.quest.title}
            {v.step.of > 1 ? `, step ${v.step.number} of ${v.step.of}` : ""}. Nothing more to do, you can leave this screen.
          </p>
        </div>
        <ReviewBody v={v} />
        <div className="rw g10">
          <Link className="bt sec" href="/inbox">
            Inbox
          </Link>
          <Link className="bt grow" href="/quests">
            Back to quests
          </Link>
        </div>
      </div>
    </DShell>
  );
}
