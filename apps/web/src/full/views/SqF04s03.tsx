// Flow 4, step 3: The basics of the event. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF04s03() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#100c24", color: "#f7f3ea", "--h": "1222px" } as CSSProperties}>
      <div className="ftop">
        <A to="SqF04s02" className="ib sm line" aria-label="Close">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </A>
        <span className="rw g28">
          <span className="rw g8 f14 sb ">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#f7f3ea", color: "#100c24" }}>{"1"}</span>
            {"Basics"}
          </span>
          <span className="rw g8 f14 sb mut">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>{"2"}</span>
            {"Places"}
          </span>
          <span className="rw g8 f14 sb mut">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>{"3"}</span>
            {"Season"}
          </span>
          <span className="rw g8 f14 sb mut">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>{"4"}</span>
            {"Partners"}
          </span>
          <span className="rw g8 f14 sb mut">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>{"5"}</span>
            {"Go live"}
          </span>
        </span>
        <span className="rw g12">
          <span className="mut f13 sb rw g6">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            {"Draft saved"}
          </span>
          <A to="SqF04s02" className="bt sec md">{"Back"}</A>
          <A to="SqF04s04" className="bt md">{"Continue to places"}</A>
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 400px", gap: "48px", alignItems: "start", padding: "40px 56px 56px", maxWidth: "1280px", margin: "0 auto" }}>
        <div className="col g24">
          <h1 className="dsp f40">{"Create an event"}</h1>
          <div className="fld">
            <span className="lab">{"What kind of place is it?"}</span>
            <div className="gr c4" style={{ gap: "10px" }}>
              <div className="card sel col g8" style={{ padding: "14px", borderRadius: "18px" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18h18M5 18V9l7-4 7 4v9M9 18v-5h6v5" />
                </svg>
                <span className="b f15">{"Festival"}</span>
                <span className="mut f12">{"Stages and a gate"}</span>
              </div>
              <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
                </svg>
                <span className="b f15">{"Market or fair"}</span>
                <span className="mut f12">{"Stalls and makers"}</span>
              </div>
              <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3" />
                </svg>
                <span className="b f15">{"Venue or mall"}</span>
                <span className="mut f12">{"Shops under one roof"}</span>
              </div>
              <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" />
                </svg>
                <span className="b f15">{"City or district"}</span>
                <span className="mut f12">{"Streets and places"}</span>
              </div>
            </div>
          </div>
          <div className="fld">
            <span className="lab">{"Name"}</span>
            <div className="inp on">
              <input className="f1 sq-field" aria-label={"Name"} defaultValue={"Aurora Summer"} type="text" autoComplete="off" />
            </div>
          </div>
          <div className="gr c2">
            <div className="fld">
              <span className="lab">{"First day"}</span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                </svg>
                <input className="f1 sq-field" aria-label={"First day"} defaultValue={"9 July"} type="text" autoComplete="off" />
              </div>
            </div>
            <div className="fld">
              <span className="lab">{"Last day"}</span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                </svg>
                <input className="f1 sq-field" aria-label={"Last day"} defaultValue={"11 July"} type="text" autoComplete="off" />
              </div>
            </div>
          </div>
          <div className="gr c2">
            <div className="fld">
              <span className="lab">{"Open from"}</span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <input className="f1 sq-field" aria-label={"Open from"} defaultValue={"14:00"} type="text" autoComplete="off" />
              </div>
            </div>
            <div className="fld">
              <span className="lab">{"Until"}</span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <input className="f1 sq-field" aria-label={"Until"} defaultValue={"02:00"} type="text" autoComplete="off" />
              </div>
            </div>
          </div>
          <div className="fld">
            <span className="lab">{"Where"}</span>
            <div className="inp">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <input className="f1 sq-field" aria-label={"Where"} defaultValue={"The lake shore, 30 km north of Bucharest"} type="text" autoComplete="off" />
            </div>
            <span className="f12 mut">{"You draw the exact area in the next step."}</span>
          </div>
          <div className="fld">
            <span className="lab">{"Visitors you expect"}</span>
            <div className="inp">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
              </svg>
              <input className="f1 sq-field" aria-label={"Visitors you expect"} defaultValue={"18,000"} type="text" autoComplete="off" />
            </div>
          </div>
          <div className="fld">
            <span className="lab">{"One line for fans"}</span>
            <div className="inp area">
              <textarea className="f1 sq-field" aria-label={"One line for fans"} defaultValue={"Three days, four stages and a lake. Quests follow you around."} rows={3} />
            </div>
          </div>
          <div className="fld">
            <span className="lab">{"Cover photo"}</span>
            <div className="card rw g12" style={{ padding: "10px" }}>
              <img className="th" src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="" style={{ width: "72px", height: "72px", borderRadius: "14px", objectPosition: "center" }} />
              <span className="col f1">
                <span className="b f14">{"aurora-summer.jpg"}</span>
                <span className="mut f12">{"Shown on the event hub and on every quest here"}</span>
              </span>
              <button type="button" className="bt xs sec">{"Replace"}</button>
            </div>
          </div>
        </div>
        <div className="col g16">
          <span className="lab">{"How fans will see it"}</span>
          <div className="ph" style={{ height: "230px" }}>
            <img src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="A festival on the lake shore in the evening" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>{"Chapter 2 of Aurora Summer"}</span>
            <div className="col g6" style={{ position: "absolute", left: "18px", right: "18px", bottom: "16px" }}>
              <h2 className="dsp f36">{"Aurora Summer"}</h2>
              <span className="f14" style={{ color: "#d9d4ee" }}>{"On the lake shore, 9 to 11 July"}</span>
            </div>
          </div>
          <div className="card" style={{ padding: "16px" }}>
            <span className="b">{"Before you go live"}</span>
            <div className="col g10" style={{ marginTop: "12px" }}>
              <div className="rw g10 f14">
                <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <span className="f1 ">{"Name, dates and cover"}</span>
              </div>
              <div className="rw g10 f14">
                <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
                  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </span>
                <span className="f1 mut">{"At least 3 places with a check-in"}</span>
              </div>
              <div className="rw g10 f14">
                <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
                  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </span>
                <span className="f1 mut">{"A season to belong to"}</span>
              </div>
              <div className="rw g10 f14">
                <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
                  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </span>
                <span className="f1 mut">{"One quest ready to publish"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
