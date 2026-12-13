// Flow 1, step 4: A six digit code. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF01s04() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px", "--h": "844px" } as CSSProperties}>
      <div className="mhd">
        <A to="SqF01s03" className="ib" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </A>
      </div>
      <div className="px" style={{ paddingTop: "22px" }}>
        <div className="col g8">
          <h1 className="dsp f36">{"Check your email"}</h1>
          <p className="mut f16">
            {"We sent a 6-digit code to "}
            <span className="txt sb">{"ana@example.com"}</span>
            {". It works for 10 minutes."}
          </p>
        </div>
        <div className="rw jb" style={{ marginTop: "28px" }}>
          <span className="otp mono">{"4"}</span>
          <span className="otp mono">{"8"}</span>
          <span className="otp mono">{"1"}</span>
          <span className="otp mono">{"9"}</span>
          <span className="otp mono on" />
          <span className="otp mono" />
        </div>
        <div className="rw jb" style={{ marginTop: "18px" }}>
          <span className="mut f14">
            {"Send a new code in "}
            <span className="mono txt">{"0:24"}</span>
          </span>
          <A to="SqF01s03" className="sb f14 u">{"Use another email"}</A>
        </div>
        <div className="card p rw g12" style={{ marginTop: "22px" }}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4cd3ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v6M12 7.500v.5" />
          </svg>
          <span className="f13 mut">{"No email? Look in spam, or ask for the code by text message instead."}</span>
        </div>
      </div>
      <div className="mfoot">
        <A to="SqF01s05" className="bt full off">{"Verify and continue"}</A>
      </div>
    </div>
  )
}
