import { StateButton } from "@/features/states/clients";
import Link from "next/link";

// Design: design-ref/SqMaintenanceM.dc.html (phone, 390)
export default function SqMaintenanceM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd">
        <span className="rw g10">
          <span className="it" style={{ width: "30px", height: "30px", borderRadius: "9px", background: "#d4ff3a" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
            </svg>
          </span>
          <span className="dsp" style={{ fontSize: "19px", color: "#f7f3ea" }}>
            sidequest
          </span>
        </span>
      </div>
      <div className="col jc" style={{ minHeight: "calc(100dvh - 262px)", padding: "0 28px" }}>
        <div className="col ac tc g16">
          <span className="it glow" style={{ width: "96px", height: "96px", borderRadius: "99px", background: "#8c6bff" }}>
            <svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" />
            </svg>
          </span>
          <h1 className="dsp f36" style={{ marginTop: "8px" }}>
            Back in a few minutes
          </h1>
          <p className="mut f16" style={{ maxWidth: "310px" }}>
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
      </div>
      <div className="mfoot colf">
        <Link className="bt full" href="/rewards">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8a2 2 0 0 0 0 4v5h18v-5a2 2 0 0 1 0-4V5H3zM14 5v12" />
          </svg>
          Open my tickets
        </Link>
        <StateButton className="bt full sec">Try again</StateButton>
      </div>
    </div>
  );
}
