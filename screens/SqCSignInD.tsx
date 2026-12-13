import { media } from "@/lib/media";
import { SignInBody } from "@/features/console/views";

type Props = { img: string | null; demo: { emails: string[]; password: string } | null };

// Design: design-ref/SqCSignInD.dc.html (desktop, 1440). One viewport tall, no page scroll.
export default function SqCSignInD({ img, demo }: Props) {
  return (
    <div className="sqa sqd" style={{ width: "100%", height: "100dvh", overflow: "hidden", background: "#100c24", color: "#f7f3ea" }}>
      <div className="fsh" style={{ minHeight: "0", height: "100dvh" }}>
        <div className="ph" style={{ borderRadius: "0", minHeight: "0", height: "100dvh" }}>
          <img src={media(img)} alt="" style={{ objectPosition: "center", width: "100%", height: "100%", objectFit: "cover" }} />
          <div className="scr full" />
          <div className="abs" style={{ left: "56px", top: "48px" }}>
            <span className="rw g10">
              <span className="it" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#d4ff3a" }}>
                <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                </svg>
              </span>
              <span className="dsp" style={{ fontSize: "22px", color: "#f7f3ea" }}>sidequest</span>
            </span>
          </div>
          <div className="abs col g16" style={{ left: "56px", right: "56px", bottom: "56px" }}>
            <h1 className="dsp f64" style={{ maxWidth: "560px", fontSize: "clamp(36px, 7vh, 64px)" }}>The control room for your event</h1>
            <p className="f20" style={{ maxWidth: "480px", color: "#d9d4ee" }}>Build quests, watch them move people, see what they discovered.</p>
          </div>
        </div>
        <div className="fpane" style={{ height: "100dvh", overflowY: "auto", padding: "clamp(20px, 5vh, 56px) 56px" }}>
          <div className="fbox">
            <SignInBody demo={demo} />
          </div>
        </div>
      </div>
    </div>
  );
}
