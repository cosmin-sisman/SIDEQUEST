// Fraud and fair play (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqCFraudM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "1624px" } as CSSProperties}>
      <div className="cmtop">
        <img className="th" src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="" style={{ width: "36px", height: "36px", borderRadius: "11px", objectPosition: "center 80%" }} />
        <div className="col f1">
          <span className="dsp f20 el">{"Fair play"}</span>
          <span className="mut f12 el">{"3 accounts on hold"}</span>
        </div>
        <button type="button" className="ib sm line" aria-label="Alerts">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
          </svg>
        </button>
      </div>
      <div className="col g16" style={{ padding: "16px" }}>
        <div className="gr c2">
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">{"Flagged today"}</span>
            </span>
            <span className="dsp f30">
              {"14"}
              <span className="f14 mut sb" style={{ marginLeft: "4px" }}>{"0.3% of players"}</span>
            </span>
          </div>
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">{"Accounts on hold"}</span>
            </span>
            <span className="dsp f30">{"3"}</span>
          </div>
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">{"Quests voided"}</span>
            </span>
            <span className="dsp f30">{"22"}</span>
          </div>
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">{"False alarms last week"}</span>
            </span>
            <span className="dsp f30">{"4%"}</span>
          </div>
        </div>
        <div className="card col g12" style={{ padding: "18px", borderColor: "rgba(255,176,32,.5)" }}>
          <div className="rw g12">
            <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#ff5b3a", fontSize: "16px" }}>{"A"}</span>
            <span className="col f1">
              <span className="b">{"Andrei C., on hold since 21:14"}</span>
              <span className="mut f13">{"Told why, and how to answer. No reply yet."}</span>
            </span>
          </div>
          <div className="rw g10 wr">
            <button type="button" className="bt sm">{"Lift the hold"}</button>
            <button type="button" className="bt sm sec">{"Void 3 quests"}</button>
            <button type="button" className="bt sm dline">{"Close the account"}</button>
          </div>
          <A to="SqBlockedM" className="f13 sb lime rw g4">
            {"See what the fan sees"}
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </A>
        </div>
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">{"Open cases"}</h2>
            </div>
            <span className="mut f13">{"Risk score"}</span>
          </div>
          <div className="rw g12 as" style={{ padding: "14px 0" }}>
            <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#ff5b3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="6" cy="18" r="2.500" />
                <circle cx="18" cy="6" r="2.500" />
                <path d="M8.500 18H14a3.500 3.500 0 0 0 0-7h-4a3.500 3.500 0 0 1 0-7h5.500" />
              </svg>
            </span>
            <span className="col f1 g2">
              <span className="rw g8 wr">
                <span className="b f14">{"Impossible travel"}</span>
                <span className="cp sm busy">{"On hold"}</span>
              </span>
              <span className="mut f13">{"Andrei C.. 3 check-ins, 40 km apart, in 2 minutes"}</span>
            </span>
            <span className="col ae g4">
              <span className="mono f14 bad">{"0.94"}</span>
              <span className="f12 sb lime">{"Open"}</span>
            </span>
          </div>
          <div className="rw g12 as" style={{ padding: "14px 0", borderTop: "1px solid #2a2450" }}>
            <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#ff5b3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 8h12v12H8zM16 8V4H4v12h4" />
              </svg>
            </span>
            <span className="col f1 g2">
              <span className="rw g8 wr">
                <span className="b f14">{"Same photo, 5 accounts"}</span>
                <span className="cp sm bad">{"Quests voided"}</span>
              </span>
              <span className="mut f13">{"5 fans. One mural photo sent from five accounts"}</span>
            </span>
            <span className="col ae g4">
              <span className="mono f14 bad">{"0.91"}</span>
              <span className="f12 sb lime">{"Open"}</span>
            </span>
          </div>
          <div className="rw g12 as" style={{ padding: "14px 0", borderTop: "1px solid #2a2450" }}>
            <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#ffc83a", color: "#100c24" }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="8" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
            <span className="col f1 g2">
              <span className="rw g8 wr">
                <span className="b f14">{"Mock location"}</span>
                <span className="cp sm busy">{"On hold"}</span>
              </span>
              <span className="mut f13">{"Sorin V.. The phone reports a location app in developer mode"}</span>
            </span>
            <span className="col ae g4">
              <span className="mono f14 busy">{"0.88"}</span>
              <span className="f12 sb lime">{"Open"}</span>
            </span>
          </div>
          <div className="rw g12 as" style={{ padding: "14px 0", borderTop: "1px solid #2a2450" }}>
            <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#ffc83a", color: "#100c24" }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 5h16v11H9l-5 4z" />
              </svg>
            </span>
            <span className="col f1 g2">
              <span className="rw g8 wr">
                <span className="b f14">{"A code went around"}</span>
                <span className="cp sm ok">{"Code retired"}</span>
              </span>
              <span className="mut f13">{"Brisa cap code. Used 41 times in 3 minutes, from 2 networks"}</span>
            </span>
            <span className="col ae g4">
              <span className="mono f14 busy">{"0.86"}</span>
              <span className="f12 sb lime">{"Open"}</span>
            </span>
          </div>
        </section>
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">{"Rules"}</h2>
              <span className="mut f13">{"Defaults for every quest here"}</span>
            </div>
            <button type="button" className="bt xs sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4" />
              </svg>
              {"Edit"}
            </button>
          </div>
          <div className="rw jb g12 f14" style={{ padding: "9px 0" }}>
            <span className="col">
              <span className="sb">{"Zone radius"}</span>
              <span className="mut f12">{"How close counts as there"}</span>
            </span>
            <span className="cp mono">{"60 m"}</span>
          </div>
          <div className="rw jb g12 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="col">
              <span className="sb">{"Minimum time inside"}</span>
              <span className="mut f12">{"Stops drive-by check-ins"}</span>
            </span>
            <span className="cp mono">{"2 min"}</span>
          </div>
          <div className="rw jb g12 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="col">
              <span className="sb">{"Top speed between check-ins"}</span>
              <span className="mut f12">{"Faster than this is flagged"}</span>
            </span>
            <span className="cp mono">{"120 km/h"}</span>
          </div>
          <div className="rw jb g12 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="col">
              <span className="sb">{"Photo pass score"}</span>
              <span className="mut f12">{"Below it, a person looks"}</span>
            </span>
            <span className="cp mono">{"0.80"}</span>
          </div>
          <div className="rw jb g12 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="col">
              <span className="sb">{"Same photo check"}</span>
              <span className="mut f12">{"Across all accounts"}</span>
            </span>
            <span className="tg on" role="switch" aria-checked="true">
              <i />
            </span>
          </div>
          <div className="rw jb g12 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="col">
              <span className="sb">{"Accounts per phone"}</span>
              <span className="mut f12" />
            </span>
            <span className="cp mono">{"2"}</span>
          </div>
          <div className="rw jb g12 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="col">
              <span className="sb">{"Wrong codes before a pause"}</span>
              <span className="mut f12">{"10 minute pause"}</span>
            </span>
            <span className="cp mono">{"3"}</span>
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
        <A to="SqCModerationM" className="tab on">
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
