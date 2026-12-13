import { StateButton } from "@/features/states/clients";
import Link from "next/link";

// Design: design-ref/SqUpdateD.dc.html (desktop, 1440)
export default function SqUpdateD() {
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
            <span className="it glow" style={{ width: "112px", height: "112px", borderRadius: "99px", background: "#d4ff3a" }}>
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
              </svg>
            </span>
            <span className="cp">
              Version 2.4 is ready
            </span>
            <h1 className="dsp f48" style={{ marginTop: "8px" }}>
              Time for a quick update
            </h1>
            <p className="mut f18" style={{ maxWidth: "460px" }}>
              This version is too old to check proofs. It takes less than a minute.
            </p>
            <div className="card" style={{ width: "100%", maxWidth: "420px", textAlign: "left" }}>
              <div className="lr">
                <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                  </svg>
                </span>
                <span className="col f1">
                  <span className="b">
                    Live moments open twice as fast
                  </span>
                </span>
              </div>
              <div className="lr">
                <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 7h16v12H3zM3 7l12-3v3M15 13h3" />
                  </svg>
                </span>
                <span className="col f1">
                  <span className="b">
                    Tickets now work offline
                  </span>
                </span>
              </div>
            </div>
          </div>
          <div className="rw jc g12" style={{ marginTop: "28px" }}>
            <StateButton className="bt md">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
              </svg>
              Update now
            </StateButton>
          </div>
        </div>
      </div>
    </div>
  );
}
