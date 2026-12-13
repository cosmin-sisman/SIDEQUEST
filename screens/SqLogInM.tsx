import Link from "next/link";

import { EmailForm } from "@/features/auth/client";
import { startLogin } from "@/features/auth/actions";
// Design: design-ref/SqLogInM.dc.html (phone, 390)
export default function SqLogInM() {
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
            Welcome back
          </h1>
          <p className="mut f16">
            Enter your email and we send you a code.
          </p>
        </div>
        <EmailForm mode="login" action={startLogin} style={{ marginTop: "26px" }} />
        <p className="mut f14 tc" style={{ marginTop: "24px" }}>
          {"New here? "}
          <Link className="b txt u" href="/signup">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
