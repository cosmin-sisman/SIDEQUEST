// Flow 2, step 10: A crew member scans it. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF02s10() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "844px" } as CSSProperties}>
      <img src="/full/a4c407b4d2be5d8291349e319d6ae28d.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
      <div className="scr dk" />
      <div className="rel">
        <div className="cmtop">
          <span className="cp vio dsp f14" style={{ background: "#8c6bff", color: "#100c24" }}>{"lumen"}</span>
          <div className="col f1">
            <span className="dsp f20 el">{"Scan a fan"}</span>
            <span className="mut f12 el">{"Backstage gate"}</span>
          </div>
          <button type="button" className="ib glass sm" aria-label="Torch">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
            </svg>
          </button>
        </div>
        <div className="px" style={{ paddingTop: "14px" }}>
          <div className="sg full">
            <span className="on">{"Prize"}</span>
            <span>{"Quest step"}</span>
            <span>{"Ticket"}</span>
          </div>
        </div>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "calc(50% - 129px)", top: "230px", width: "258px", height: "258px" }}>
        <span className="vf" style={{ left: "0", top: "0", borderRight: "none", borderBottom: "none", borderRadius: "16px 0 0 0", borderColor: "#d4ff3a" }} />
        <span className="vf" style={{ right: "0", top: "0", borderLeft: "none", borderBottom: "none", borderRadius: "0 16px 0 0", borderColor: "#d4ff3a" }} />
        <span className="vf" style={{ left: "0", bottom: "0", borderRight: "none", borderTop: "none", borderRadius: "0 0 0 16px", borderColor: "#d4ff3a" }} />
        <span className="vf" style={{ right: "0", bottom: "0", borderLeft: "none", borderTop: "none", borderRadius: "0 0 16px 0", borderColor: "#d4ff3a" }} />
      </div>
      <p className="tc f15 sb" style={{ position: "absolute", left: "40px", right: "40px", top: "508px" }}>{"Ask the fan to open the prize ticket"}</p>
      <div className="card rw g12" style={{ position: "absolute", left: "16px", right: "16px", top: "560px", padding: "12px 14px", background: "rgba(16,12,36,.72)" }}>
        <span className="col f1">
          <span className="mono f22 lime">{"14"}</span>
          <span className="mut f12">{"tours left"}</span>
        </span>
        <span className="col f1">
          <span className="mono f22">{"6"}</span>
          <span className="mut f12">{"scans tonight"}</span>
        </span>
        <A to="SqF02s11" className="bt sm sec">{"Type a code"}</A>
      </div>
    </div>
  )
}
