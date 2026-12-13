// Edit profile (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqEditProfileM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px", "--h": "851px" } as CSSProperties}>
      <div className="mhd">
        <A to="SqSettingsM" className="ib" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </A>
        <span className="b f16">{"Edit profile"}</span>
        <span style={{ width: "44px" }} />
      </div>
      <div className="px col g16" style={{ paddingTop: "20px" }}>
        <div className="rw g16">
          <span className="av" aria-hidden="true" style={{ width: "84px", height: "84px", background: "#d4ff3a", fontSize: "35px" }}>{"A"}</span>
          <div className="col g10">
            <span className="lab">{"Your colour"}</span>
            <div className="rw g8">
              <span className="av ring" style={{ width: "36px", height: "36px", background: "#d4ff3a", fontSize: "16px" }}>{"A"}</span>
              <span className="av" style={{ width: "36px", height: "36px", background: "#4cd3ff", fontSize: "16px" }} />
              <span className="av" style={{ width: "36px", height: "36px", background: "#ffc83a", fontSize: "16px" }} />
              <span className="av" style={{ width: "36px", height: "36px", background: "#ff5b3a", fontSize: "16px" }} />
              <span className="av" style={{ width: "36px", height: "36px", background: "#8c6bff", fontSize: "16px" }} />
            </div>
          </div>
        </div>
        <div className="col g14">
          <div className="fld">
            <span className="lab">{"First name"}</span>
            <div className="inp">
              <input className="f1 sq-field" aria-label={"First name"} defaultValue={"Ana"} type="text" autoComplete="off" />
            </div>
            <span className="f12 mut">{"Friends see this."}</span>
          </div>
          <div className="fld">
            <span className="lab">{"Last name"}</span>
            <div className="inp">
              <input className="f1 sq-field" aria-label={"Last name"} defaultValue={"Ionescu"} type="text" autoComplete="off" />
            </div>
            <span className="f12 mut">{"Only you and prize pick-up desks see this."}</span>
          </div>
          <div className="gr c2">
            <div className="fld">
              <span className="lab">{"Birthday"}</span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                </svg>
                <input className="f1 sq-field" aria-label={"Birthday"} defaultValue={"14 March 2004"} type="text" autoComplete="off" />
              </div>
            </div>
            <div className="fld">
              <span className="lab">{"City"}</span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <input className="f1 sq-field" aria-label={"City"} defaultValue={"Bucharest"} type="text" autoComplete="off" />
              </div>
            </div>
          </div>
          <div className="fld">
            <span className="lab">{"Email"}</span>
            <div className="inp">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
              </svg>
              <input className="f1 sq-field" aria-label={"Email"} defaultValue={"ana@example.com"} type="email" autoComplete="off" />
              <span className="cp ok sm">
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {"Verified"}
              </span>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: "16px" }}>
          <span className="lab">{"What friends see"}</span>
          <div className="rw g12" style={{ marginTop: "10px" }}>
            <span className="av" aria-hidden="true" style={{ width: "44px", height: "44px", background: "#d4ff3a", fontSize: "18px" }}>{"A"}</span>
            <span className="col f1">
              <span className="b">{"Ana"}</span>
              <span className="mut f13">{"Silver, 4 badges"}</span>
            </span>
            <span className="cp sm">
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="15" r="5" />
                <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
              </svg>
              {"Silver"}
            </span>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <A to="SqProfileM" className="bt full">{"Save changes"}</A>
      </div>
    </div>
  )
}
