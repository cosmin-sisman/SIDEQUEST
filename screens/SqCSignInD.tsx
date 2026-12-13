import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqCSignInD.dc.html (desktop, 1440)
export default function SqCSignInD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="fsh" style={{ minHeight: "900px" }}>
        <div className="ph" style={{ borderRadius: "0", minHeight: "900px", height: "100%" }}>
          <img src={media("8894da374aa0da72cec886a908c3efe9.jpg")} alt="Flight cases and a guitar in the wings of a stage" style={{ objectPosition: "center" }} />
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
              The control room for your event
            </h1>
            <p className="f20" style={{ maxWidth: "480px", color: "#d9d4ee" }}>
              Build quests, watch them move people, see what they discovered.
            </p>
          </div>
        </div>
        <div className="fpane">
          <div className="fbox">
            <div className="col g8">
              <h1 className="dsp f44">
                Sign in to the console
              </h1>
              <p className="mut f16">
                Use your work email. We send a link, no password to remember.
              </p>
            </div>
            <div className="col g14" style={{ marginTop: "24px" }}>
              <div className="fld">
                <span className="lab">
                  I am signing in as
                </span>
                <div className="gr c2" style={{ gap: "10px" }}>
                  <div className="card sel rw g10" style={{ padding: "12px 14px", borderRadius: "16px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 18h18M5 18V9l7-4 7 4v9M9 18v-5h6v5" />
                    </svg>
                    <span className="col f1">
                      <span className="b f14">
                        Organizer
                      </span>
                      <span className="mut f12">
                        Run an event
                      </span>
                    </span>
                  </div>
                  <div className="card rw g10" style={{ padding: "12px 14px", borderRadius: "16px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
                    </svg>
                    <span className="col f1">
                      <span className="b f14">
                        Brand partner
                      </span>
                      <span className="mut f12">
                        Sponsor quests
                      </span>
                    </span>
                  </div>
                  <div className="card rw g10" style={{ padding: "12px 14px", borderRadius: "16px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3" />
                    </svg>
                    <span className="col f1">
                      <span className="b f14">
                        Artist
                      </span>
                      <span className="mut f12">
                        Trigger live moments
                      </span>
                    </span>
                  </div>
                  <div className="card rw g10" style={{ padding: "12px 14px", borderRadius: "16px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
                    </svg>
                    <span className="col f1">
                      <span className="b f14">
                        Crew lead
                      </span>
                      <span className="mut f12">
                        Run a stand
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="fld">
                <span className="lab">
                  Work email
                </span>
                <div className="inp on">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
                  </svg>
                  <span className="f1">
                    radu@northlight.example
                  </span>
                </div>
              </div>
            </div>
            <div style={{ marginTop: "22px" }}>
              <Link className="bt full" href="/console/events">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
                </svg>
                Send me a sign-in link
              </Link>
              <div className="rw g10" style={{ marginTop: "12px" }}>
                <Link className="bt sec md grow" href="/console/events">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 19c1-2 1.500-4 1.500-7a3.500 3.500 0 0 1 7 0c0 3-.300 5.500-1 8M12 12c0 3-.500 6-2 9M5 15c.300-1 .500-2 .500-3a6.500 6.500 0 0 1 13 0c0 1.500 0 3-.300 4.500M8 5.600A8 8 0 0 1 12 4.500" />
                  </svg>
                  Use a passkey
                </Link>
                <Link className="bt sec md grow" href="/console/events">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3" />
                  </svg>
                  Company sign-on
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
