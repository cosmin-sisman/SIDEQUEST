import { StateButton } from "@/features/states/clients";
import Link from "next/link";

// Design: design-ref/SqMaintenanceD.dc.html (desktop, 1440)
export default function SqMaintenanceD() {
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
            <span className="it glow" style={{ width: "112px", height: "112px", borderRadius: "99px", background: "#8c6bff" }}>
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" />
              </svg>
            </span>
            <h1 className="dsp f48" style={{ marginTop: "8px" }}>
              Back in a few minutes
            </h1>
            <p className="mut f18" style={{ maxWidth: "460px" }}>
              We are moving things around backstage. Your tickets still open, and your streak is safe tonight.
            </p>
            <div className="card rw jb" style={{ padding: "14px 18px", width: "100%", maxWidth: "400px" }}>
              <span className="col as">
                <span className="mut f13">
                  Back at
                </span>
                <span className="dsp f22">
                  04:30
                </span>
              </span>
              <span className="cp busy">
                about 12 min
              </span>
            </div>
          </div>
          <div className="rw jc g12" style={{ marginTop: "28px" }}>
            <Link className="bt md" href="/rewards">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8a2 2 0 0 0 0 4v5h18v-5a2 2 0 0 1 0-4V5H3zM14 5v12" />
              </svg>
              Open my tickets
            </Link>
        <StateButton className="bt md sec">Try again</StateButton>
          </div>
        </div>
      </div>
    </div>
  );
}
