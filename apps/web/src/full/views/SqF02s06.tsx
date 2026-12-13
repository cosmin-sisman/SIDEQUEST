// Flow 2, step 6: Film ten seconds. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF02s06() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "0px", "--h": "844px" } as CSSProperties}>
      <img src="/full/235719d3ae24b5b504b9c522c182c54a.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
      <div className="scr dk" />
      <div className="rel">
        <div className="mhd">
          <A to="SqQuestChainM" className="ib glass" aria-label="Close">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </A>
          <span className="cp glass">{"Step 4 of 5"}</span>
        </div>
        <div className="px col g8 tc" style={{ paddingTop: "12px" }}>
          <h1 className="dsp f30">{"Film ten seconds of the light"}</h1>
        </div>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "calc(50% - 165px)", top: "190px", width: "330px", height: "400px" }}>
        <span className="vf" style={{ left: "0", top: "0", borderRight: "none", borderBottom: "none", borderRadius: "16px 0 0 0", borderColor: "#d4ff3a" }} />
        <span className="vf" style={{ right: "0", top: "0", borderLeft: "none", borderBottom: "none", borderRadius: "0 16px 0 0", borderColor: "#d4ff3a" }} />
        <span className="vf" style={{ left: "0", bottom: "0", borderRight: "none", borderTop: "none", borderRadius: "0 0 0 16px", borderColor: "#d4ff3a" }} />
        <span className="vf" style={{ right: "0", bottom: "0", borderLeft: "none", borderTop: "none", borderRadius: "0 0 16px 0", borderColor: "#d4ff3a" }} />
      </div>
      <span className="cp coral mono" style={{ position: "absolute", left: "50%", top: "206px", transform: "translateX(-50%)" }}>
        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#100c24", display: "block" }} />
        {"0:07 / 0:10"}
      </span>
      <div className="col g8" style={{ position: "absolute", left: "calc(50% - 151px)", top: "500px" }}>
        <span className="cp glass" style={{ color: "#d4ff3a" }}>
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          {"Light tubes in frame"}
        </span>
        <span className="cp glass">
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
          {"Keep the sound on"}
        </span>
      </div>
      <div className="mfoot clear">
        <span className="f1" />
        <span className="rel" style={{ width: "84px", height: "84px", display: "block", flexShrink: "0" }}>
          <svg aria-hidden="true" width="84" height="84">
            <circle cx="42.0" cy="42.0" r="38.5" fill="none" stroke="rgba(247,243,234,.3)" strokeWidth="7" />
            <circle cx="42.0" cy="42.0" r="38.5" fill="none" stroke="#ff5b3a" strokeWidth="7" strokeLinecap="round" strokeDasharray="169.3 241.9" transform="rotate(-90 42.0 42.0)" />
          </svg>
          <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <span style={{ width: "30px", height: "30px", borderRadius: "8px", background: "#ff5b3a", display: "block" }} />
          </span>
        </span>
        <span className="f1" />
      </div>
      <A to="SqF02s07" aria-label="Continue to the next step" style={{ position: "absolute", left: "calc(50% - 45px)", top: "716px", width: "90px", height: "90px", zIndex: "9", borderRadius: "24px" }} />
    </div>
  )
}
