// Session expired (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqExpiredM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px", "--h": "844px" } as CSSProperties}>
      <div className="mhd">
        <span className="rw g10">
          <span className="it" style={{ width: "30px", height: "30px", borderRadius: "9px", background: "#d4ff3a" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
            </svg>
          </span>
          <span className="dsp" style={{ fontSize: "19px", color: "#f7f3ea" }}>{"sidequest"}</span>
        </span>
      </div>
      <div className="col jc" style={{ height: "600px", padding: "0 28px" }}>
        <div className="col ac tc g16">
          <span className="it glow" style={{ width: "96px", height: "96px", borderRadius: "99px", background: "#ffc83a" }}>
            <svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
            </svg>
          </span>
          <h1 className="dsp f36" style={{ marginTop: "8px" }}>{"You were signed out"}</h1>
          <p className="mut f16" style={{ maxWidth: "310px" }}>
            {"It has been a while, so we signed you out to keep your prizes safe. Log in and you are back where you left."}
          </p>
        </div>
      </div>
      <div className="mfoot colf">
        <A to="SqLogInM" className="bt full">{"Log in again"}</A>
        <A to="SqHelpM" className="bt full sec">{"Get help"}</A>
      </div>
    </div>
  )
}
