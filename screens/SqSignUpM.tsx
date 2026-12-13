import Link from "next/link";

import { EmailForm } from "@/features/auth/client";
import { startSignup } from "@/features/auth/actions";
// Design: design-ref/SqSignUpM.dc.html (phone, 390)
export default function SqSignUpM({ invite }: { invite?: string }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/welcome" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
      </div>
      <div className="px" style={{ paddingTop: "22px" }}>
        <div className="col g8">
          <h1 className="dsp f36">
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
  );
}
