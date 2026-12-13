// Flow 4, step 11: The quest is in the list. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF04s11() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#100c24", color: "#f7f3ea", "--h": "1006px" } as CSSProperties}>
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
          <A to="SqF04s12" className="cnav">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12h4l3-7 4 14 3-7h6" />
            </svg>
            {"Live ops"}
            <span className="live" style={{ marginLeft: "auto" }} />
          </A>
          <span className="cnavl">{"Build"}</span>
          <A to="SqCQuestsD" className="cnav on">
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
              <h1 className="dsp f26">{"Quests"}</h1>
              <span className="mut f13">{"24 quests, 12 live"}</span>
            </div>
            <A to="SqQBLibD" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5" />
              </svg>
              {"Proof library"}
            </A>
            <A to="SqQB1D" className="bt md">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              {"New quest"}
            </A>
          </header>
          <div className="ctabs">
            <span className="ctab on">{"All 24"}</span>
            <span className="ctab">{"Live 12"}</span>
            <span className="ctab">{"Scheduled 4"}</span>
            <span className="ctab">{"In review 2"}</span>
            <span className="ctab">{"Drafts 3"}</span>
            <span className="ctab">{"Ended 3"}</span>
          </div>
          <div className="ccont col g20">
            <div className="rw g10 wr">
              <div className="fld">
                <div className="inp md pill">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="6.5" />
                    <path d="M16 16l4.5 4.5" />
                  </svg>
                  <input className="f1 sq-field" placeholder={"Search quests"} type="text" autoComplete="off" />
                </div>
              </div>
              <span className="cp lg sur">
                {"Form: all"}
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 9l7 7 7-7" />
                </svg>
              </span>
              <span className="cp lg sur">
                {"Built by: anyone"}
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 9l7 7 7-7" />
                </svg>
              </span>
              <span className="cp lg sur">
                {"Proof: any"}
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 9l7 7 7-7" />
                </svg>
              </span>
            </div>
            <div className="card" style={{ padding: "6px 8px" }}>
              <table className="tbl">
                <thead>
                  <tr>
                    <th className="">{"Quest"}</th>
                    <th className="">{"Form"}</th>
                    <th className="">{"Built by"}</th>
                    <th className="">{"Status"}</th>
                    <th className="num">{"Started"}</th>
                    <th className="num">{"Finish rate"}</th>
                    <th className="" />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="">
                      <span className="rw g10">
                        <img className="th" src="/full/235719d3ae24b5b504b9c522c182c54a.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">{"The light behind the stage"}</span>
                          <span className="mut f12">{"Photo clue, tap, live moment, video, post"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                        {"Chain"}
                      </span>
                    </td>
                    <td className="">{"Lumen"}</td>
                    <td className="">
                      <span className="cp sm ok">{"Live"}</span>
                    </td>
                    <td className="num">{"3,120"}</td>
                    <td className="num">
                      <span className="mono lime">{"39%"}</span>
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
                        <img className="th" src="/full/956a62b6bd3f14b4d1e88fe73083564d.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">{"Brisa's secret recipe"}</span>
                          <span className="mut f12">{"Scan, codes, quiz, drop"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                        {"Chain"}
                      </span>
                    </td>
                    <td className="">{"Brisa"}</td>
                    <td className="">
                      <span className="cp sm ok">{"Live"}</span>
                    </td>
                    <td className="num">{"412"}</td>
                    <td className="num">
                      <span className="mono lime">{"23%"}</span>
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
                        <img className="th" src="/full/6bb9691d570bf979febfff993d731286.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">{"Aurora stages"}</span>
                          <span className="mut f12">{"Tap in, 10 minutes"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#ffc83a", display: "block" }} />
                        {"Collection"}
                      </span>
                    </td>
                    <td className="">{"Organizer"}</td>
                    <td className="">
                      <span className="cp sm ok">{"Live"}</span>
                    </td>
                    <td className="num">{"4,410"}</td>
                    <td className="num">
                      <span className="mono lime">{"44%"}</span>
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
                        <img className="th" src="/full/12661d3ba2c5607d8aea93b57a2a384c.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">{"Road to Aurora"}</span>
                          <span className="mut f12">{"Ticket, zone, friend, tap"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                        {"Chain"}
                      </span>
                    </td>
                    <td className="">{"Organizer"}</td>
                    <td className="">
                      <span className="cp sm ok">{"Live"}</span>
                    </td>
                    <td className="num">{"5,020"}</td>
                    <td className="num">
                      <span className="mono lime">{"66%"}</span>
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
                        <img className="th" src="/full/d46991bacc99889529115c308c554aa2.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">{"Something new on your way"}</span>
                          <span className="mut f12">{"Picked for the fan, zone, photo"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                        {"Daily"}
                      </span>
                    </td>
                    <td className="">{"Organizer"}</td>
                    <td className="">
                      <span className="cp sm ok">{"Live"}</span>
                    </td>
                    <td className="num">{"1,880"}</td>
                    <td className="num">
                      <span className="mono lime">{"71%"}</span>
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
                        <img className="th" src="/full/9366d4934098a04cfc546417eabe9dd5.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">{"Three questions on the tram"}</span>
                          <span className="mut f12">{"Timed quiz"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                        {"Daily"}
                      </span>
                    </td>
                    <td className="">{"Organizer"}</td>
                    <td className="">
                      <span className="cp sm ok">{"Live"}</span>
                    </td>
                    <td className="num">{"2,410"}</td>
                    <td className="num">
                      <span className="mono lime">{"88%"}</span>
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
                        <img className="th" src="/full/0a249733c62124dc2cb38eea6ecbf6ef.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">{"10 km with Nord"}</span>
                          <span className="mut f12">{"Movement"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#4cd3ff", display: "block" }} />
                        {"Weekly"}
                      </span>
                    </td>
                    <td className="">{"Nord"}</td>
                    <td className="">
                      <span className="cp sm ok">{"Live"}</span>
                    </td>
                    <td className="num">{"1,120"}</td>
                    <td className="num">
                      <span className="mono lime">{"52%"}</span>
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
                        <img className="th" src="/full/3f207a4573c13206b694f21cd8385e95.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">{"Aurora playlist of the week"}</span>
                          <span className="mut f12">{"Listening, or audio match"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#4cd3ff", display: "block" }} />
                        {"Weekly"}
                      </span>
                    </td>
                    <td className="">{"Organizer"}</td>
                    <td className="">
                      <span className="cp sm ok">{"Live"}</span>
                    </td>
                    <td className="num">{"1,740"}</td>
                    <td className="num">
                      <span className="mono lime">{"63%"}</span>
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
                        <img className="th" src="/full/b64e5fd53015bf683f4a55f0914b254b.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">{"Bring a friend for coffee"}</span>
                          <span className="mut f12">{"Friend challenge, meet"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#4cd3ff", display: "block" }} />
                        {"Weekly"}
                      </span>
                    </td>
                    <td className="">{"Măr Café"}</td>{/* english-check: allow — a proper name keeps its Romanian spelling */}
                    <td className="">
                      <span className="cp sm sky">{"Scheduled"}</span>
                    </td>
                    <td className="num">{"0"}</td>
                    <td className="num">
                      <span className="mono mut">{"n/a"}</span>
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
                        <img className="th" src="/full/5c18b59d7037565d226a890512a7f3ce.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">{"Late show at the Lake Stage"}</span>
                          <span className="mut f12">{"Live moment"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                        {"Daily"}
                      </span>
                    </td>
                    <td className="">{"Brisa"}</td>
                    <td className="">
                      <span className="cp sm busy">{"In review"}</span>
                    </td>
                    <td className="num">{"0"}</td>
                    <td className="num">
                      <span className="mono mut">{"n/a"}</span>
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
                        <img className="th" src="/full/3b1a27174a2569dfe126f11d11e296b3.jpg" alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">{"Polar Market passport"}</span>
                          <span className="mut f12">{"Crew scan"}</span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#ffc83a", display: "block" }} />
                        {"Collection"}
                      </span>
                    </td>
                    <td className="">{"Polar Market"}</td>
                    <td className="">
                      <span className="cp sm ">{"Draft"}</span>
                    </td>
                    <td className="num">{"0"}</td>
                    <td className="num">
                      <span className="mono mut">{"n/a"}</span>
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
          </div>
        </div>
      </div>
    </div>
  )
}
