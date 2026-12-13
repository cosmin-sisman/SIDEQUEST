import Link from "next/link";
import { media } from "@/lib/media";

import { EmailForm } from "@/features/auth/client";
import { startSignup } from "@/features/auth/actions";
// Design: design-ref/SqSignUpD.dc.html (desktop, 1440)
export default function SqSignUpD({ invite }: { invite?: string }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="fsh" style={{ minHeight: "900px" }}>
        <div className="ph" style={{ borderRadius: "0", minHeight: "900px", height: "100%" }}>
          <img src={media("5c18b59d7037565d226a890512a7f3ce.jpg")} alt="Friends dancing in the crowd" style={{ objectPosition: "center 30%" }} />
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
              Join the people who went out tonight.
            </h1>
            <p className="f20" style={{ maxWidth: "480px", color: "#d9d4ee" }}>
              Free to play. Rewards are real.
            </p>
          </div>
        </div>
        <div className="fpane">
          <div className="fbox">
            <div className="col g8">
              <h1 className="dsp f44">
                Create your account
              </h1>
              <p className="mut f16">
                No password to remember. We email you a 6-digit code.
              </p>
            </div>
            <EmailForm mode="signup" action={startSignup} invite={invite} style={{ marginTop: "26px" }} />
            <p className="mut f14 tc" style={{ marginTop: "24px" }}>
              {"Already playing? "}
              <Link className="b txt u" href="/login">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
