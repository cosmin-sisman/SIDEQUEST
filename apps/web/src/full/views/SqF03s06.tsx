// Flow 3, step 6: The first fifty claim a can. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF03s06() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px", "--h": "844px" } as CSSProperties}>
      <div className="mhd">
        <A to="SqEventM" className="ib" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </A>
        <span className="cp">{"Late show"}</span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <h1 className="dsp f30">{"The collectible can"}</h1>
        <p className="mut f15">{"You were there. Claim one, then pick it up at the Brisa stand."}</p>
      </div>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="col g12">
          <div className="ph" style={{ height: "300px" }}>
            <img src="/full/2fbc80903338b6710bf74943e92a5fc0.jpg" alt="A slim drink can with a wavy pattern" style={{ objectPosition: "center" }} />
            <span className="cp coral" style={{ position: "absolute", left: "12px", top: "12px" }}>
              <span className="live red" style={{ background: "#100c24", boxShadow: "none" }} />
              {"Live now"}
            </span>
            <span className="cp glass mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"closes in 01:12"}</span>
          </div>
          <div className="card" style={{ padding: "16px" }}>
            <div className="rw jb">
              <span className="b f16">{"31 of 50 left"}</span>
              <span className="mut f13">{"9 claimed in the last minute"}</span>
            </div>
            <div style={{ marginTop: "10px" }}>
              <div className="pb" style={{ height: "10px", background: "#262050" }}>
                <i style={{ width: "62%", background: "#ffc83a" }} />
              </div>
            </div>
          </div>
          <div className="rw g10 f13 mut as">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v6M12 7.500v.5" />
            </svg>
            <span className="f1">{"One per fan. If the cans run out while you claim, you get 25 points instead."}</span>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <A to="SqF03s07" className="bt grow">{"Claim my can"}</A>
      </div>
    </div>
  )
}
