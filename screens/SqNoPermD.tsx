import { StateButton } from "@/features/states/clients";
import Link from "next/link";

// Design: design-ref/SqNoPermD.dc.html (desktop, 1440)
export default function SqNoPermD() {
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
            <span className="it glow" style={{ width: "112px", height: "112px", borderRadius: "99px", background: "#4cd3ff" }}>
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            <h1 className="dsp f48" style={{ marginTop: "8px" }}>
              Location is off
            </h1>
            <p className="mut f18" style={{ maxWidth: "460px" }}>
              This quest checks that you are at the place. Turn location on in your phone settings and come back.
            </p>
            <div className="card" style={{ width: "100%", maxWidth: "420px", textAlign: "left" }}>
              <div className="lr">
                <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="8" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>
                <span className="col f1">
                  <span className="b">
                    Only while a quest is open
                  </span>
                  <span className="mut f13">
                    Never in the background
                  </span>
                </span>
              </div>
              <Link className="lr" href="/proof/code">
                <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />
                  </svg>
                </span>
                <span className="col f1">
                  <span className="b">
                    Or use the code on the counter
                  </span>
                  <span className="mut f13">
                    Works without location
                  </span>
                </span>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="rw jc g12" style={{ marginTop: "28px" }}>
            <StateButton kind="permission" className="bt md">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 5H5v14h14v-5M14 4h6v6M20 4l-9 9" />
              </svg>
              Open phone settings
            </StateButton>
            <Link className="bt md sec" href="/today">
              Not now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
