// Proof: partner payment (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqPPayM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px", "--h": "844px" } as CSSProperties}>
      <div className="mhd">
        <A to="SqQuestDailyM" className="ib" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </A>
        <span className="cp">{"Daily"}</span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <h1 className="dsp f30">{"Type the code from your receipt"}</h1>
        <p className="mut f15">{"Six characters, at the bottom of today's receipt."}</p>
      </div>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="col g18" style={{ gap: "18px" }}>
          <div className="tk" style={{ padding: "16px 18px", borderRadius: "18px", transform: "rotate(-1.5deg)" }}>
            <div className="rw jb f13 sb">
              <span>{"Măr Café"}</span>{/* english-check: allow — a proper name keeps its Romanian spelling */}
              <span className="mono">{"08:42"}</span>
            </div>
            <div className="col g6" style={{ margin: "10px 0" }}>
              <div className="rw jb f13">
                <span>{"Flat white"}</span>
                <span className="mono">{"14.00"}</span>
              </div>
              <div className="rw jb f13">
                <span>{"Almond croissant"}</span>
                <span className="mono">{"12.00"}</span>
              </div>
            </div>
            <div className="dotl" style={{ margin: "8px 0" }} />
            <div className="rw jb">
              <span className="f12 sb">{"sidequest code"}</span>
              <span className="mono f16" style={{ background: "#d4ff3a", padding: "2px 8px", borderRadius: "6px" }}>{"M4R7Q2"}</span>
            </div>
          </div>
          <div className="rw g8 jc">
            <span className="otp mono" style={{ width: "48px" }}>{"M"}</span>
            <span className="otp mono" style={{ width: "48px" }}>{"4"}</span>
            <span className="otp mono" style={{ width: "48px" }}>{"R"}</span>
            <span className="otp mono" style={{ width: "48px" }}>{"7"}</span>
            <span className="otp mono" style={{ width: "48px" }}>{"Q"}</span>
            <span className="otp mono on" style={{ width: "48px" }} />
          </div>
          <div className="card" style={{ padding: "12px 14px" }}>
            <div className="rw g12">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#4cd3ff", color: "#100c24" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18v12H3zM3 10h18M7 15h4" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">{"Paid with your linked card?"}</span>
                <span className="mut f13">{"We see a payment at Măr Café at 08:42."}</span>{/* english-check: allow — a proper name keeps its Romanian spelling */}
              </span>
              <A to="SqSuccessM" className="bt xs sec">{"Use it"}</A>
            </div>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <A to="SqSuccessM" className="bt grow">{"Check the code"}</A>
      </div>
    </div>
  )
}
