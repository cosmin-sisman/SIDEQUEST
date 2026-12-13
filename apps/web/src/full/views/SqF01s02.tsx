// Flow 1, step 2: Three promises, one button. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF01s02() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "0px", "--h": "844px" } as CSSProperties}>
      <div className="px" style={{ paddingTop: "28px" }}>
        <span className="rw g10">
          <span className="it" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#d4ff3a" }}>
            <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
            </svg>
          </span>
          <span className="dsp" style={{ fontSize: "22px", color: "#f7f3ea" }}>{"sidequest"}</span>
        </span>
      </div>
      <div aria-hidden="true" style={{ position: "relative", height: "336px", margin: "18px 24px 0" }}>
        <div style={{ position: "absolute", left: "calc(50% - 171px)", top: "0px", width: "210px", height: "150px", borderRadius: "22px", overflow: "hidden", transform: "rotate(-7deg)", border: "3px solid #100c24" }}>
          <img src="/full/e9575a3c5d443b1db0065f1e03603cd6.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div className="scr" />
          <span className="cp lime mono" style={{ position: "absolute", right: "10px", top: "10px", padding: "5px 10px" }}>{"+50"}</span>
          <span className="dsp" style={{ position: "absolute", left: "14px", bottom: "12px", width: "117px", fontSize: "19px", lineHeight: "1.05" }}>{"A coffee in Cotroceni"}</span>
        </div>
        <div style={{ position: "absolute", left: "calc(50% - 39px)", top: "88px", width: "210px", height: "150px", borderRadius: "22px", overflow: "hidden", transform: "rotate(5deg)", border: "3px solid #100c24" }}>
          <img src="/full/6bb9691d570bf979febfff993d731286.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div className="scr" />
          <span className="cp lime mono" style={{ position: "absolute", right: "10px", top: "10px", padding: "5px 10px" }}>{"+80"}</span>
          <span className="dsp" style={{ position: "absolute", right: "14px", textAlign: "right", bottom: "12px", width: "117px", fontSize: "19px", lineHeight: "1.05" }}>{"Small Stage, 21:30"}</span>
        </div>
        <div style={{ position: "absolute", left: "calc(50% - 171px)", top: "170px", width: "210px", height: "150px", borderRadius: "22px", overflow: "hidden", transform: "rotate(-3deg)", border: "3px solid #100c24" }}>
          <img src="/full/d46991bacc99889529115c308c554aa2.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div className="scr" />
          <span className="cp lime mono" style={{ position: "absolute", right: "10px", top: "10px", padding: "5px 10px" }}>{"+40"}</span>
          <span className="dsp" style={{ position: "absolute", left: "14px", bottom: "12px", width: "117px", fontSize: "19px", lineHeight: "1.05" }}>{"The mural on the corner"}</span>
        </div>
      </div>
      <div className="px col g12">
        <h1 className="dsp f44" style={{ lineHeight: ".98" }}>{"Your reason to discover something new."}</h1>
        <p className="mut f17">{"One small quest. One proof. One reward."}</p>
      </div>
      <div className="mfoot colf">
        <A to="SqF01s03" className="bt full">{"Get started"}</A>
        <A to="SqLogInM" className="tc sb f15">{"I already have an account"}</A>
      </div>
    </div>
  )
}
