// Flow 2, step 4: Tap the post. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF02s04() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "0px", "--h": "844px" } as CSSProperties}>
      <img src="/full/20c369b2170b2c258c77feb381a85663.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
      <div className="scr dk" />
      <div className="rel">
        <div className="mhd">
          <A to="SqQuestChainM" className="ib glass" aria-label="Close">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </A>
          <span className="cp glass">{"Step 2 of 5"}</span>
        </div>
        <div className="px col g8 tc" style={{ paddingTop: "12px" }}>
          <h1 className="dsp f30">{"Hold your phone to the post"}</h1>
          <p className="f15">{"The post at Lumen"}</p>
        </div>
      </div>
      <span className="glow" style={{ position: "absolute", left: "calc(50% - 70px)", top: "330px", width: "140px", height: "140px", borderRadius: "999px", background: "#d4ff3a", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg aria-hidden="true" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 8.500a6 6 0 0 1 0 7M10 6a10 10 0 0 1 0 12M14 4a14 14 0 0 1 0 16" />
        </svg>
      </span>
      <p className="tc f14" style={{ position: "absolute", left: "40px", right: "40px", top: "520px", color: "#d9d4ee" }}>{"Touch the top of your phone to the glowing pad and hold for a second."}</p>
      <div className="mfoot clear">
        <A to="SqPQrM" className="bt grow sec">{"No NFC? Scan the QR on the post"}</A>
      </div>
      <A to="SqF02s05" aria-label="Continue to the next step" style={{ position: "absolute", left: "calc(50% - 85px)", top: "315px", width: "170px", height: "170px", zIndex: "9", borderRadius: "24px" }} />
    </div>
  )
}
