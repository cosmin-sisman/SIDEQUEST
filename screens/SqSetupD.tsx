import Link from "next/link";
import { media } from "@/lib/media";

import { ProfileForm } from "@/features/auth/client";
import { saveSetup } from "@/features/auth/actions";
// Design: design-ref/SqSetupD.dc.html (desktop, 1440)
export default function SqSetupD({ fan }: { fan: { first_name: string; last_name: string | null; city: string | null; colour: string; birthday?: string | null } }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "980px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="fsh" style={{ minHeight: "900px" }}>
        <div className="ph" style={{ borderRadius: "0", minHeight: "900px", height: "100%" }}>
          <img src={media("b64e5fd53015bf683f4a55f0914b254b.jpg")} alt="Four friends in front of a light installation" style={{ objectPosition: "center 20%" }} />
          <div className="scr full" />
          <div className="abs" style={{ left: "56px", top: "48px" }}>
            <span className="rw g10">
              <span className="it" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#d4ff3a" }}>
                <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                </svg>
              </span>
              <span className="dsp" style={{ fontSize: "22px", color: "#f7f3ea" }}>
                sidequest
              </span>
            </span>
          </div>
          <div className="abs col g16" style={{ left: "56px", right: "56px", bottom: "56px" }}>
            <h1 className="dsp f64" style={{ maxWidth: "560px" }}>
              Hello, Ana.
            </h1>
            <p className="f20" style={{ maxWidth: "480px", color: "#d9d4ee" }}>
              Set up once. Your profile follows you to every event.
            </p>
          </div>
        </div>
        <div className="fpane">
          <div className="fbox">
            <div className="rw g14">
              <Link className="ib" href="/verify" aria-label="Back">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </Link>
              <div className="f1">
                <div className="rw" style={{ gap: "5px" }}>
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                </div>
              </div>
              <span className="mut f13 sb">
                1 of 4
              </span>
            </div>
            <div className="col g8" style={{ marginTop: "24px" }}>
              <h1 className="dsp f44">
                What should we call you?
              </h1>
              <p className="mut f16">
                Friends see your first name and your colour. Nothing else.
              </p>
            </div>
            <ProfileForm action={saveSetup} fan={fan} submit="Continue" footStyle={{ marginTop: "8px" }} />
            <div style={{ marginTop: "26px" }}>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
