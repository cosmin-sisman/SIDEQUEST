// Push and announcements (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqCPushM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "1997px" } as CSSProperties}>
      <div className="cmtop">
        <img className="th" src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="" style={{ width: "36px", height: "36px", borderRadius: "11px", objectPosition: "center 80%" }} />
        <div className="col f1">
          <span className="dsp f20 el">{"Push"}</span>
          <span className="mut f12 el">{"3 sent today"}</span>
        </div>
        <button type="button" className="ib sm line" aria-label="Alerts">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
          </svg>
        </button>
      </div>
      <div className="col g16" style={{ padding: "16px" }}>
        <div className="fld">
          <span className="lab">{"Who gets it"}</span>
          <div className="card col g10" style={{ padding: "14px" }}>
            <div className="rw g8 wr">
              <span className="cp lime">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                {"At Aurora now"}
              </span>
              <span className="cp">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="8" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                {"Within 300 m of the Lake Stage"}
              </span>
              <span className="cp">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
                {"Has not finished Aurora stages"}
              </span>
              <span className="cp line">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                {"Add a rule"}
              </span>
            </div>
            <div className="rw jb">
              <span className="mono f24">
                {"1,240 "}
                <span className="f13 mut">{"fans"}</span>
              </span>
              <span className="mut f13">{"118 left out, they already got two today"}</span>
            </div>
          </div>
        </div>
        <div className="fld">
          <span className="lab">{"Title"}</span>
          <div className="inp on">
            <input className="f1 sq-field" aria-label={"Title"} defaultValue={"Space at the Lake Stage right now"} type="text" autoComplete="off" />
          </div>
          <span className="f12 mut">{"34 of 50 characters"}</span>
        </div>
        <div className="fld">
          <span className="lab">{"Message"}</span>
          <div className="inp area">
            <textarea className="f1 sq-field" aria-label={"Message"} defaultValue={"Kino Sol starts in 10 minutes. Tap in for double XP."} rows={3} />
          </div>
        </div>
        <div className="gr c2">
          <div className="fld">
            <span className="lab">{"Opens"}</span>
            <div className="inp">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M15.500 8.500l-2 5-5 2 2-5z" />
              </svg>
              <input className="f1 sq-field" aria-label={"Opens"} defaultValue={"Aurora stages"} type="text" autoComplete="off" />
            </div>
          </div>
          <div className="fld">
            <span className="lab">{"When"}</span>
            <div className="inp">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <input className="f1 sq-field" aria-label={"When"} defaultValue={"Now"} type="text" autoComplete="off" />
            </div>
          </div>
        </div>
        <div className="col ac g12">
          <div className="phn" style={{ width: "252px", height: "524px", borderRadius: "35px" }}>
            <div style={{ width: "390px", height: "844px", transform: "scale(0.6)", transformOrigin: "0 0", overflow: "hidden", borderRadius: "0px" }}>
              <div style={{ width: "390px", height: "844px", background: "#100c24", position: "relative", overflow: "hidden" }}>
                <img src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 70%" }} />
                <div className="scr dk" />
                <div className="col ac" style={{ position: "relative", paddingTop: "86px" }}>
                  <span className="f18 sb">{"Saturday, 10 July"}</span>
                  <span className="dsp f96" style={{ lineHeight: "1" }}>{"22:20"}</span>
                </div>
                <div style={{ position: "absolute", left: "14px", right: "14px", top: "300px", background: "rgba(27,22,56,.92)", borderRadius: "24px", padding: "14px 16px" }} className="rw g12 as">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                    </svg>
                  </span>
                  <span className="col f1 g2">
                    <span className="rw jb">
                      <span className="b f15">{"Space at the Lake Stage right now"}</span>
                      <span className="mut f12">{"now"}</span>
                    </span>
                    <span className="f14" style={{ color: "#d9d4ee" }}>{"Kino Sol starts in 10 minutes. Tap in for double XP."}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <span className="mut f13">{"How it lands on a locked phone"}</span>
        </div>
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">{"Sent today"}</h2>
            </div>
          </div>
          <div className="col g10">
            <div className="mcard">
              <div className="b">
                <span className="rw g10">
                  <span className="col">
                    <span className="b">{"Luna Vale starts at the Small Stage"}</span>
                    <span className="mut f12">{"Artists you saved"}</span>
                  </span>
                </span>
              </div>
              <div className="kv">
                <span className="mut">{"Sent"}</span>
                <span className="sb">{"21:25"}</span>
              </div>
              <div className="kv">
                <span className="mut">{"To"}</span>
                <span className="sb">{"860"}</span>
              </div>
              <div className="kv">
                <span className="mut">{"Opened"}</span>
                <span className="sb">
                  <span className="mono lime">{"57%"}</span>
                </span>
              </div>
            </div>
            <div className="mcard">
              <div className="b">
                <span className="rw g10">
                  <span className="col">
                    <span className="b">{"Brisa cans are going, 230 left"}</span>
                    <span className="mut f12">{"Limited drop"}</span>
                  </span>
                </span>
              </div>
              <div className="kv">
                <span className="mut">{"Sent"}</span>
                <span className="sb">{"21:20"}</span>
              </div>
              <div className="kv">
                <span className="mut">{"To"}</span>
                <span className="sb">{"2,180"}</span>
              </div>
              <div className="kv">
                <span className="mut">{"Opened"}</span>
                <span className="sb">
                  <span className="mono lime">{"33%"}</span>
                </span>
              </div>
            </div>
            <div className="mcard">
              <div className="b">
                <span className="rw g10">
                  <span className="col">
                    <span className="b">{"Gates are open, your first quest is at the entrance"}</span>
                    <span className="mut f12">{"Everyone with a ticket"}</span>
                  </span>
                </span>
              </div>
              <div className="kv">
                <span className="mut">{"Sent"}</span>
                <span className="sb">{"14:05"}</span>
              </div>
              <div className="kv">
                <span className="mut">{"To"}</span>
                <span className="sb">{"9,640"}</span>
              </div>
              <div className="kv">
                <span className="mut">{"Opened"}</span>
                <span className="sb">
                  <span className="mono lime">{"62%"}</span>
                </span>
              </div>
            </div>
          </div>
        </section>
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
        <A to="SqCQuestsM" className="tab">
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
        <A to="SqCTeamM" className="tab on">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <span>{"More"}</span>
        </A>
      </nav>
    </div>
  )
}
