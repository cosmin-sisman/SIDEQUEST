// Flow 3, step 3: The organizer approves it. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF03s03() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#100c24", color: "#f7f3ea", "--h": "949px" } as CSSProperties}>
      <div className="csh" style={{ minHeight: "var(--sq-room)" }}>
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
          <A to="SqF03s04" className="cnav">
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
          <A to="SqCPartnersD" className="cnav on">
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
              <h1 className="dsp f26">{"Partners"}</h1>
              <span className="mut f13">{"5 partners, 1 quest waiting for you"}</span>
            </div>
            <button type="button" className="bt md">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              {"Invite a partner"}
            </button>
          </header>
          <div className="ctabs">
            <span className="ctab on">{"Partners 5"}</span>
            <span className="ctab">{"Waiting for approval 1"}</span>
            <span className="ctab">{"Reports"}</span>
          </div>
          <div className="ccont col g20">
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 380px", gap: "20px", alignItems: "start" }}>
              <div className="col g20">
                <div className="card" style={{ padding: "6px 8px" }}>
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th className="">{"Partner"}</th>
                        <th className="">{"Quests"}</th>
                        <th className="num">{"Fans reached"}</th>
                        <th className="">{"Prize budget used"}</th>
                        <th className="">{"Status"}</th>
                        <th className="" />
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#ff5b3a", color: "#100c24", fontSize: "18px" }}>{"b"}</span>
                            <span className="col">
                              <span className="b">{"Brisa"}</span>
                              <span className="mut f12">{"Drinks"}</span>
                            </span>
                          </span>
                        </td>
                        <td className="">{"1 live, 1 in review"}</td>
                        <td className="num">{"6,420"}</td>
                        <td className="">{"88 of 300 cans"}</td>
                        <td className="">
                          <span className="cp sm ok">{"Active"}</span>
                        </td>
                        <td className="">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="5" cy="12" r="1.500" />
                            <circle cx="12" cy="12" r="1.500" />
                            <circle cx="19" cy="12" r="1.500" />
                          </svg>
                        </td>
                      </tr>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#4cd3ff", color: "#100c24", fontSize: "18px" }}>{"n"}</span>
                            <span className="col">
                              <span className="b">{"Nord"}</span>
                              <span className="mut f12">{"Apparel"}</span>
                            </span>
                          </span>
                        </td>
                        <td className="">{"1 live"}</td>
                        <td className="num">{"2,180"}</td>
                        <td className="">{"36% of 1,000 codes"}</td>
                        <td className="">
                          <span className="cp sm ok">{"Active"}</span>
                        </td>
                        <td className="">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="5" cy="12" r="1.500" />
                            <circle cx="12" cy="12" r="1.500" />
                            <circle cx="19" cy="12" r="1.500" />
                          </svg>
                        </td>
                      </tr>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#8c6bff", color: "#100c24", fontSize: "18px" }}>{"l"}</span>
                            <span className="col">
                              <span className="b">{"Lumen"}</span>
                              <span className="mut f12">{"Light installation"}</span>
                            </span>
                          </span>
                        </td>
                        <td className="">{"1 live"}</td>
                        <td className="num">{"3,120"}</td>
                        <td className="">{"6 of 20 tours"}</td>
                        <td className="">
                          <span className="cp sm ok">{"Active"}</span>
                        </td>
                        <td className="">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="5" cy="12" r="1.500" />
                            <circle cx="12" cy="12" r="1.500" />
                            <circle cx="19" cy="12" r="1.500" />
                          </svg>
                        </td>
                      </tr>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#ffc83a", color: "#100c24", fontSize: "18px" }}>{"m"}</span>
                            <span className="col">
                              <span className="b">{"Măr Café"}</span>{/* english-check: allow — a proper name keeps its Romanian spelling */}
                              <span className="mut f12">{"Café, Cotroceni"}</span>
                            </span>
                          </span>
                        </td>
                        <td className="">{"1 live, 1 scheduled"}</td>
                        <td className="num">{"1,940"}</td>
                        <td className="">{"No cap"}</td>
                        <td className="">
                          <span className="cp sm ok">{"Active"}</span>
                        </td>
                        <td className="">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="5" cy="12" r="1.500" />
                            <circle cx="12" cy="12" r="1.500" />
                            <circle cx="19" cy="12" r="1.500" />
                          </svg>
                        </td>
                      </tr>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#c9cbe0", color: "#100c24", fontSize: "18px" }}>{"p"}</span>
                            <span className="col">
                              <span className="b">{"Polar Market"}</span>
                              <span className="mut f12">{"Winter market"}</span>
                            </span>
                          </span>
                        </td>
                        <td className="">{"1 draft"}</td>
                        <td className="num">{"0"}</td>
                        <td className="">{"Not started"}</td>
                        <td className="">
                          <span className="cp sm sky">{"Invited"}</span>
                        </td>
                        <td className="">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="5" cy="12" r="1.500" />
                            <circle cx="12" cy="12" r="1.500" />
                            <circle cx="19" cy="12" r="1.500" />
                          </svg>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"House rules for partners"}</h2>
                    </div>
                  </div>
                  <div className="rw jb f14" style={{ padding: "8px 0" }}>
                    {"Every partner quest needs approval"}
                    <span className="tg on" role="switch" aria-checked="true">
                      <i />
                    </span>
                  </div>
                  <div className="rw jb f14" style={{ padding: "8px 0" }}>
                    {"Partners see totals, never a fan"}
                    <span className="tg on" role="switch" aria-checked="true">
                      <i />
                    </span>
                  </div>
                  <div className="rw jb f14" style={{ padding: "8px 0" }}>
                    {"A prize must have a fallback"}
                    <span className="tg on" role="switch" aria-checked="true">
                      <i />
                    </span>
                  </div>
                  <div className="rw jb f14" style={{ padding: "8px 0" }}>
                    {"Partners can send pushes"}
                    <span className="tg" role="switch" aria-checked="false">
                      <i />
                    </span>
                  </div>
                </section>
              </div>
              <div className="card col g14" style={{ padding: "18px", borderColor: "#d4ff3a" }}>
                <div className="rw jb">
                  <span className="rw g10">
                    <span className="it dsp" style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#ff5b3a", color: "#100c24", fontSize: "16px" }}>{"b"}</span>
                    <span className="col">
                      <span className="b f14">{"Brisa sent a quest"}</span>
                      <span className="mut f12">{"Dana Marin, 21:58"}</span>
                    </span>
                  </span>
                  <span className="cp sm busy">{"In review"}</span>
                </div>
                <div className="ph" style={{ height: "140px", borderRadius: "16px" }}>
                  <img src="/full/5c18b59d7037565d226a890512a7f3ce.jpg" alt="Friends dancing in the crowd" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                    <span className="cp glass">
                      <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                      {"Daily"}
                    </span>
                  </span>
                  <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+40 XP"}</span>
                  <h3 className="dsp f22" style={{ position: "absolute", left: "14px", right: "14px", bottom: "12px" }}>{"Late show at the Lake Stage"}</h3>
                </div>
                <div className="col g6 f13">
                  <div className="kv">
                    <span className="mut">{"Proof"}</span>
                    <span className="sb">{"Live moment, 00:15, 90 seconds"}</span>
                  </div>
                  <div className="kv">
                    <span className="mut">{"Where"}</span>
                    <span className="sb">{"Lake Stage, within 60 m"}</span>
                  </div>
                  <div className="kv">
                    <span className="mut">{"Prize"}</span>
                    <span className="sb">{"A Brisa can for the first 50"}</span>
                  </div>
                  <div className="kv">
                    <span className="mut">{"When stock is out"}</span>
                    <span className="sb">{"25 points"}</span>
                  </div>
                </div>
                <div className="col g8">
                  <div className="rw g10 f14 as">
                    <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <span className="f1">{"Fits your house rules for partner quests"}</span>
                  </div>
                  <div className="rw g10 f14 as">
                    <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <span className="f1">{"Prize stock confirmed by Brisa, 50 cans"}</span>
                  </div>
                  <div className="rw g10 f14 as">
                    <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#ffb020", color: "#100c24" }}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
                      </svg>
                    </span>
                    <span className="f1">{"Starts 15 minutes before the closing fireworks"}</span>
                  </div>
                </div>
                <div className="fld">
                  <div className="inp md">
                    <input className="f1 sq-field" placeholder={"Add a note for Brisa"} type="text" autoComplete="off" />
                  </div>
                </div>
                <div className="rw g10">
                  <button type="button" className="bt sm grow">{"Approve and schedule"}</button>
                  <button type="button" className="bt sm sec">{"Ask for changes"}</button>
                </div>
                <A to="SqF03s02" className="f13 sb lime rw g4">
                  {"See it as Brisa built it"}
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </A>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
