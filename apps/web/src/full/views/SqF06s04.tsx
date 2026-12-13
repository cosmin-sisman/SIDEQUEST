// Flow 6, step 4: The organizer checks the fan. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF06s04() {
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
          <A to="SqCFansD" className="cnav on">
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
              <h1 className="dsp f26">{"Fans"}</h1>
              <span className="mut f13">{"16,480 fans this season, 4,812 here now"}</span>
            </div>
            <div className="fld">
              <div className="inp md pill">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="M16 16l4.5 4.5" />
                </svg>
                <input className="f1 sq-field" placeholder={"Search by first name"} type="text" autoComplete="off" />
              </div>
            </div>
            <button type="button" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              {"Save as a segment"}
            </button>
          </header>
          <div className="ccont col g20">
            <div className="rw g8 wr">
              <span className="cp lg sur">
                {"Everyone"}
                <span className="mono f12" style={{ opacity: ".6" }}>{"16,480"}</span>
              </span>
              <span className="cp lg on">
                {"At Aurora now"}
                <span className="mono f12" style={{ opacity: ".6" }}>{"4,812"}</span>
              </span>
              <span className="cp lg sur">
                {"Came with friends"}
                <span className="mono f12" style={{ opacity: ".6" }}>{"61%"}</span>
              </span>
              <span className="cp lg sur">
                {"New this season"}
                <span className="mono f12" style={{ opacity: ".6" }}>{"5,930"}</span>
              </span>
              <span className="cp lg sur">
                {"Gold and up"}
                <span className="mono f12" style={{ opacity: ".6" }}>{"1,417"}</span>
              </span>
              <span className="cp lg sur">
                {"Quiet for 14 days"}
                <span className="mono f12" style={{ opacity: ".6" }}>{"2,210"}</span>
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 360px", gap: "20px", alignItems: "start" }}>
              <div className="card" style={{ padding: "6px 8px" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th className="">{"Fan"}</th>
                      <th className="">{"Level"}</th>
                      <th className="">{"Season"}</th>
                      <th className="num">{"Quests"}</th>
                      <th className="">{"Last seen"}</th>
                      <th className="">{"Came with"}</th>
                      <th className="">{"Flags"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#4cd3ff", fontSize: "13px" }}>{"I"}</span>
                          <span className="col">
                            <span className="b">{"Ioana P."}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">{"Gold"}</td>
                      <td className="">{"Tier 3"}</td>
                      <td className="num">{"48"}</td>
                      <td className="">{"Now, Small Stage"}</td>
                      <td className="">{"3 friends"}</td>
                      <td className="">
                        <span className="mut">{"none"}</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#d4ff3a", fontSize: "13px" }}>{"A"}</span>
                          <span className="col">
                            <span className="b">{"Ana I."}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">{"Silver"}</td>
                      <td className="">{"Tier 2"}</td>
                      <td className="num">{"63"}</td>
                      <td className="">{"Now, Food court"}</td>
                      <td className="">{"3 friends"}</td>
                      <td className="">
                        <span className="mut">{"none"}</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#ffc83a", fontSize: "13px" }}>{"V"}</span>
                          <span className="col">
                            <span className="b">{"Vlad M."}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">{"Silver"}</td>
                      <td className="">{"Tier 2"}</td>
                      <td className="num">{"41"}</td>
                      <td className="">{"5 min ago"}</td>
                      <td className="">{"3 friends"}</td>
                      <td className="">
                        <span className="mut">{"none"}</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#ff5b3a", fontSize: "13px" }}>{"M"}</span>
                          <span className="col">
                            <span className="b">{"Matei D."}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">{"Gold"}</td>
                      <td className="">{"Tier 3"}</td>
                      <td className="num">{"57"}</td>
                      <td className="">{"On the way"}</td>
                      <td className="">{"3 friends"}</td>
                      <td className="">
                        <span className="mut">{"none"}</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#d4ff3a", fontSize: "13px" }}>{"R"}</span>
                          <span className="col">
                            <span className="b">{"Ruxi T."}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">{"Silver"}</td>
                      <td className="">{"Tier 2"}</td>
                      <td className="num">{"30"}</td>
                      <td className="">{"Now, Lumen"}</td>
                      <td className="">{"Alone"}</td>
                      <td className="">
                        <span className="mut">{"none"}</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#8c6bff", fontSize: "13px" }}>{"D"}</span>
                          <span className="col">
                            <span className="b">{"Dan S."}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">{"Bronze"}</td>
                      <td className="">{"Tier 1"}</td>
                      <td className="num">{"9"}</td>
                      <td className="">{"Yesterday"}</td>
                      <td className="">{"1 friend"}</td>
                      <td className="">
                        <span className="mut">{"none"}</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#ff5b3a", fontSize: "13px" }}>{"A"}</span>
                          <span className="col">
                            <span className="b">{"Andrei C."}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">{"Bronze"}</td>
                      <td className="">{"Tier 1"}</td>
                      <td className="num">{"12"}</td>
                      <td className="">{"21:14"}</td>
                      <td className="">{"Alone"}</td>
                      <td className="">
                        <span className="cp sm ">{"On hold"}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="card col g14" style={{ padding: "18px" }}>
                <div className="rw g12">
                  <span className="av" aria-hidden="true" style={{ width: "48px", height: "48px", background: "#d4ff3a", fontSize: "20px" }}>{"A"}</span>
                  <span className="col f1">
                    <span className="dsp f22">{"Ana I."}</span>
                    <span className="mut f13">{"Playing since March, Bucharest"}</span>
                  </span>
                  <span className="cp sm">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="15" r="5" />
                      <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                    </svg>
                    {"Silver"}
                  </span>
                </div>
                <div className="gr c3" style={{ gap: "8px" }}>
                  <div className="card rai col ac" style={{ padding: "10px 4px", borderRadius: "14px" }}>
                    <span className="mono f17">{"63"}</span>
                    <span className="mut f11">{"quests"}</span>
                  </div>
                  <div className="card rai col ac" style={{ padding: "10px 4px", borderRadius: "14px" }}>
                    <span className="mono f17">{"2,180"}</span>
                    <span className="mut f11">{"XP"}</span>
                  </div>
                  <div className="card rai col ac" style={{ padding: "10px 4px", borderRadius: "14px" }}>
                    <span className="mono f17">{"3"}</span>
                    <span className="mut f11">{"prizes held"}</span>
                  </div>
                </div>
                <div className="col">
                  <span className="lab" style={{ marginBottom: "6px" }}>{"Tonight"}</span>
                  <div className="rw g10 as" style={{ padding: "9px 0" }}>
                    <span className="it" style={{ width: "28px", height: "28px", borderRadius: "9px", background: "#262050", color: "#d4ff3a" }}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                        <circle cx="12" cy="13" r="3.5" />
                      </svg>
                    </span>
                    <span className="f1 f13">{"Photo approved, City murals"}</span>
                    <span className="mono f12 mut nw">{"21:40"}</span>
                  </div>
                  <div className="rw g10 as" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it" style={{ width: "28px", height: "28px", borderRadius: "9px", background: "#262050", color: "#ffc83a" }}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                      </svg>
                    </span>
                    <span className="f1 f13">{"Claimed a Brisa can"}</span>
                    <span className="mono f12 mut nw">{"21:12"}</span>
                  </div>
                  <div className="rw g10 as" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it" style={{ width: "28px", height: "28px", borderRadius: "9px", background: "#262050", color: "#4cd3ff" }}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 8.500a6 6 0 0 1 0 7M10 6a10 10 0 0 1 0 12M14 4a14 14 0 0 1 0 16" />
                      </svg>
                    </span>
                    <span className="f1 f13">{"Tapped in at the Small Stage"}</span>
                    <span className="mono f12 mut nw">{"20:58"}</span>
                  </div>
                </div>
                <div className="col g6">
                  <span className="lab">{"What she agreed to"}</span>
                  <div className="rw jb f13">
                    <span>{"Location while a quest is open"}</span>
                    <span className="sb ok">{"Yes"}</span>
                  </div>
                  <div className="rw jb f13">
                    <span>{"Quests picked for her"}</span>
                    <span className="sb ok">{"Yes"}</span>
                  </div>
                  <div className="rw jb f13">
                    <span>{"Partners seeing her activity"}</span>
                    <span className="sb mut">{"No"}</span>
                  </div>
                </div>
                <div className="rw g8 wr">
                  <button type="button" className="bt sm sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 5h16v11H9l-5 4z" />
                    </svg>
                    {"Send a message"}
                  </button>
                  <button type="button" className="bt sm sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    {"Add points"}
                  </button>
                  <button type="button" className="bt sm dline">{"Put on hold"}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
