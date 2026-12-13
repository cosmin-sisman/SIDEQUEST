import Link from "next/link";
import { Ic } from "@/features/quests/parts";
import { ReviewBody } from "@/features/quests/views";
import type { ReviewView } from "@/features/quests/queries";

// Design: design-ref/SqReviewM.dc.html (phone, 390). Content comes from features/quests/queries.ts loadReview().
export default function SqReviewM(v: ReviewView) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{}}>
        <Link className="ib" href={v.quest.href} aria-label="Close">
          <Ic n="x" />
        </Link>
        <span className="cp">{v.step.of > 1 ? `Step ${v.step.number} of ${v.step.of}` : v.quest.title}</span>
      </div>
      <div className="px col g16" style={{ paddingTop: "18px" }}>
        <div className="col g8">
          <h1 className="dsp f32">A person will take a look</h1>
          <p className="mut f16">Nothing more to do. You can leave this screen.</p>
        </div>
        <ReviewBody v={v} />
      </div>
      <div className="mfoot">
        <Link className="bt sec" href="/inbox">
          Inbox
        </Link>
        <Link className="bt grow" href="/quests">
          Back to quests
        </Link>
      </div>
    </div>
  );
}
