import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqSignUpD.dc.html (desktop, 1440)
export default function SqSignUpD() {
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
              <div className="col g12" style={{ marginTop: "4px" }}>
                <div className="rw g12">
                  <span className="ck on">
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <span className="f14">
                    I am 16 or older
                  </span>
                </div>
                <div className="rw g12">
                  <span className="ck on">
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <span className="f14">
                    {"I agree to the "}
                    <span className="u">
                      Terms
                    </span>
                    {" and the "}
                    <span className="u">
                      Privacy notice
                    </span>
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
