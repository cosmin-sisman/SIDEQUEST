// Flow 6, step 1: The flag and the hold. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF06s01() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#100c24", color: "#f7f3ea", "--h": "949px" } as CSSProperties}>
      <div className="csh" style={{ minHeight: "900px" }}>
        <aside className="cside">
          <span style={{ padding: "6px 10px 16px", display: "block" }}>
            <span className="rw g10">
              <span className="it" style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#d4ff3a" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                </svg>
              </span>
              <span className="dsp" style={{ fontSize: "18px", color: "#f7f3ea" }}>{"sidequest"}</span>
            </span>
          </span>
          <A to="SqCEventsD" className="rw g10" style={{ padding: "8px 10px", borderRadius: "14px", background: "#1b1638", border: "1px solid #3a3368", marginBottom: "6px" }}>
            <img className="th" src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="" style={{ width: "34px", height: "34px", borderRadius: "10px", objectPosition: "center 80%" }} />
            <span className="col f1">
              <span className="b f14 el">{"Aurora Summer"}</span>
              <span className="mut f12">{"9 to 11 July"}</span>
            </span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 9l7 7 7-7" />
            </svg>
          </A>
          <span className="cnavl">{"Run"}</span>
          <A to="SqCOverviewD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
            </svg>
            {"Overview"}
          </A>
          <A to="SqCLiveD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12h4l3-7 4 14 3-7h6" />
            </svg>
            {"Live ops"}
            <span className="live" style={{ marginLeft: "auto" }} />
          </A>
          <span className="cnavl">{"Build"}</span>
          <A to="SqCQuestsD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M15.500 8.500l-2 5-5 2 2-5z" />
            </svg>
            {"Quests"}
          </A>
          <A to="SqCSeasonD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
            </svg>
            {"Seasons"}
          </A>
          <A to="SqCPlacesD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {"Places"}
          </A>
          <A to="SqCInventoryD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
            </svg>
            {"Rewards"}
          </A>
          <span className="cnavl">{"Review"}</span>
          <A to="SqCModerationD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            {"Moderation"}
            <span className="cp sm" style={{ marginLeft: "auto", background: "#262050" }}>{"12"}</span>
          </A>
          <A to="SqCFraudD" className="cnav on">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z" />
            </svg>
            {"Fraud"}
            <span className="cp sm" style={{ marginLeft: "auto", background: "#262050" }}>{"3"}</span>
          </A>
          <A to="SqCPartnersD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
            </svg>
            {"Partners"}
            <span className="cp sm" style={{ marginLeft: "auto", background: "#262050" }}>{"2"}</span>
          </A>
          <span className="cnavl">{"Grow"}</span>
          <A to="SqCAnalyticsD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3" />
            </svg>
            {"Analytics"}
          </A>
          <A to="SqCFansD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="8" r="3.5" />
              <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
            </svg>
            {"Fans"}
          </A>
          <A to="SqCPushD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 10v4l3 .500v-5zM7 9.500L19 5v14L7 14.500M9 15v4h3v-3" />
            </svg>
            {"Push"}
          </A>
          <span className="cnavl">{"Settings"}</span>
          <A to="SqCTeamD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="8" cy="9" r="3" />
              <circle cx="16" cy="9" r="3" />
              <path d="M2.500 19c.600-3 2.800-4.500 5.500-4.500s4.900 1.500 5.500 4.500M13 14.800c.900-.200 1.900-.300 3-.300 2.700 0 4.900 1.500 5.500 4.500" />
            </svg>
            {"Team"}
          </A>
          <A to="SqCIntegrationsD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
            </svg>
            {"Integrations"}
          </A>
          <span className="f1" />
          <span className="rw g10" style={{ padding: "10px" }}>
            <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#4cd3ff", fontSize: "13px" }}>{"R"}</span>
            <span className="col f1">
              <span className="b f13">{"Radu Pop"}</span>
              <span className="mut f12">{"Organizer, owner"}</span>
            </span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10" />
            </svg>
          </span>
        </aside>
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">{"Fraud and fair play"}</h1>
              <span className="mut f13">{"14 flags today, 3 accounts on hold"}</span>
            </div>
            <button type="button" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
              </svg>
              {"Export the log"}
            </button>
          </header>
          <div className="ccont col g20">
            <div className="gr c4">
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
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 400px", gap: "20px", alignItems: "start" }}>
              <div className="col g20">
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
                  <A to="SqF06s02" className="f13 sb lime rw g4">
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
                  <div className="rw g12 as" style={{ padding: "14px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#ffc83a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 3h10v18H7zM11 18h2" />
                      </svg>
                    </span>
                    <span className="col f1 g2">
                      <span className="rw g8 wr">
                        <span className="b f14">{"One phone, 7 accounts"}</span>
                        <span className="cp sm sky">{"Watching"}</span>
                      </span>
                      <span className="mut f13">{"7 fans. Same device signs in again and again"}</span>
                    </span>
                    <span className="col ae g4">
                      <span className="mono f14 busy">{"0.82"}</span>
                      <span className="f12 sb lime">{"Open"}</span>
                    </span>
                  </div>
                </section>
              </div>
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
          </div>
        </div>
      </div>
    </div>
  )
}
