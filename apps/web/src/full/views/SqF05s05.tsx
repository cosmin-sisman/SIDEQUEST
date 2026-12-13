// Flow 5, step 5: Or not: why, and what to do. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF05s05() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px", "--h": "879px" } as CSSProperties}>
      <div className="mhd">
        <A to="SqTodayM" className="ib" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </A>
        <span className="cp">{"Mural 4 of 8"}</span>
      </div>
      <div className="px col g16" style={{ paddingTop: "18px" }}>
        <div className="col g8">
          <h1 className="dsp f32">{"Not this time"}</h1>
          <p className="mut f16">{"A person looked at your photo. Here is why, and what to do."}</p>
        </div>
        <div className="card" style={{ padding: "16px", borderColor: "#ff5a5a" }}>
          <div className="rw g12">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#ff5a5a", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                <circle cx="12" cy="13" r="3.5" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b f17">{"The mural is only partly in frame"}</span>
              <span className="mut f14">{"Step back until the whole wall fits, then take it again."}</span>
            </span>
          </div>
          <div style={{ marginTop: "14px" }}>
            <div className="ph" style={{ height: "130px", borderRadius: "16px" }}>
              <img src="/full/d46991bacc99889529115c308c554aa2.jpg" alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "left" }} />
              <div className="scr dk" />
              <span className="cp glass mono" style={{ position: "absolute", right: "10px", top: "10px" }}>{"0.74"}</span>
            </div>
          </div>
        </div>
        <div className="rw g12">
          <div className="f1">
            <div className="rw" style={{ gap: "5px" }}>
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#ff5a5a" }} />
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
            </div>
          </div>
          <span className="mut f13">{"1 of 3 tries used. Three misses pause this quest for an hour."}</span>
        </div>
        <span className="lab">{"Other reasons a proof can fail"}</span>
        <div className="card">
          <div className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">{"Too far from the place"}</span>
              <span className="mut f13">{"The zone is 60 m around the wall"}</span>
            </span>
          </div>
          <div className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12V4h8l10 10-8 8z" />
                <circle cx="7.500" cy="8.500" r="1.500" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">{"Code already used"}</span>
              <span className="mut f13">{"Each code works once, for one fan"}</span>
            </span>
          </div>
          <div className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">{"Outside the time window"}</span>
              <span className="mut f13">{"Daily quests end at midnight"}</span>
            </span>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <A to="SqF05s06" className="ib lg" aria-label="Get help">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 1-1 1.700M12 17v.5" />
          </svg>
        </A>
        <A to="SqPPhotoM" className="bt grow">{"Retake the photo"}</A>
      </div>
    </div>
  )
}
