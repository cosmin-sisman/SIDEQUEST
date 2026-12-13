import { media } from "@/lib/media";
import { SignInBody } from "@/features/console/views";

type Props = { img: string | null; demo: { emails: string[]; password: string } | null };

// Design: design-ref/SqCSignInM.dc.html (phone, 390)
export default function SqCSignInM({ img, demo }: Props) {
  return (
    <div className="sqa sqm col" style={{ width: "390px", minHeight: "100dvh", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ph" style={{ borderRadius: "0", height: "clamp(120px, 24dvh, 220px)" }}>
        <img src={media(img)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div className="scr full" />
        <div className="abs rw g10" style={{ left: "20px", bottom: "16px" }}>
          <span className="it" style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#d4ff3a" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
            </svg>
          </span>
          <span className="dsp" style={{ fontSize: "20px", color: "#f7f3ea" }}>sidequest</span>
        </div>
      </div>
      <div className="col" style={{ padding: "22px 20px 28px" }}>
        <SignInBody demo={demo} />
      </div>
    </div>
  );
}
