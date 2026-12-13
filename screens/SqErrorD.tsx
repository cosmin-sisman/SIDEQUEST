import { StateButton } from "@/features/states/clients";
import Link from "next/link";

// Design: design-ref/SqErrorD.dc.html (desktop, 1440)
export default function SqErrorD({ onRetry, digest }: { onRetry?: () => void; digest?: string }) {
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
            <span className="it glow" style={{ width: "112px", height: "112px", borderRadius: "99px", background: "#ff5b3a" }}>
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
              </svg>
            </span>
            <h1 className="dsp f48" style={{ marginTop: "8px" }}>
              That one is on us
            </h1>
            <p className="mut f18" style={{ maxWidth: "460px" }}>
              Something broke on our side. Your progress is safe, nothing was lost. Try again in a moment.
            </p>
            {digest ? (
            <span className="cp mono" style={{ alignSelf: "center" }}>
              ref {digest}
            </span>
          ) : null}
          </div>
          <div className="rw jc g12" style={{ marginTop: "28px" }}>
            {onRetry ? (
          <button type="button" className="bt md" onClick={onRetry}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 11a8 8 0 0 0-14.500-4.500L4 8M4 4v4h4M4 13a8 8 0 0 0 14.500 4.500L20 16M20 20v-4h-4" />
              </svg>
              Try again
            </button>
        ) : (
          <StateButton className="bt md">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 11a8 8 0 0 0-14.500-4.500L4 8M4 4v4h4M4 13a8 8 0 0 0 14.500 4.500L20 16M20 20v-4h-4" />
              </svg>
              Try again
            </StateButton>
        )}
            <Link className="bt md sec" href="/help">
              Report it
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
