// Team and roles (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqCTeamD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#100c24", color: "#f7f3ea", "--h": "1166px" } as CSSProperties}>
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
          <A to="SqCTeamD" className="cnav on">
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
              <h1 className="dsp f26">{"Team and roles"}</h1>
              <span className="mut f13">{"6 people, 1 invited"}</span>
            </div>
            <button type="button" className="bt md">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              {"Invite someone"}
            </button>
          </header>
          <div className="ctabs">
            <span className="ctab on">{"People 7"}</span>
            <span className="ctab">{"Roles 7"}</span>
            <span className="ctab">{"Sign-in log"}</span>
          </div>
          <div className="ccont col g20">
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 320px", gap: "20px", alignItems: "start" }}>
              <div className="card" style={{ padding: "6px 8px" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th className="">{"Person"}</th>
                      <th className="">{"Role"}</th>
                      <th className="">{"Can work on"}</th>
                      <th className="">{"Last active"}</th>
                      <th className="">{"Status"}</th>
                      <th className="" />
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#4cd3ff", fontSize: "14px" }}>{"R"}</span>
                          <span className="col">
                            <span className="b">{"Radu Pop"}</span>
                            <span className="mut f12">{"radu@northlight.example"}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          {"Owner"}
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">{"Everything"}</td>
                      <td className="">{"Now"}</td>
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
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#d4ff3a", fontSize: "14px" }}>{"I"}</span>
                          <span className="col">
                            <span className="b">{"Ilinca Dobre"}</span>
                            <span className="mut f12">{"ilinca@northlight.example"}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          {"Admin"}
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">{"Everything but billing"}</td>
                      <td className="">{"12 min ago"}</td>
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
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#8c6bff", fontSize: "14px" }}>{"M"}</span>
                          <span className="col">
                            <span className="b">{"Mara Stan"}</span>
                            <span className="mut f12">{"mara@northlight.example"}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          {"Quest editor"}
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">{"Aurora Summer"}</td>
                      <td className="">{"1 h ago"}</td>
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
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ffc83a", fontSize: "14px" }}>{"T"}</span>
                          <span className="col">
                            <span className="b">{"Tibi Rusu"}</span>
                            <span className="mut f12">{"tibi@northlight.example"}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          {"Moderator"}
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">{"Proofs and fair play"}</td>
                      <td className="">{"Now"}</td>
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
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ff5b3a", fontSize: "14px" }}>{"P"}</span>
                          <span className="col">
                            <span className="b">{"Paul Enache"}</span>
                            <span className="mut f12">{"paul@northlight.example"}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          {"Crew lead"}
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">{"Brisa stand"}</td>
                      <td className="">{"Now"}</td>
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
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ffc83a", fontSize: "14px" }}>{"D"}</span>
                          <span className="col">
                            <span className="b">{"Dana Marin"}</span>
                            <span className="mut f12">{"dana@brisa.example"}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          {"Brand partner"}
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">{"Brisa quests and report"}</td>
                      <td className="">{"20 min ago"}</td>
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
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#c9cbe0", fontSize: "14px" }}>{"S"}</span>
                          <span className="col">
                            <span className="b">{"Sorin Vasile"}</span>
                            <span className="mut f12">{"sorin@northlight.example"}</span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          {"Analyst"}
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">{"Read only"}</td>
                      <td className="">{"Invited yesterday"}</td>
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
              <div className="card col g12" style={{ padding: "18px" }}>
                <span className="b f16">{"Invite someone"}</span>
                <div className="fld">
                  <div className="inp md">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
                    </svg>
                    <input className="f1 sq-field" placeholder={"name@company.example"} type="email" autoComplete="off" />
                  </div>
                </div>
                <div className="rw g10">
                  <span className="cp lg sur f1" style={{ justifyContent: "space-between" }}>
                    {"Quest editor"}
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 9l7 7 7-7" />
                    </svg>
                  </span>
                  <button type="button" className="bt sm">{"Send invite"}</button>
                </div>
                <span className="mut f12">{"They get a link that works for 7 days. Everyone signs in with two steps."}</span>
              </div>
            </div>
            <section className="card" style={{ padding: "18px" }}>
              <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                <div className="col g2">
                  <h2 className="b f16">{"What each role can do"}</h2>
                  <span className="mut f13">{"\"own\" means only their own quests, sent for approval"}</span>
                </div>
              </div>
              <div className="rw g4 f12 mut sb" style={{ paddingBottom: "8px" }}>
                <span className="f1" />
                <span className="tc" style={{ width: "76px" }}>{"Owner"}</span>
                <span className="tc" style={{ width: "76px" }}>{"Admin"}</span>
                <span className="tc" style={{ width: "76px" }}>{"Editor"}</span>
                <span className="tc" style={{ width: "76px" }}>{"Moderator"}</span>
                <span className="tc" style={{ width: "76px" }}>{"Crew lead"}</span>
                <span className="tc" style={{ width: "76px" }}>{"Brand"}</span>
                <span className="tc" style={{ width: "76px" }}>{"Artist"}</span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">{"Build and edit quests"}</span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="f11 sb sun">{"own"}</span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">{"Publish to fans"}</span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">{"Approve partner quests"}</span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">{"Review proofs"}</span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">{"Hold an account"}</span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">{"Scan and hand out prizes"}</span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">{"Start a live moment"}</span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">{"See fans by name"}</span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">{"Billing"}</span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
