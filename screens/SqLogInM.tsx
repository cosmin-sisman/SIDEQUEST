import Link from "next/link";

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
        <div className="col g14" style={{ marginTop: "26px" }}>
          <div className="fld">
            <span className="lab">
              Email
            </span>
            <div className="inp on">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
              </svg>
              <span className="f1">
                ana@example.com
              </span>
            </div>
          </div>
          <Link className="bt full" href="/verify" style={{ marginTop: "6px" }}>
            Send me a code
          </Link>
        </div>
        <div className="rw g12" style={{ margin: "22px 0" }}>
          <span className="hr f1" />
          <span className="mut f13">
            or
          </span>
          <span className="hr f1" />
        </div>
        <div className="col g10">
          <Link className="bt full sec" href="/verify">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 3h10v18H7zM11 18h2" />
            </svg>
            Continue with your phone number
          </Link>
          <Link className="bt full sec" href="/today">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 19c1-2 1.500-4 1.500-7a3.500 3.500 0 0 1 7 0c0 3-.300 5.500-1 8M12 12c0 3-.500 6-2 9M5 15c.300-1 .500-2 .500-3a6.500 6.500 0 0 1 13 0c0 1.500 0 3-.300 4.500M8 5.600A8 8 0 0 1 12 4.500" />
            </svg>
            Use a passkey
          </Link>
        </div>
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
