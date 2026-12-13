import Link from "next/link";
import { FeedbackForm } from "@/features/states/clients";

// Design: design-ref/SqFeedbackM.dc.html (phone, 390): the feedback patterns, used here for the real feedback form.
export default function SqFeedbackM({ page }: { page: string }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f32">Feedback</h1>
          <Link className="bt sm sec" href="/today">
            Close
          </Link>
        </div>
        <p className="mut f15" style={{ marginTop: "8px" }}>
          Tell the team what works and what does not. It takes a minute.
        </p>
      </div>
      <div className="px col g20" style={{ paddingTop: "16px" }}>
        <FeedbackForm page={page} />
      </div>
    </div>
  );
}
