// Analytics (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqCAnalyticsD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#100c24", color: "#f7f3ea", "--h": "1205px" } as CSSProperties}>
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
          <A to="SqCFraudD" className="cnav">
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
          <A to="SqCAnalyticsD" className="cnav on">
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
              <h1 className="dsp f26">{"Analytics"}</h1>
              <span className="mut f13">{"Aurora Summer, 1 June to today"}</span>
            </div>
            <span className="cp sur">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
              </svg>
              {"Season to date"}
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 9l7 7 7-7" />
              </svg>
            </span>
            <button type="button" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
              </svg>
              {"Export"}
            </button>
          </header>
          <div className="ctabs">
            <span className="ctab on">{"Overview"}</span>
            <span className="ctab">{"Quests"}</span>
            <span className="ctab">{"Proofs"}</span>
            <span className="ctab">{"Places"}</span>
            <span className="ctab">{"Partners"}</span>
            <span className="ctab">{"Retention"}</span>
          </div>
          <div className="ccont col g20">
            <div className="gr c4">
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Fans who played"}</span>
                  <span className="f12 sb ok rw g2">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                    {"24% on last season"}
                  </span>
                </span>
                <span className="dsp f30">{"16,480"}</span>
                <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
                  <path d="M0.0 26.0 L20.0 23.2 L40.0 17.8 L60.0 15.0 L80.0 9.5 L100.0 6.8 L120.0 4.0 L120 30 L0 30 Z" fill="#d4ff3a" opacity="0.14" />
                  <path d="M0.0 26.0 L20.0 23.2 L40.0 17.8 L60.0 15.0 L80.0 9.5 L100.0 6.8 L120.0 4.0" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Quests finished"}</span>
                </span>
                <span className="dsp f30">{"61,940"}</span>
                <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
                  <path d="M0.0 26.0 L20.0 21.8 L40.0 20.2 L60.0 15.5 L80.0 11.3 L100.0 7.7 L120.0 4.0 L120 30 L0 30 Z" fill="#8c6bff" opacity="0.14" />
                  <path d="M0.0 26.0 L20.0 21.8 L40.0 20.2 L60.0 15.5 L80.0 11.3 L100.0 7.7 L120.0 4.0" fill="none" stroke="#8c6bff" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Zones visited per fan"}</span>
                  <span className="f12 sb ok rw g2">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                    {"2.3 before quests"}
                  </span>
                </span>
                <span className="dsp f30">{"4.1"}</span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Came back the week after"}</span>
                  <span className="f12 sb ok rw g2">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                    {"9 pt"}
                  </span>
                </span>
                <span className="dsp f30">{"62%"}</span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.15fr) minmax(0,1fr) minmax(0,1fr)", gap: "20px", alignItems: "start" }}>
              <section className="card" style={{ padding: "18px" }}>
                <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                  <div className="col g2">
                    <h2 className="b f16">{"From seeing a quest to holding a prize"}</h2>
                    <span className="mut f13">{"Aurora, Friday and Saturday"}</span>
                  </div>
                </div>
                <div className="col g12">
                  <div className="col g6">
                    <div className="rw jb f13">
                      <span className="sb">{"Saw a quest"}</span>
                      <span className="mono">{"18,240"}</span>
                    </div>
                    <div className="pb" style={{ height: "26px", background: "#262050", borderRadius: "9px" }}>
                      <i style={{ width: "100%", background: "#d4ff3a", borderRadius: "9px", opacity: "1.00" }} />
                    </div>
                    <span className="mono f12 mut">{"everyone who saw it"}</span>
                  </div>
                  <div className="col g6">
                    <div className="rw jb f13">
                      <span className="sb">{"Started it"}</span>
                      <span className="mono">{"11,410"}</span>
                    </div>
                    <div className="pb" style={{ height: "26px", background: "#262050", borderRadius: "9px" }}>
                      <i style={{ width: "63%", background: "#d4ff3a", borderRadius: "9px", opacity: "0.86" }} />
                    </div>
                    <span className="mono f12 mut">{"63% of the step before"}</span>
                  </div>
                  <div className="col g6">
                    <div className="rw jb f13">
                      <span className="sb">{"Sent a proof"}</span>
                      <span className="mono">{"9,820"}</span>
                    </div>
                    <div className="pb" style={{ height: "26px", background: "#262050", borderRadius: "9px" }}>
                      <i style={{ width: "54%", background: "#d4ff3a", borderRadius: "9px", opacity: "0.72" }} />
                    </div>
                    <span className="mono f12 mut">{"86% of the step before"}</span>
                  </div>
                  <div className="col g6">
                    <div className="rw jb f13">
                      <span className="sb">{"Finished"}</span>
                      <span className="mono">{"9,140"}</span>
                    </div>
                    <div className="pb" style={{ height: "26px", background: "#262050", borderRadius: "9px" }}>
                      <i style={{ width: "50%", background: "#d4ff3a", borderRadius: "9px", opacity: "0.58" }} />
                    </div>
                    <span className="mono f12 mut">{"93% of the step before"}</span>
                  </div>
                  <div className="col g6">
                    <div className="rw jb f13">
                      <span className="sb">{"Picked up a prize"}</span>
                      <span className="mono">{"3,260"}</span>
                    </div>
                    <div className="pb" style={{ height: "26px", background: "#262050", borderRadius: "9px" }}>
                      <i style={{ width: "18%", background: "#d4ff3a", borderRadius: "9px", opacity: "0.44" }} />
                    </div>
                    <span className="mono f12 mut">{"36% of the step before"}</span>
                  </div>
                </div>
              </section>
              <div className="col g20">
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Did quests spread the crowd?"}</h2>
                      <span className="mut f13">{"Peak hour, 22:00 to 23:00"}</span>
                    </div>
                  </div>
                  <div className="col g14">
                    <div className="col g6">
                      <div className="rw jb f13">
                        <span className="sb">{"At the Main Stage at the peak"}</span>
                      </div>
                      <div className="col g10">
                        <div className="rw g12 f13">
                          <span className="sb el" style={{ width: "80px", flexShrink: "0" }}>{"Last year"}</span>
                          <span className="f1">
                            <div className="pb" style={{ height: "10px", background: "#262050" }}>
                              <i style={{ width: "100.0%", background: "#a9a3c9" }} />
                            </div>
                          </span>
                          <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"61%"}</span>
                        </div>
                        <div className="rw g12 f13">
                          <span className="sb el" style={{ width: "80px", flexShrink: "0" }}>{"This year"}</span>
                          <span className="f1">
                            <div className="pb" style={{ height: "10px", background: "#262050" }}>
                              <i style={{ width: "75.40983606557377%", background: "#d4ff3a" }} />
                            </div>
                          </span>
                          <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"46%"}</span>
                        </div>
                      </div>
                    </div>
                    <div className="col g6">
                      <div className="rw jb f13">
                        <span className="sb">{"Fans who saw a set they had not planned"}</span>
                      </div>
                      <div className="col g10">
                        <div className="rw g12 f13">
                          <span className="sb el" style={{ width: "80px", flexShrink: "0" }}>{"Last year"}</span>
                          <span className="f1">
                            <div className="pb" style={{ height: "10px", background: "#262050" }}>
                              <i style={{ width: "38.59649122807018%", background: "#a9a3c9" }} />
                            </div>
                          </span>
                          <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"22%"}</span>
                        </div>
                        <div className="rw g12 f13">
                          <span className="sb el" style={{ width: "80px", flexShrink: "0" }}>{"This year"}</span>
                          <span className="f1">
                            <div className="pb" style={{ height: "10px", background: "#262050" }}>
                              <i style={{ width: "100.0%", background: "#d4ff3a" }} />
                            </div>
                          </span>
                          <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"57%"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Finish rate by form"}</h2>
                    </div>
                  </div>
                  <div className="col g10">
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "140px", flexShrink: "0" }}>{"Daily"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "100.0%", background: "#d4ff3a" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"81%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "140px", flexShrink: "0" }}>{"Weekly"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "71.60493827160494%", background: "#4cd3ff" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"58%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "140px", flexShrink: "0" }}>{"Chain"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "64.19753086419753%", background: "#8c6bff" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"52%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "140px", flexShrink: "0" }}>{"Collection"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "54.32098765432099%", background: "#ffc83a" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"44%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "140px", flexShrink: "0" }}>{"Season, tier 3 and up"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "25.925925925925927%", background: "#ff5b3a" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"21%"}</span>
                    </div>
                  </div>
                </section>
              </div>
              <div className="col g20">
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Proofs that fail the first time"}</h2>
                      <span className="mut f13">{"Where fans get stuck"}</span>
                    </div>
                  </div>
                  <div className="col g10">
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "110px", flexShrink: "0" }}>{"Timed quiz"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "100.0%", background: "#8c6bff" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"22%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "110px", flexShrink: "0" }}>{"Video check"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "41.36363636363637%", background: "#8c6bff" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"9.1%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "110px", flexShrink: "0" }}>{"Photo check"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "33.63636363636363%", background: "#8c6bff" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"7.4%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "110px", flexShrink: "0" }}>{"Audio match"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "26.363636363636363%", background: "#8c6bff" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"5.8%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "110px", flexShrink: "0" }}>{"Hidden code"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "20.000000000000004%", background: "#8c6bff" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"4.4%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "110px", flexShrink: "0" }}>{"Zone"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "14.545454545454545%", background: "#8c6bff" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"3.2%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "110px", flexShrink: "0" }}>{"Tap post"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "2.727272727272727%", background: "#8c6bff" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"0.6%"}</span>
                    </div>
                  </div>
                </section>
              </div>
            </div>
            <section className="card" style={{ padding: "18px" }}>
              <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                <div className="col g2">
                  <h2 className="b f16">{"Who comes back"}</h2>
                  <span className="mut f13">{"Share of each weekly group still playing"}</span>
                </div>
              </div>
              <div className="col g6">
                <div className="rw g4 f12 mut sb">
                  <span style={{ width: "104px" }}>{"Joined the week of"}</span>
                  <span className="f1 tc">{"Week 0"}</span>
                  <span className="f1 tc">{"Week 1"}</span>
                  <span className="f1 tc">{"Week 2"}</span>
                  <span className="f1 tc">{"Week 3"}</span>
                  <span className="f1 tc">{"Week 4"}</span>
                </div>
                <div className="rw g4">
                  <span className="col" style={{ width: "104px" }}>
                    <span className="sb f13">{"2 June"}</span>
                    <span className="mut f11">{"2,140 fans"}</span>
                  </span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.90)", color: "#100c24" }}>{"100%"}</span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.56)", color: "#100c24" }}>{"62%"}</span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.43)", color: "#100c24" }}>{"48%"}</span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.37)", color: "#f7f3ea" }}>{"41%"}</span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.34)", color: "#f7f3ea" }}>{"38%"}</span>
                </div>
                <div className="rw g4">
                  <span className="col" style={{ width: "104px" }}>
                    <span className="sb f13">{"9 June"}</span>
                    <span className="mut f11">{"1,980 fans"}</span>
                  </span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.90)", color: "#100c24" }}>{"100%"}</span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.52)", color: "#100c24" }}>{"58%"}</span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.41)", color: "#100c24" }}>{"46%"}</span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.36)", color: "#f7f3ea" }}>{"40%"}</span>
                  <span className="f1" style={{ padding: "9px 0", borderRadius: "8px", background: "#262050", opacity: ".4" }}>{" "}</span>
                </div>
                <div className="rw g4">
                  <span className="col" style={{ width: "104px" }}>
                    <span className="sb f13">{"16 June"}</span>
                    <span className="mut f11">{"2,310 fans"}</span>
                  </span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.90)", color: "#100c24" }}>{"100%"}</span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.58)", color: "#100c24" }}>{"64%"}</span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.46)", color: "#100c24" }}>{"51%"}</span>
                  <span className="f1" style={{ padding: "9px 0", borderRadius: "8px", background: "#262050", opacity: ".4" }}>{" "}</span>
                  <span className="f1" style={{ padding: "9px 0", borderRadius: "8px", background: "#262050", opacity: ".4" }}>{" "}</span>
                </div>
                <div className="rw g4">
                  <span className="col" style={{ width: "104px" }}>
                    <span className="sb f13">{"23 June"}</span>
                    <span className="mut f11">{"2,760 fans"}</span>
                  </span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.90)", color: "#100c24" }}>{"100%"}</span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.60)", color: "#100c24" }}>{"67%"}</span>
                  <span className="f1" style={{ padding: "9px 0", borderRadius: "8px", background: "#262050", opacity: ".4" }}>{" "}</span>
                  <span className="f1" style={{ padding: "9px 0", borderRadius: "8px", background: "#262050", opacity: ".4" }}>{" "}</span>
                  <span className="f1" style={{ padding: "9px 0", borderRadius: "8px", background: "#262050", opacity: ".4" }}>{" "}</span>
                </div>
                <div className="rw g4">
                  <span className="col" style={{ width: "104px" }}>
                    <span className="sb f13">{"30 June"}</span>
                    <span className="mut f11">{"3,120 fans"}</span>
                  </span>
                  <span className="f1 tc mono f12" style={{ padding: "9px 0", borderRadius: "8px", background: "rgba(212,255,58,0.90)", color: "#100c24" }}>{"100%"}</span>
                  <span className="f1" style={{ padding: "9px 0", borderRadius: "8px", background: "#262050", opacity: ".4" }}>{" "}</span>
                  <span className="f1" style={{ padding: "9px 0", borderRadius: "8px", background: "#262050", opacity: ".4" }}>{" "}</span>
                  <span className="f1" style={{ padding: "9px 0", borderRadius: "8px", background: "#262050", opacity: ".4" }}>{" "}</span>
                  <span className="f1" style={{ padding: "9px 0", borderRadius: "8px", background: "#262050", opacity: ".4" }}>{" "}</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
