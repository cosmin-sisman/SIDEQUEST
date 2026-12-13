// Flow 3, step 9: Brisa reads the report. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF03s09() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#100c24", color: "#f7f3ea", "--h": "900px" } as CSSProperties}>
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
          <A to="SqBHomeD" className="cnav">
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
          <A to="SqBReportD" className="cnav on">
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
              <h1 className="dsp f26">{"Report"}</h1>
              <span className="mut f13">{"Totals only. Fans are never listed by name."}</span>
            </div>
            <span className="cp sur">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
              </svg>
              {"Aurora, so far"}
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 9l7 7 7-7" />
              </svg>
            </span>
            <button type="button" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
              </svg>
              {"Download the report"}
            </button>
          </header>
          <div className="ctabs">
            <span className="ctab on">{"Overview"}</span>
            <span className="ctab">{"Brisa's secret recipe"}</span>
            <span className="ctab">{"Late show"}</span>
          </div>
          <div className="ccont col g20">
            <div className="gr c4">
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Saw a Brisa quest"}</span>
                </span>
                <span className="dsp f30">{"6,420"}</span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Finished the recipe"}</span>
                </span>
                <span className="dsp f30">
                  {"94"}
                  <span className="f14 mut sb" style={{ marginLeft: "4px" }}>{"of 412"}</span>
                </span>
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
                  <span className="mut f13 sb">{"Came back to the stand"}</span>
                </span>
                <span className="dsp f30">{"31%"}</span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) minmax(0,1fr) minmax(0,1fr)", gap: "20px", alignItems: "start" }}>
              <section className="card" style={{ padding: "18px" }}>
                <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                  <div className="col g2">
                    <h2 className="b f16">{"Brisa's secret recipe, step by step"}</h2>
                    <span className="mut f13">{"Friday 16:00 to Saturday 22:19"}</span>
                  </div>
                </div>
                <div className="col g12">
                  <div className="col g6">
                    <div className="rw jb f13">
                      <span className="sb">{"Saw the quest"}</span>
                      <span className="mono">{"6,420"}</span>
                    </div>
                    <div className="pb" style={{ height: "26px", background: "#262050", borderRadius: "9px" }}>
                      <i style={{ width: "100%", background: "#ff5b3a", borderRadius: "9px", opacity: "1.00" }} />
                    </div>
                    <span className="mono f12 mut">{"everyone who saw it"}</span>
                  </div>
                  <div className="col g6">
                    <div className="rw jb f13">
                      <span className="sb">{"Scanned at the stand"}</span>
                      <span className="mono">{"412"}</span>
                    </div>
                    <div className="pb" style={{ height: "26px", background: "#262050", borderRadius: "9px" }}>
                      <i style={{ width: "6%", background: "#ff5b3a", borderRadius: "9px", opacity: "0.86" }} />
                    </div>
                    <span className="mono f12 mut">{"6% of the step before"}</span>
                  </div>
                  <div className="col g6">
                    <div className="rw jb f13">
                      <span className="sb">{"Found the three codes"}</span>
                      <span className="mono">{"236"}</span>
                    </div>
                    <div className="pb" style={{ height: "26px", background: "#262050", borderRadius: "9px" }}>
                      <i style={{ width: "4%", background: "#ff5b3a", borderRadius: "9px", opacity: "0.72" }} />
                    </div>
                    <span className="mono f12 mut">{"57% of the step before"}</span>
                  </div>
                  <div className="col g6">
                    <div className="rw jb f13">
                      <span className="sb">{"Passed the quiz"}</span>
                      <span className="mono">{"171"}</span>
                    </div>
                    <div className="pb" style={{ height: "26px", background: "#262050", borderRadius: "9px" }}>
                      <i style={{ width: "3%", background: "#ff5b3a", borderRadius: "9px", opacity: "0.58" }} />
                    </div>
                    <span className="mono f12 mut">{"72% of the step before"}</span>
                  </div>
                  <div className="col g6">
                    <div className="rw jb f13">
                      <span className="sb">{"Claimed a can"}</span>
                      <span className="mono">{"94"}</span>
                    </div>
                    <div className="pb" style={{ height: "26px", background: "#262050", borderRadius: "9px" }}>
                      <i style={{ width: "1%", background: "#ff5b3a", borderRadius: "9px", opacity: "0.44" }} />
                    </div>
                    <span className="mono f12 mut">{"55% of the step before"}</span>
                  </div>
                </div>
              </section>
              <div className="col g20">
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Compared with a plain sampling stand"}</h2>
                    </div>
                  </div>
                  <div className="rw jb f14" style={{ padding: "10px 0" }}>
                    <span className="col">
                      <span className="sb">{"Time with the brand"}</span>
                      <span className="mut f12">{"50 seconds without a quest"}</span>
                    </span>
                    <span className="mono f17 lime">{"3 min 40"}</span>
                  </div>
                  <div className="rw jb f14" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="col">
                      <span className="sb">{"Fans who can name the flavour"}</span>
                      <span className="mut f12">{"Asked in the quiz, step 3"}</span>
                    </span>
                    <span className="mono f17 lime">{"71%"}</span>
                  </div>
                  <div className="rw jb f14" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="col">
                      <span className="sb">{"Follows for Brisa in the app"}</span>
                      <span className="mut f12">{"They get the next Brisa quest first"}</span>
                    </span>
                    <span className="mono f17 lime">{"412"}</span>
                  </div>
                </section>
              </div>
              <div className="col g20">
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Who played"}</h2>
                      <span className="mut f13">{"By level. No names, no contact details."}</span>
                    </div>
                  </div>
                  <div className="rw g20">
                    <span className="rel" style={{ width: "132px", height: "132px", display: "block", flexShrink: "0" }}>
                      <svg aria-hidden="true" width="132" height="132">
                        <circle cx="66.0" cy="66.0" r="57.0" fill="none" stroke="#d99a6c" strokeWidth="18" strokeDasharray="133.1 225.0" strokeDashoffset="0.0" transform="rotate(-90 66.0 66.0)" strokeLinecap="round" />
                        <circle cx="66.0" cy="66.0" r="57.0" fill="none" stroke="#c9cbe0" strokeWidth="18" strokeDasharray="143.8 214.3" strokeDashoffset="-136.1" transform="rotate(-90 66.0 66.0)" strokeLinecap="round" />
                        <circle cx="66.0" cy="66.0" r="57.0" fill="none" stroke="#ffc83a" strokeWidth="18" strokeDasharray="57.9 300.3" strokeDashoffset="-282.9" transform="rotate(-90 66.0 66.0)" strokeLinecap="round" />
                        <circle cx="66.0" cy="66.0" r="57.0" fill="none" stroke="#4cd3ff" strokeWidth="18" strokeDasharray="11.3 346.8" strokeDashoffset="-343.8" transform="rotate(-90 66.0 66.0)" strokeLinecap="round" />
                      </svg>
                      <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                        <span className="mono f22">{"412"}</span>
                        <span className="mut f11">{"fans"}</span>
                      </span>
                    </span>
                    <div className="col g8 f1">
                      <div className="rw g8 f13">
                        <i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#d99a6c", display: "block" }} />
                        <span className="f1 sb">{"Bronze"}</span>
                        <span className="mono">{"38%"}</span>
                      </div>
                      <div className="rw g8 f13">
                        <i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#c9cbe0", display: "block" }} />
                        <span className="f1 sb">{"Silver"}</span>
                        <span className="mono">{"41%"}</span>
                      </div>
                      <div className="rw g8 f13">
                        <i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#ffc83a", display: "block" }} />
                        <span className="f1 sb">{"Gold"}</span>
                        <span className="mono">{"17%"}</span>
                      </div>
                      <div className="rw g8 f13">
                        <i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#4cd3ff", display: "block" }} />
                        <span className="f1 sb">{"Platinum"}</span>
                        <span className="mono">{"4%"}</span>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Cans handed out, by hour"}</h2>
                    </div>
                  </div>
                  <svg role="img" aria-label="Bar chart" viewBox="0 0 420 150" style={{ width: "100%", height: "auto" }}>
                    <rect x="12.2" y="119.0" width="45.5" height="9.0" rx="6.0" fill="#8c6bff" />
                    <text x="35.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"18"}</text>
                    <rect x="82.2" y="100.9" width="45.5" height="27.1" rx="6.0" fill="#8c6bff" />
                    <text x="105.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"19"}</text>
                    <rect x="152.2" y="78.3" width="45.5" height="49.7" rx="6.0" fill="#8c6bff" />
                    <text x="175.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"20"}</text>
                    <rect x="222.2" y="42.1" width="45.5" height="85.9" rx="6.0" fill="#8c6bff" />
                    <text x="245.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"21"}</text>
                    <rect x="292.2" y="6.0" width="45.5" height="122.0" rx="6.0" fill="#ff5b3a" />
                    <text x="315.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"22"}</text>
                    <rect x="362.2" y="24.1" width="45.5" height="103.9" rx="6.0" fill="#8c6bff" />
                    <text x="385.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"23"}</text>
                  </svg>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
