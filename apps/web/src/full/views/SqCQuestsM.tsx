// Quests (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqCQuestsM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "1410px" } as CSSProperties}>
      <div className="cmtop">
        <img className="th" src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="" style={{ width: "36px", height: "36px", borderRadius: "11px", objectPosition: "center 80%" }} />
        <div className="col f1">
          <span className="dsp f20 el">{"Quests"}</span>
          <span className="mut f12 el">{"24 quests, 12 live"}</span>
        </div>
        <button type="button" className="ib sm line" aria-label="Alerts">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
          </svg>
        </button>
      </div>
      <div className="ctabs" style={{ padding: "0 16px", gap: "20px", overflow: "hidden" }}>
        <span className="ctab on">{"All 24"}</span>
        <span className="ctab">{"Live 12"}</span>
        <span className="ctab">{"Scheduled 4"}</span>
        <span className="ctab">{"In review 2"}</span>
      </div>
      <div className="col g16" style={{ padding: "16px" }}>
        <div className="fld">
          <div className="inp md pill">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4.5 4.5" />
            </svg>
            <input className="f1 sq-field" placeholder={"Search quests"} type="text" autoComplete="off" />
          </div>
        </div>
        <div className="col g10">
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <img className="th" src="/full/235719d3ae24b5b504b9c522c182c54a.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                <span className="col">
                  <span className="b">{"The light behind the stage"}</span>
                  <span className="mut f12">{"Photo clue, tap, live moment, video, post"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Form"}</span>
              <span className="sb">
                <span className="cp sm sur">
                  <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                  {"Chain"}
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Status"}</span>
              <span className="sb">
                <span className="cp sm ok">{"Live"}</span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Finish rate"}</span>
              <span className="sb">
                <span className="mono lime">{"39%"}</span>
              </span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <img className="th" src="/full/956a62b6bd3f14b4d1e88fe73083564d.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                <span className="col">
                  <span className="b">{"Brisa's secret recipe"}</span>
                  <span className="mut f12">{"Scan, codes, quiz, drop"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Form"}</span>
              <span className="sb">
                <span className="cp sm sur">
                  <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                  {"Chain"}
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Status"}</span>
              <span className="sb">
                <span className="cp sm ok">{"Live"}</span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Finish rate"}</span>
              <span className="sb">
                <span className="mono lime">{"23%"}</span>
              </span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <img className="th" src="/full/6bb9691d570bf979febfff993d731286.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                <span className="col">
                  <span className="b">{"Aurora stages"}</span>
                  <span className="mut f12">{"Tap in, 10 minutes"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Form"}</span>
              <span className="sb">
                <span className="cp sm sur">
                  <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#ffc83a", display: "block" }} />
                  {"Collection"}
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Status"}</span>
              <span className="sb">
                <span className="cp sm ok">{"Live"}</span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Finish rate"}</span>
              <span className="sb">
                <span className="mono lime">{"44%"}</span>
              </span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <img className="th" src="/full/12661d3ba2c5607d8aea93b57a2a384c.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                <span className="col">
                  <span className="b">{"Road to Aurora"}</span>
                  <span className="mut f12">{"Ticket, zone, friend, tap"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Form"}</span>
              <span className="sb">
                <span className="cp sm sur">
                  <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                  {"Chain"}
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Status"}</span>
              <span className="sb">
                <span className="cp sm ok">{"Live"}</span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Finish rate"}</span>
              <span className="sb">
                <span className="mono lime">{"66%"}</span>
              </span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <img className="th" src="/full/d46991bacc99889529115c308c554aa2.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                <span className="col">
                  <span className="b">{"Something new on your way"}</span>
                  <span className="mut f12">{"Picked for the fan, zone, photo"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Form"}</span>
              <span className="sb">
                <span className="cp sm sur">
                  <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                  {"Daily"}
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Status"}</span>
              <span className="sb">
                <span className="cp sm ok">{"Live"}</span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Finish rate"}</span>
              <span className="sb">
                <span className="mono lime">{"71%"}</span>
              </span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <img className="th" src="/full/9366d4934098a04cfc546417eabe9dd5.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                <span className="col">
                  <span className="b">{"Three questions on the tram"}</span>
                  <span className="mut f12">{"Timed quiz"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Form"}</span>
              <span className="sb">
                <span className="cp sm sur">
                  <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                  {"Daily"}
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Status"}</span>
              <span className="sb">
                <span className="cp sm ok">{"Live"}</span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Finish rate"}</span>
              <span className="sb">
                <span className="mono lime">{"88%"}</span>
              </span>
            </div>
          </div>
        </div>
        <A to="SqQB1M" className="bt full md">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          {"New quest"}
        </A>
      </div>
      <nav className="tabbar" aria-label="Main">
        <A to="SqCOverviewM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
          </svg>
          <span>{"Overview"}</span>
        </A>
        <A to="SqCLiveM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12h4l3-7 4 14 3-7h6" />
          </svg>
          <span>{"Live"}</span>
        </A>
        <A to="SqCQuestsM" className="tab on">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M15.500 8.500l-2 5-5 2 2-5z" />
          </svg>
          <span>{"Quests"}</span>
        </A>
        <A to="SqCModerationM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span>{"Review"}</span>
        </A>
        <A to="SqCTeamM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <span>{"More"}</span>
        </A>
      </nav>
    </div>
  )
}
