import { StateButton } from "@/features/states/clients";
import Link from "next/link";

// Design: design-ref/SqErrorM.dc.html (phone, 390)
export default function SqErrorM({ onRetry, digest }: { onRetry?: () => void; digest?: string }) {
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
          <span className="it glow" style={{ width: "96px", height: "96px", borderRadius: "99px", background: "#ff5b3a" }}>
            <svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
            </svg>
          </span>
          <h1 className="dsp f36" style={{ marginTop: "8px" }}>
            That one is on us
          </h1>
          <p className="mut f16" style={{ maxWidth: "310px" }}>
            Something broke on our side. Your progress is safe, nothing was lost. Try again in a moment.
          </p>
          {digest ? (
            <span className="cp mono" style={{ alignSelf: "center" }}>
              ref {digest}
            </span>
          ) : null}
        </div>
      </div>
      <div className="mfoot colf">
        {onRetry ? (
          <button type="button" className="bt full" onClick={onRetry}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 11a8 8 0 0 0-14.500-4.500L4 8M4 4v4h4M4 13a8 8 0 0 0 14.500 4.500L20 16M20 20v-4h-4" />
          </svg>
          Try again
        </button>
        ) : (
          <StateButton className="bt full">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 11a8 8 0 0 0-14.500-4.500L4 8M4 4v4h4M4 13a8 8 0 0 0 14.500 4.500L20 16M20 20v-4h-4" />
          </svg>
          Try again
        </StateButton>
        )}
        <Link className="bt full sec" href="/help">
          Report it
        </Link>
      </div>
    </div>
  );
}
