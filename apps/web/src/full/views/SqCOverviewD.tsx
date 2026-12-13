// Event overview (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqCOverviewD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#100c24", color: "#f7f3ea", "--h": "1129px" } as CSSProperties}>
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
          <A to="SqCOverviewD" className="cnav on">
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
              <h1 className="dsp f26">{"Overview"}</h1>
              <span className="mut f13">{"Aurora Summer, live since Friday 16:00"}</span>
            </div>
            <span className="cp sur">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
              </svg>
              {"Saturday, day 2 of 3"}
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 9l7 7 7-7" />
              </svg>
            </span>
            <A to="SqQB1D" className="bt md">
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
                  <span className="mut f13 sb">{"Playing right now"}</span>
                  <span className="f12 sb ok rw g2">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                    {"18% on Friday"}
                  </span>
                </span>
                <span className="dsp f30">{"4,812"}</span>
                <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
                  <path d="M0.0 26.0 L20.0 21.3 L40.0 17.4 L60.0 18.1 L80.0 11.9 L100.0 7.1 L120.0 4.0 L120 30 L0 30 Z" fill="#d4ff3a" opacity="0.14" />
                  <path d="M0.0 26.0 L20.0 21.3 L40.0 17.4 L60.0 18.1 L80.0 11.9 L100.0 7.1 L120.0 4.0" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Quests finished today"}</span>
                  <span className="f12 sb ok rw g2">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                    {"31%"}
                  </span>
                </span>
                <span className="dsp f30">{"12,406"}</span>
                <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
                  <path d="M0.0 26.0 L20.0 23.7 L40.0 21.4 L60.0 17.8 L80.0 13.6 L100.0 9.5 L120.0 4.0 L120 30 L0 30 Z" fill="#8c6bff" opacity="0.14" />
                  <path d="M0.0 26.0 L20.0 23.7 L40.0 21.4 L60.0 17.8 L80.0 13.6 L100.0 9.5 L120.0 4.0" fill="none" stroke="#8c6bff" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Proofs passed first time"}</span>
                  <span className="f12 sb ok rw g2">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                    {"0.8 pt"}
                  </span>
                </span>
                <span className="dsp f30">{"96.2%"}</span>
                <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
                  <path d="M0.0 26.0 L20.0 15.0 L40.0 15.0 L60.0 4.0 L80.0 15.0 L100.0 4.0 L120.0 4.0 L120 30 L0 30 Z" fill="#4cd3ff" opacity="0.14" />
                  <path d="M0.0 26.0 L20.0 15.0 L40.0 15.0 L60.0 4.0 L80.0 15.0 L100.0 4.0 L120.0 4.0" fill="none" stroke="#4cd3ff" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Prizes handed out"}</span>
                </span>
                <span className="dsp f30">
                  {"1,284"}
                  <span className="f14 mut sb" style={{ marginLeft: "4px" }}>{"of 2,000"}</span>
                </span>
                <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
                  <path d="M0.0 26.0 L20.0 23.7 L40.0 20.7 L60.0 16.9 L80.0 12.3 L100.0 7.8 L120.0 4.0 L120 30 L0 30 Z" fill="#ffc83a" opacity="0.14" />
                  <path d="M0.0 26.0 L20.0 23.7 L40.0 20.7 L60.0 16.9 L80.0 12.3 L100.0 7.8 L120.0 4.0" fill="none" stroke="#ffc83a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 380px", gap: "20px", alignItems: "start" }}>
              <div className="col g20">
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Quests finished, by hour"}</h2>
                    </div>
                    <div className="rw g14 wr">
                      <span className="rw g6 f12 sb mut">
                        <i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                        {"Today"}
                      </span>
                      <span className="rw g6 f12 sb mut">
                        <i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                        {"Friday"}
                      </span>
                    </div>
                  </div>
                  <svg role="img" aria-label="Line chart" viewBox="0 0 760 250" style={{ width: "100%", height: "auto" }}>
                    <line x1="38" y1="10.0" x2="760" y2="10.0" stroke="#3a3368" strokeWidth="1" strokeDasharray="3 5" />
                    <text x="30" y="14.0" textAnchor="end" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"2.6k"}</text>
                    <line x1="38" y1="63.5" x2="760" y2="63.5" stroke="#3a3368" strokeWidth="1" strokeDasharray="3 5" />
                    <text x="30" y="67.5" textAnchor="end" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"2.0k"}</text>
                    <line x1="38" y1="117.0" x2="760" y2="117.0" stroke="#3a3368" strokeWidth="1" strokeDasharray="3 5" />
                    <text x="30" y="121.0" textAnchor="end" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"1.3k"}</text>
                    <line x1="38" y1="170.5" x2="760" y2="170.5" stroke="#3a3368" strokeWidth="1" strokeDasharray="3 5" />
                    <text x="30" y="174.5" textAnchor="end" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"0.7k"}</text>
                    <line x1="38" y1="224.0" x2="760" y2="224.0" stroke="#3a3368" strokeWidth="1" strokeDasharray="0" />
                    <text x="30" y="228.0" textAnchor="end" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"0.0k"}</text>
                    <path d="M38.0 214.2 L158.3 192.8 L278.7 171.5 L399.0 127.2 L519.3 91.2 L639.7 40.3 L760.0 10.0 L760 224 L38 224 Z" fill="#d4ff3a" opacity="0.13" />
                    <path d="M38.0 214.2 L158.3 192.8 L278.7 171.5 L399.0 127.2 L519.3 91.2 L639.7 40.3 L760.0 10.0" fill="none" stroke="#d4ff3a" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                    <circle cx="760.0" cy="10.0" r="4.500" fill="#d4ff3a" stroke="#1b1638" strokeWidth="2" />
                    <path d="M38.0 216.6 L158.3 199.4 L278.7 181.4 L399.0 151.8 L519.3 116.6 L639.7 84.6 L760.0 63.3" fill="none" stroke="#8c6bff" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                    <circle cx="760.0" cy="63.3" r="4.500" fill="#8c6bff" stroke="#1b1638" strokeWidth="2" />
                    <text x="38.0" y="244" textAnchor="start" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"12"}</text>
                    <text x="158.3" y="244" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"14"}</text>
                    <text x="278.7" y="244" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"16"}</text>
                    <text x="399.0" y="244" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"18"}</text>
                    <text x="519.3" y="244" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"20"}</text>
                    <text x="639.7" y="244" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"22"}</text>
                    <text x="760.0" y="244" textAnchor="end" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"24"}</text>
                  </svg>
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Top quests today"}</h2>
                    </div>
                    <A to="SqCQuestsD" className="sb f14 lime rw g4">
                      {"All quests"}
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </A>
                  </div>
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th className="">{"Quest"}</th>
                        <th className="">{"Form"}</th>
                        <th className="num">{"Started"}</th>
                        <th className="num">{"Finished"}</th>
                        <th className="num">{"Rate"}</th>
                        <th className="num">{"Median time"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <img className="th" src="/full/12661d3ba2c5607d8aea93b57a2a384c.jpg" alt="" style={{ width: "34px", height: "34px", borderRadius: "9px", objectPosition: "center" }} />
                            <span className="col">
                              <span className="b">{"Road to Aurora"}</span>
                              <span className="mut f12">{"Organizer"}</span>
                            </span>
                          </span>
                        </td>
                        <td className="">{"Chain"}</td>
                        <td className="num">{"5,020"}</td>
                        <td className="num">{"3,310"}</td>
                        <td className="num">
                          <span className="mono lime">{"66%"}</span>
                        </td>
                        <td className="num">{"2 days"}</td>
                      </tr>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <img className="th" src="/full/6bb9691d570bf979febfff993d731286.jpg" alt="" style={{ width: "34px", height: "34px", borderRadius: "9px", objectPosition: "center" }} />
                            <span className="col">
                              <span className="b">{"Aurora stages"}</span>
                              <span className="mut f12">{"Organizer"}</span>
                            </span>
                          </span>
                        </td>
                        <td className="">{"Collection"}</td>
                        <td className="num">{"4,410"}</td>
                        <td className="num">{"1,960"}</td>
                        <td className="num">
                          <span className="mono lime">{"44%"}</span>
                        </td>
                        <td className="num">{"5 h 10 min"}</td>
                      </tr>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <img className="th" src="/full/9366d4934098a04cfc546417eabe9dd5.jpg" alt="" style={{ width: "34px", height: "34px", borderRadius: "9px", objectPosition: "center" }} />
                            <span className="col">
                              <span className="b">{"Three questions on the tram"}</span>
                              <span className="mut f12">{"Organizer"}</span>
                            </span>
                          </span>
                        </td>
                        <td className="">{"Daily"}</td>
                        <td className="num">{"2,410"}</td>
                        <td className="num">{"2,120"}</td>
                        <td className="num">
                          <span className="mono lime">{"88%"}</span>
                        </td>
                        <td className="num">{"1 min"}</td>
                      </tr>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <img className="th" src="/full/235719d3ae24b5b504b9c522c182c54a.jpg" alt="" style={{ width: "34px", height: "34px", borderRadius: "9px", objectPosition: "center" }} />
                            <span className="col">
                              <span className="b">{"The light behind the stage"}</span>
                              <span className="mut f12">{"Lumen"}</span>
                            </span>
                          </span>
                        </td>
                        <td className="">{"Chain"}</td>
                        <td className="num">{"3,120"}</td>
                        <td className="num">{"1,204"}</td>
                        <td className="num">
                          <span className="mono lime">{"39%"}</span>
                        </td>
                        <td className="num">{"3 h 20 min"}</td>
                      </tr>
                    </tbody>
                  </table>
                </section>
              </div>
              <div className="col g20">
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Needs you"}</h2>
                    </div>
                    <span className="cp sm bad">{"4"}</span>
                  </div>
                  <A to="SqCInventoryD" className="rw g12" style={{ padding: "11px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it" style={{ width: "36px", height: "36px", borderRadius: "11px", background: "#ff5a5a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b f14">{"Brisa cans run out around 00:40"}</span>
                      <span className="mut f12">{"212 of 300 left at this pace"}</span>
                    </span>
                    <span className="cp sm">{"Stock"}</span>
                  </A>
                  <A to="SqCModerationD" className="rw g12" style={{ padding: "11px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it" style={{ width: "36px", height: "36px", borderRadius: "11px", background: "#ffb020", color: "#100c24" }}>
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b f14">{"12 photos wait for a person"}</span>
                      <span className="mut f12">{"Oldest has waited 4 minutes"}</span>
                    </span>
                    <span className="cp sm">{"Review"}</span>
                  </A>
                  <A to="SqCFraudD" className="rw g12" style={{ padding: "11px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it" style={{ width: "36px", height: "36px", borderRadius: "11px", background: "#ff5b3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b f14">{"3 accounts look like they teleport"}</span>
                      <span className="mut f12">{"Check-ins 40 km apart in 2 minutes"}</span>
                    </span>
                    <span className="cp sm">{"Check"}</span>
                  </A>
                  <A to="SqCPartnersD" className="rw g12" style={{ padding: "11px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it" style={{ width: "36px", height: "36px", borderRadius: "11px", background: "#4cd3ff", color: "#100c24" }}>
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b f14">{"Brisa sent a new quest"}</span>
                      <span className="mut f12">{"Late show at the Lake Stage"}</span>
                    </span>
                    <span className="cp sm">{"Approve"}</span>
                  </A>
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"What people discovered"}</h2>
                      <span className="mut f13">{"The reason to play"}</span>
                    </div>
                  </div>
                  <div className="rw jb" style={{ padding: "10px 0" }}>
                    <span className="col">
                      <span className="b f14">{"New artists per fan"}</span>
                      <span className="mut f12">{"Sets they had not planned to see"}</span>
                    </span>
                    <span className="mono f22 lime">{"2.4"}</span>
                  </div>
                  <div className="rw jb" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="col">
                      <span className="b f14">{"Zones visited per fan"}</span>
                      <span className="mut f12">{"2.3 last year, without quests"}</span>
                    </span>
                    <span className="mono f22 lime">{"4.1"}</span>
                  </div>
                  <div className="rw jb" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="col">
                      <span className="b f14">{"Fans who met someone new"}</span>
                      <span className="mut f12">{"Meet and team quests"}</span>
                    </span>
                    <span className="mono f22 lime">{"38%"}</span>
                  </div>
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Where people are"}</h2>
                    </div>
                    <A to="SqCLiveD" className="sb f14 lime rw g4">
                      {"Live ops"}
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </A>
                  </div>
                  <div className="col g10">
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "104px", flexShrink: "0" }}>{"Main Stage"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "100.0%", background: "#ff5a5a" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"92%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "104px", flexShrink: "0" }}>{"Food court"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "76.08695652173913%", background: "#ffb020" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"70%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "104px", flexShrink: "0" }}>{"Small Stage"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "66.30434782608695%", background: "#ffb020" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"61%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "104px", flexShrink: "0" }}>{"Forest Stage"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "41.30434782608695%", background: "#3ddc84" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"38%"}</span>
                    </div>
                    <div className="rw g12 f13">
                      <span className="sb el" style={{ width: "104px", flexShrink: "0" }}>{"Lake Stage"}</span>
                      <span className="f1">
                        <div className="pb" style={{ height: "10px", background: "#262050" }}>
                          <i style={{ width: "36.95652173913044%", background: "#3ddc84" }} />
                        </div>
                      </span>
                      <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>{"34%"}</span>
                    </div>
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
