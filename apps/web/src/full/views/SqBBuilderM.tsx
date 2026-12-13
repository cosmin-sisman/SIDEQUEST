// Brand quest builder (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqBBuilderM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px", "--h": "1183px" } as CSSProperties}>
      <div className="cmtop">
        <A to="SqBHomeM" className="ib sm" aria-label="Close">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </A>
        <div className="col f1">
          <span className="dsp f20 el">{"New Brisa quest"}</span>
          <span className="mut f12">{"Live moment at a stage"}</span>
        </div>
        <button type="button" className="ib sm line" aria-label="Preview">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </div>
      <div className="col g16" style={{ padding: "18px 16px" }}>
        <div className="fld">
          <span className="lab">{"Name"}</span>
          <div className="inp on">
            <input className="f1 sq-field" aria-label={"Name"} defaultValue={"Late show at the Lake Stage"} type="text" autoComplete="off" />
          </div>
        </div>
        <div className="fld">
          <span className="lab">{"What fans read"}</span>
          <div className="inp area">
            <textarea className="f1 sq-field" aria-label={"What fans read"} defaultValue={"Be at the Lake Stage when the lights drop. The first fifty leave with a can."} rows={3} />
          </div>
        </div>
        <div className="gr c2">
          <div className="fld">
            <span className="lab">{"Where"}</span>
            <div className="inp">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <input className="f1 sq-field" aria-label={"Where"} defaultValue={"Lake Stage, within 60 m"} type="text" autoComplete="off" />
            </div>
            <span className="f12 mut">{"Places come from the organizer"}</span>
          </div>
          <div className="fld">
            <span className="lab">{"When"}</span>
            <div className="inp">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <input className="f1 sq-field" aria-label={"When"} defaultValue={"Tonight at 00:15, for 90 seconds"} type="text" autoComplete="off" />
            </div>
          </div>
        </div>
        <div className="card col g12" style={{ padding: "16px" }}>
          <div className="rw jb">
            <span className="b">{"Prize"}</span>
            <span className="mut f13">{"You bring the stock"}</span>
          </div>
          <div className="rw g12">
            <img className="th" src="/full/2fbc80903338b6710bf74943e92a5fc0.jpg" alt="" style={{ width: "64px", height: "64px", borderRadius: "14px", objectPosition: "center" }} />
            <div className="f1">
              <div className="fld">
                <div className="inp md">
                  <input className="f1 sq-field" defaultValue={"A collectible Brisa can"} type="text" autoComplete="off" />
                </div>
              </div>
            </div>
          </div>
          <div className="gr c2">
            <div className="fld">
              <span className="lab">{"Stock"}</span>
              <div className="inp md">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
                </svg>
                <input className="f1 sq-field" aria-label={"Stock"} defaultValue={"50"} type="text" autoComplete="off" />
              </div>
            </div>
            <div className="fld">
              <span className="lab">{"When it runs out"}</span>
              <div className="inp md">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12" />
                </svg>
                <input className="f1 sq-field" aria-label={"When it runs out"} defaultValue={"25 points"} type="text" autoComplete="off" />
              </div>
            </div>
          </div>
        </div>
        <section className="card" style={{ padding: "16px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">{"Set by the organizer"}</h2>
            </div>
          </div>
          <div className="rw jb f14" style={{ padding: "8px 0" }}>
            <span className="rw g8">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
              </svg>
              {"XP and points"}
            </span>
            <span className="sb mut">{"40 XP, 25 points"}</span>
          </div>
          <div className="rw jb f14" style={{ padding: "8px 0", borderTop: "1px solid #2a2450" }}>
            <span className="rw g8">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
              </svg>
              {"Fair play rules"}
            </span>
            <span className="sb mut">{"Event defaults"}</span>
          </div>
          <div className="rw jb f14" style={{ padding: "8px 0", borderTop: "1px solid #2a2450" }}>
            <span className="rw g8">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
              </svg>
              {"Who can play"}
            </span>
            <span className="sb mut">{"Anyone with a ticket"}</span>
          </div>
          <div className="rw jb f14" style={{ padding: "8px 0", borderTop: "1px solid #2a2450" }}>
            <span className="rw g8">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
              </svg>
              {"Pushes to fans"}
            </span>
            <span className="sb mut">{"Sent by the organizer"}</span>
          </div>
        </section>
        <div className="card col g10" style={{ padding: "16px", borderColor: "#d4ff3a" }}>
          <span className="b f16">{"Send it for approval"}</span>
          <span className="mut f13">{"Northlight Events checks every partner quest. They usually answer in under an hour."}</span>
          <A to="SqBHomeM" className="bt full md">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 3L3 10l7 3 3 7zM10 13l5-5" />
            </svg>
            {"Send to the organizer"}
          </A>
          <A to="SqBHomeM" className="bt full md sec">{"Save as a draft"}</A>
        </div>
      </div>
    </div>
  )
}
