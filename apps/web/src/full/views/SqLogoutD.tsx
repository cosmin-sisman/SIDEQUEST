// Log out (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqLogoutD() {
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
        <div style={{ width: "100%", maxWidth: "480px" }}>
          <div className="modal">
            <div className="col g8">
              <h2 className="dsp f28">{"Log out of sidequest?"}</h2>
              <p className="mut f15">
                {"Your prizes and progress stay in your account. Your streak only keeps going if you play today."}
              </p>
            </div>
            <div className="card rw g12" style={{ padding: "12px 14px", marginTop: "16px" }}>
              <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#d4ff3a", fontSize: "16px" }}>{"A"}</span>
              <span className="col f1">
                <span className="b">{"Ana"}</span>
                <span className="mut f13">{"ana@example.com"}</span>
              </span>
              <span className="cp sm">
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                </svg>
                {"6 days"}
              </span>
            </div>
            <div className="rw g12" style={{ marginTop: "22px" }}>
              <A to="SqProfileD" className="bt grow md">{"Stay signed in"}</A>
              <A to="SqWelcomeD" className="bt sec md">{"Log out"}</A>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
