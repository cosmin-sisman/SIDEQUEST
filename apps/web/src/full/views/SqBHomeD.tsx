// Brand home (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqBHomeD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#100c24", color: "#f7f3ea", "--h": "959px" } as CSSProperties}>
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
          <span className="rw g10" style={{ padding: "8px 10px", borderRadius: "14px", background: "#1b1638", border: "1px solid #3a3368", marginBottom: "6px" }}>
            <span className="it dsp f16" style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#ff5b3a", color: "#100c24" }}>{"b"}</span>
            <span className="col f1">
              <span className="b f14">{"Brisa"}</span>
              <span className="mut f12">{"Partner at Aurora"}</span>
            </span>
          </span>
          <span className="cnavl">{"Brisa"}</span>
          <A to="SqBHomeD" className="cnav on">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
            </svg>
            {"Home"}
          </A>
          <A to="SqBBuilderD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M15.500 8.500l-2 5-5 2 2-5z" />
            </svg>
            {"Quests"}
          </A>
          <A to="SqBReportD" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3" />
            </svg>
            {"Report"}
          </A>
          <span className="f1" />
          <span className="rw g10" style={{ padding: "10px" }}>
            <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#ffc83a", fontSize: "13px" }}>{"D"}</span>
            <span className="col f1">
              <span className="b f13">{"Dana Marin"}</span>
              <span className="mut f12">{"Brand manager"}</span>
            </span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10" />
            </svg>
          </span>
        </aside>
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">{"Brisa at Aurora"}</h1>
              <span className="mut f13">{"Saturday, day 2 of 3"}</span>
            </div>
            <A to="SqBBuilderD" className="bt md">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              {"New quest"}
            </A>
          </header>
          <div className="ccont col g20">
            <div className="gr c4">
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Fans who saw Brisa quests"}</span>
                  <span className="f12 sb ok rw g2">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                    {"14%"}
                  </span>
                </span>
                <span className="dsp f30">{"6,420"}</span>
                <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
                  <path d="M0.0 26.0 L20.0 24.4 L40.0 21.1 L60.0 17.9 L80.0 13.4 L100.0 8.9 L120.0 4.0 L120 30 L0 30 Z" fill="#d4ff3a" opacity="0.14" />
                  <path d="M0.0 26.0 L20.0 24.4 L40.0 21.1 L60.0 17.9 L80.0 13.4 L100.0 8.9 L120.0 4.0" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Started a Brisa quest"}</span>
                </span>
                <span className="dsp f30">{"412"}</span>
                <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
                  <path d="M0.0 26.0 L20.0 24.9 L40.0 22.1 L60.0 18.9 L80.0 14.4 L100.0 9.5 L120.0 4.0 L120 30 L0 30 Z" fill="#8c6bff" opacity="0.14" />
                  <path d="M0.0 26.0 L20.0 24.9 L40.0 22.1 L60.0 18.9 L80.0 14.4 L100.0 9.5 L120.0 4.0" fill="none" stroke="#8c6bff" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Cans handed out"}</span>
                </span>
                <span className="dsp f30">
                  {"88"}
                  <span className="f14 mut sb" style={{ marginLeft: "4px" }}>{"of 300"}</span>
                </span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Time at the stand"}</span>
                  <span className="f12 sb ok rw g2">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                    {"50 s before quests"}
                  </span>
                </span>
                <span className="dsp f30">
                  {"3:40"}
                  <span className="f14 mut sb" style={{ marginLeft: "4px" }}>{"min"}</span>
                </span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 360px", gap: "20px", alignItems: "start" }}>
              <div className="col g20">
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Your quests"}</h2>
                    </div>
                    <A to="SqBBuilderD" className="bt xs">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      {"New quest"}
                    </A>
                  </div>
                  <A to="SqBReportD" className="rw g12" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
                    <img className="th" src="/full/956a62b6bd3f14b4d1e88fe73083564d.jpg" alt="" style={{ width: "52px", height: "52px", borderRadius: "13px", objectPosition: "center" }} />
                    <span className="col f1 g2">
                      <span className="rw g8 wr">
                        <span className="b">{"Brisa's secret recipe"}</span>
                        <span className="cp sm ok">{"Live"}</span>
                      </span>
                      <span className="mut f13">{"Chain, 4 steps, ends with the can"}</span>
                    </span>
                    <span className="col ae">
                      <span className="mono f15">{"412"}</span>
                      <span className="mut f12">{"started"}</span>
                    </span>
                  </A>
                  <A to="SqBReportD" className="rw g12" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
                    <img className="th" src="/full/5c18b59d7037565d226a890512a7f3ce.jpg" alt="" style={{ width: "52px", height: "52px", borderRadius: "13px", objectPosition: "center" }} />
                    <span className="col f1 g2">
                      <span className="rw g8 wr">
                        <span className="b">{"Late show at the Lake Stage"}</span>
                        <span className="cp sm busy">{"In review"}</span>
                      </span>
                      <span className="mut f13">{"Sent to Northlight Events at 21:58"}</span>
                    </span>
                    <span className="col ae">
                      <span className="mono f15" />
                      <span className="mut f12">{"waiting"}</span>
                    </span>
                  </A>
                  <A to="SqBReportD" className="rw g12" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
                    <img className="th" src="/full/2fbc80903338b6710bf74943e92a5fc0.jpg" alt="" style={{ width: "52px", height: "52px", borderRadius: "13px", objectPosition: "center" }} />
                    <span className="col f1 g2">
                      <span className="rw g8 wr">
                        <span className="b">{"Summer in a can"}</span>
                        <span className="cp sm ">{"Draft"}</span>
                      </span>
                      <span className="mut f13">{"Hidden code under the cap"}</span>
                    </span>
                    <span className="col ae">
                      <span className="mono f15" />
                      <span className="mut f12">{"not sent"}</span>
                    </span>
                  </A>
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Scans at the stand"}</h2>
                    </div>
                    <span className="mut f13">{"Saturday"}</span>
                  </div>
                  <svg role="img" aria-label="Bar chart" viewBox="0 0 420 150" style={{ width: "100%", height: "auto" }}>
                    <rect x="12.2" y="109.9" width="45.5" height="18.1" rx="6.0" fill="#8c6bff" />
                    <text x="35.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"18"}</text>
                    <rect x="82.2" y="87.3" width="45.5" height="40.7" rx="6.0" fill="#8c6bff" />
                    <text x="105.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"19"}</text>
                    <rect x="152.2" y="64.7" width="45.5" height="63.3" rx="6.0" fill="#8c6bff" />
                    <text x="175.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"20"}</text>
                    <rect x="222.2" y="28.6" width="45.5" height="99.4" rx="6.0" fill="#8c6bff" />
                    <text x="245.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"21"}</text>
                    <rect x="292.2" y="6.0" width="45.5" height="122.0" rx="6.0" fill="#d4ff3a" />
                    <text x="315.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"22"}</text>
                    <rect x="362.2" y="73.8" width="45.5" height="54.2" rx="6.0" fill="#8c6bff" />
                    <text x="385.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"23"}</text>
                  </svg>
                </section>
              </div>
              <div className="col g20">
                <div className="card vio col g8" style={{ padding: "18px" }}>
                  <span className="f13 sb rw g6">
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                    </svg>
                    {"What changed"}
                  </span>
                  <span className="dsp f24">{"Fans stay 3 minutes 40 at the stand. Before quests it was 50 seconds."}</span>
                  <span className="f13 sb">{"Most of that time is step 3, the quiz about the recipe."}</span>
                </div>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Stock"}</h2>
                    </div>
                    <span className="cp sm ok">{"Open"}</span>
                  </div>
                  <div className="col g10">
                    <div className="rw jb">
                      <span className="b f14">{"Collectible cans"}</span>
                      <span className="mono f14">
                        <span className="lime">{"212"}</span>
                        {" of 300"}
                      </span>
                    </div>
                    <div className="pb" style={{ height: "10px", background: "#262050" }}>
                      <i style={{ width: "71%", background: "#d4ff3a" }} />
                    </div>
                    <div className="rw jb f13 mut">
                      <span>{"6 held for fans on their way"}</span>
                      <span>{"Runs out around 00:40"}</span>
                    </div>
                    <button type="button" className="bt sm sec full">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      {"Add stock"}
                    </button>
                  </div>
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"At the stand now"}</h2>
                    </div>
                    <A to="SqKScanD" className="sb f14 lime rw g4">
                      {"Open the scanner"}
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </A>
                  </div>
                  <div className="kv" style={{ padding: "7px 0" }}>
                    <span className="mut">{"Crew on shift"}</span>
                    <span className="sb">{"Tudor, Elena"}</span>
                  </div>
                  <div className="kv" style={{ padding: "7px 0" }}>
                    <span className="mut">{"Queue"}</span>
                    <span className="sb">{"7 fans, about 3 min"}</span>
                  </div>
                  <div className="kv" style={{ padding: "7px 0" }}>
                    <span className="mut">{"Refused scans today"}</span>
                    <span className="sb">{"3"}</span>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
