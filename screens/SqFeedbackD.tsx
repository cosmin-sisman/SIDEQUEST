import Link from "next/link";
import { FeedbackForm } from "@/features/states/clients";

// Design: design-ref/SqFeedbackD.dc.html (desktop, 1440): the feedback patterns, used here for the real feedback form.
export default function SqFeedbackD({ page }: { page: string }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "700px", background: "#100c24", color: "#f7f3ea" }}>
      <div style={{ maxWidth: "620px", margin: "0 auto", padding: "40px 40px 20px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f40">Feedback</h1>
          <Link className="bt sm sec" href="/today">
            Close
          </Link>
        </div>
        <p className="mut f16" style={{ marginTop: "8px" }}>
          Tell the team what works and what does not. It takes a minute.
        </p>
      </div>
      <div style={{ maxWidth: "620px", margin: "0 auto", padding: "0 40px 40px" }}>
        <FeedbackForm page={page} />
      </div>
    </div>
  );
}
