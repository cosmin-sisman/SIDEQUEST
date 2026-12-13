import Link from "next/link";

// Design: design-ref/SqBlockedD.dc.html (desktop, 1440)
export default function SqBlockedD({ flag, children }: { flag: { when: string; detail: string }; children?: React.ReactNode }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="abs" style={{ left: "40px", top: "28px" }}>
        <Link href="/today">
          <span className="rw g10">
            <span className="it" style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#d4ff3a" }}>
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
              </svg>
            </span>
            <span className="dsp" style={{ fontSize: "20px", color: "#f7f3ea" }}>
              sidequest
            </span>
          </span>
        </Link>
      </div>
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "88px 40px 40px" }}>
        <div style={{ width: "100%", maxWidth: "620px" }}>
          <div className="col ac tc g16">
            <span className="it glow" style={{ width: "112px", height: "112px", borderRadius: "99px", background: "#ffb020" }}>
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z" />
              </svg>
            </span>
            <h1 className="dsp f48" style={{ marginTop: "8px" }}>
              Your account is on hold
            </h1>
            <p className="mut f18" style={{ maxWidth: "460px" }}>
              Quests and prizes are paused while we check something. Prizes you already hold stay yours.
            </p>
            <div className="card col" style={{ padding: "16px", width: "100%", maxWidth: "420px", textAlign: "left" }}>
              <div className="stp done">
                <span className="ln" />
                <span className="stn done">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 21V4M5 4h12l-2 4 2 4H5" />
                  </svg>
                </span>
                <span className="col">
                  <span className="b">
                    Flagged {flag.when}
                  </span>
                  <span className="mut f13">
                    {flag.detail}
                  </span>
                </span>
              </div>
              <div className="stp">
                <span className="ln" />
                <span className="stn now">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>
                <span className="col">
                  <span className="b">
                    A person is looking at it
                  </span>
                  <span className="mut f13">
                    Usually under 24 hours
                  </span>
                </span>
              </div>
              <div className="stp">
                <span className="stn">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <span className="col">
                  <span className="b mut">
                    Decision
                  </span>
                  <span className="mut f13">
                    You get a message either way
                  </span>
                </span>
              </div>
            </div>
          {children}
          </div>
          <div className="rw jc g12" style={{ marginTop: "28px" }}>
            <Link className="bt md" href="#reply">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 5h16v11H9l-5 4z" />
              </svg>
              Tell us what happened
            </Link>
            <Link className="bt md sec" href="/help">
              Fair play rules
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
