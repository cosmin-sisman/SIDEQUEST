// Push and announcements (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqCPushD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#100c24", color: "#f7f3ea", "--h": "1079px" } as CSSProperties}>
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
          <A to="SqCPushD" className="cnav on">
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
              <h1 className="dsp f26">{"Push and announcements"}</h1>
              <span className="mut f13">{"Each fan gets at most two a day"}</span>
            </div>
            <button type="button" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5" />
              </svg>
              {"Templates"}
            </button>
          </header>
          <div className="ctabs">
            <span className="ctab on">{"New message"}</span>
            <span className="ctab">{"Scheduled 2"}</span>
            <span className="ctab">{"Sent 3"}</span>
          </div>
          <div className="ccont col g20">
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 300px", gap: "32px", alignItems: "start" }}>
              <div className="col g16">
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
                <div className="rw g10">
                  <button type="button" className="bt md">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 3L3 10l7 3 3 7zM10 13l5-5" />
                    </svg>
                    {"Send to 1,240 fans"}
                  </button>
                  <button type="button" className="bt md sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 3h10v18H7zM11 18h2" />
                    </svg>
                    {"Send a test to my phone"}
                  </button>
                </div>
              </div>
              <div className="col ac g12">
                <div className="phn" style={{ width: "260px", height: "541px", borderRadius: "36px" }}>
                  <div style={{ width: "390px", height: "844px", transform: "scale(0.62)", transformOrigin: "0 0", overflow: "hidden", borderRadius: "0px" }}>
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
            </div>
            <section className="card" style={{ padding: "18px" }}>
              <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                <div className="col g2">
                  <h2 className="b f16">{"Sent today"}</h2>
                </div>
              </div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th className="">{"Message"}</th>
                    <th className="">{"Sent"}</th>
                    <th className="num">{"To"}</th>
                    <th className="num">{"Delivered"}</th>
                    <th className="num">{"Opened"}</th>
                    <th className="num">{"Quests started"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="">
                      <span className="rw g10">
                        <span className="col">
                          <span className="b">{"Luna Vale starts at the Small Stage"}</span>
                          <span className="mut f12">{"Artists you saved"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">{"21:25"}</td>
                    <td className="num">{"860"}</td>
                    <td className="num">{"99.0%"}</td>
                    <td className="num">
                      <span className="mono lime">{"57%"}</span>
                    </td>
                    <td className="num">{"402"}</td>
                  </tr>
                  <tr>
                    <td className="">
                      <span className="rw g10">
                        <span className="col">
                          <span className="b">{"Brisa cans are going, 230 left"}</span>
                          <span className="mut f12">{"Limited drop"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">{"21:20"}</td>
                    <td className="num">{"2,180"}</td>
                    <td className="num">{"98.1%"}</td>
                    <td className="num">
                      <span className="mono lime">{"33%"}</span>
                    </td>
                    <td className="num">{"96"}</td>
                  </tr>
                  <tr>
                    <td className="">
                      <span className="rw g10">
                        <span className="col">
                          <span className="b">{"Gates are open, your first quest is at the entrance"}</span>
                          <span className="mut f12">{"Everyone with a ticket"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">{"14:05"}</td>
                    <td className="num">{"9,640"}</td>
                    <td className="num">{"98.8%"}</td>
                    <td className="num">
                      <span className="mono lime">{"62%"}</span>
                    </td>
                    <td className="num">{"5,020"}</td>
                  </tr>
                </tbody>
              </table>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
