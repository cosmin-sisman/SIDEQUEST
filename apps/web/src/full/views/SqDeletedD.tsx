// Account scheduled for deletion (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqDeletedD() {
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
            <span className="it glow" style={{ width: "112px", height: "112px", borderRadius: "99px", background: "#a9a3c9" }}>
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <h1 className="dsp f48" style={{ marginTop: "8px" }}>{"Your account is on its way out"}</h1>
            <p className="mut f18" style={{ maxWidth: "460px" }}>
              {"You are signed out on every device. Change your mind in the next 30 days and everything comes back."}
            </p>
            <div className="card rw jb" style={{ padding: "14px 18px", width: "100%", maxWidth: "400px" }}>
              <span className="col as">
                <span className="mut f13">{"Erased for good on"}</span>
                <span className="dsp f22">{"9 August"}</span>
              </span>
              <span className="rel" style={{ width: "56px", height: "56px", display: "block", flexShrink: "0" }}>
                <svg aria-hidden="true" width="56" height="56">
                  <circle cx="28.0" cy="28.0" r="25.0" fill="none" stroke="#262050" strokeWidth="6" />
                  <circle cx="28.0" cy="28.0" r="25.0" fill="none" stroke="#ff5a5a" strokeWidth="6" strokeLinecap="round" strokeDasharray="4.7 157.1" transform="rotate(-90 28.0 28.0)" />
                </svg>
                <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <span className="mono f13">{"30d"}</span>
                </span>
              </span>
            </div>
          </div>
          <div className="rw jc g12" style={{ marginTop: "28px" }}>
            <A to="SqLogInD" className="bt md">{"Restore my account"}</A>
            <A to="SqWelcomeD" className="bt md sec">{"Back to the start"}</A>
          </div>
        </div>
      </div>
    </div>
  )
}
