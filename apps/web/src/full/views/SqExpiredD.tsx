// Session expired (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqExpiredD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#100c24", color: "#f7f3ea", "--h": "900px" } as CSSProperties}>
      <div className="abs" style={{ left: "40px", top: "28px" }}>
        <A to="SqTodayD">
          <span className="rw g10">
            <span className="it" style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#d4ff3a" }}>
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
              </svg>
            </span>
            <span className="dsp" style={{ fontSize: "20px", color: "#f7f3ea" }}>{"sidequest"}</span>
          </span>
        </A>
      </div>
      <div style={{ minHeight: "var(--sq-room)", display: "flex", alignItems: "center", justifyContent: "center", padding: "96px 40px 64px" }}>
        <div style={{ width: "100%", maxWidth: "620px" }}>
          <div className="col ac tc g16">
            <span className="it glow" style={{ width: "112px", height: "112px", borderRadius: "99px", background: "#ffc83a" }}>
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
              </svg>
            </span>
            <h1 className="dsp f48" style={{ marginTop: "8px" }}>{"You were signed out"}</h1>
            <p className="mut f18" style={{ maxWidth: "460px" }}>
              {"It has been a while, so we signed you out to keep your prizes safe. Log in and you are back where you left."}
            </p>
          </div>
          <div className="rw jc g12" style={{ marginTop: "28px" }}>
            <A to="SqLogInD" className="bt md">{"Log in again"}</A>
            <A to="SqHelpD" className="bt md sec">{"Get help"}</A>
          </div>
        </div>
      </div>
    </div>
  )
}
