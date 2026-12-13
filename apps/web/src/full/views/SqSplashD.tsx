// Launch screen (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'

export default function SqSplashD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#d4ff3a", color: "#100c24", "--h": "900px" } as CSSProperties}>
      <div className="col ac jc g20" style={{ minHeight: "var(--sq-room)", position: "relative" }}>
        <span className="it" style={{ width: "132px", height: "132px", borderRadius: "40px", background: "#100c24" }}>
          <svg aria-hidden="true" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
          </svg>
        </span>
        <span className="dsp f72 ink">{"sidequest"}</span>
        <div className="col ac g12" style={{ position: "absolute", left: "0", right: "0", bottom: "72px" }}>
          <div style={{ width: "220px" }}>
            <div className="pb" style={{ height: "6px", background: "rgba(16,12,36,.16)" }}>
              <i style={{ width: "62%", background: "#100c24" }} />
            </div>
          </div>
          <span className="sb f14 ink">{"Finding quests near you"}</span>
        </div>
      </div>
    </div>
  )
}
