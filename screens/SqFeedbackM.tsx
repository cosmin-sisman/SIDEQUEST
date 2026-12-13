import { FeedbackForm } from "@/features/states/FeedbackForm";

// Design: design-ref/SqFeedbackM.dc.html (phone, 390): the designed toast, inline message, sheet and dialog carry the real form.
export default function SqFeedbackM({ page }: { page: string }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f32">Feedback</h1>
        </div>
      </div>
      <FeedbackForm page={page} />
    </div>
  );
}
