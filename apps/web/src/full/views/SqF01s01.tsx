// Flow 1, step 1: The app opens. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF01s01() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#d4ff3a", color: "#100c24", paddingBottom: "0px", "--h": "844px", "--ground": "#d4ff3a" } as CSSProperties}>
      <div className="col ac jc g20" style={{ minHeight: "844px", position: "relative" }}>
        <div aria-hidden="true" style={{ position: "absolute", left: "calc(50% - 195px)", top: "0", width: "390px", height: "844px", pointerEvents: "none" }}>
          <span style={{ position: "absolute", left: "326px", top: "267px", width: "6px", height: "6px", borderRadius: "99px", background: "#100c24" }} />
          <span style={{ position: "absolute", left: "191px", top: "820px", width: "12px", height: "4px", borderRadius: "2px", background: "#ff5b3a", transform: "rotate(9deg)" }} />
          <span style={{ position: "absolute", left: "135px", top: "670px", width: "7px", height: "5px", borderRadius: "2px", background: "#8c6bff", transform: "rotate(-36deg)" }} />
          <span style={{ position: "absolute", left: "198px", top: "486px", width: "6px", height: "6px", borderRadius: "99px", background: "#100c24" }} />
          <span style={{ position: "absolute", left: "134px", top: "395px", width: "11px", height: "4px", borderRadius: "2px", background: "#100c24", transform: "rotate(23deg)" }} />
          <span style={{ position: "absolute", left: "135px", top: "19px", width: "12px", height: "5px", borderRadius: "2px", background: "#100c24", transform: "rotate(2deg)" }} />
          <span style={{ position: "absolute", left: "151px", top: "192px", width: "6px", height: "6px", borderRadius: "99px", background: "#ff5b3a" }} />
          <span style={{ position: "absolute", left: "207px", top: "169px", width: "7px", height: "5px", borderRadius: "2px", background: "#8c6bff", transform: "rotate(29deg)" }} />
          <span style={{ position: "absolute", left: "324px", top: "461px", width: "8px", height: "5px", borderRadius: "2px", background: "#100c24", transform: "rotate(-50deg)" }} />
          <span style={{ position: "absolute", left: "10px", top: "220px", width: "6px", height: "6px", borderRadius: "99px", background: "#100c24" }} />
          <span style={{ position: "absolute", left: "118px", top: "175px", width: "8px", height: "6px", borderRadius: "2px", background: "#100c24", transform: "rotate(-10deg)" }} />
          <span style={{ position: "absolute", left: "109px", top: "558px", width: "12px", height: "5px", borderRadius: "2px", background: "#ff5b3a", transform: "rotate(-27deg)" }} />
          <span style={{ position: "absolute", left: "361px", top: "207px", width: "6px", height: "6px", borderRadius: "99px", background: "#8c6bff" }} />
          <span style={{ position: "absolute", left: "204px", top: "311px", width: "7px", height: "6px", borderRadius: "2px", background: "#100c24", transform: "rotate(3deg)" }} />
          <span style={{ position: "absolute", left: "92px", top: "155px", width: "9px", height: "4px", borderRadius: "2px", background: "#100c24", transform: "rotate(-8deg)" }} />
          <span style={{ position: "absolute", left: "162px", top: "623px", width: "6px", height: "6px", borderRadius: "99px", background: "#100c24" }} />
          <span style={{ position: "absolute", left: "308px", top: "9px", width: "11px", height: "6px", borderRadius: "2px", background: "#ff5b3a", transform: "rotate(-42deg)" }} />
          <span style={{ position: "absolute", left: "166px", top: "369px", width: "9px", height: "7px", borderRadius: "2px", background: "#8c6bff", transform: "rotate(39deg)" }} />
        </div>
        <span className="it" style={{ width: "104px", height: "104px", borderRadius: "32px", background: "#100c24" }}>
          <svg aria-hidden="true" width="62" height="62" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
          </svg>
        </span>
        <span className="dsp f44 ink">{"sidequest"}</span>
        <div className="col ac g12" style={{ position: "absolute", left: "0", right: "0", bottom: "64px" }}>
          <div style={{ width: "160px" }}>
            <div className="pb" style={{ height: "6px", background: "rgba(16,12,36,.16)" }}>
              <i style={{ width: "62%", background: "#100c24" }} />
            </div>
          </div>
          <span className="sb f14 ink">{"Finding quests near you"}</span>
        </div>
      </div>
      <A to="SqF01s02" aria-label="Continue to the next step" style={{ position: "absolute", left: "calc(50% - 195px)", top: "0px", width: "390px", height: "844px", zIndex: "9", borderRadius: "24px" }} />
    </div>
  )
}
