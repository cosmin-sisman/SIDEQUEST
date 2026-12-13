import Link from "next/link";
import { FeedbackForm } from "@/features/states/FeedbackForm";

// Design: design-ref/SqFeedbackD.dc.html (desktop, 1440): the designed toast, inline message, sheet and dialog carry the real form.
export default function SqFeedbackD({ page }: { page: string }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "700px", background: "#100c24", color: "#f7f3ea" }}>
      <div style={{ padding: "40px 48px" }}>
        <div className="rw g12" style={{ marginBottom: "28px" }}>
          <Link className="rw g10" href="/today">
            <span className="it" style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#d4ff3a" }}>
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
              </svg>
            </span>
            <span className="dsp" style={{ fontSize: "20px", color: "#f7f3ea" }}>
              sidequest
            </span>
          </Link>
          <span className="mut f15">Feedback for the team</span>
        </div>
        <FeedbackForm page={page} desktop />
      </div>
    </div>
  );
}
