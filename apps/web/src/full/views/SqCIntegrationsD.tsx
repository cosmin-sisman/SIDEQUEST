// Integrations and developers (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqCIntegrationsD() {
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
          <A to="SqCIntegrationsD" className="cnav on">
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
              <h1 className="dsp f26">{"Integrations"}</h1>
              <span className="mut f13">{"8 services: 3 connected, 2 in sandbox, 3 in demo mode"}</span>
            </div>
            <button type="button" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 5H5v14h14v-5M14 4h6v6M20 4l-9 9" />
              </svg>
              {"Read the API guide"}
            </button>
          </header>
          <div className="ccont col g20">
            <div className="gr c4" style={{ gap: "14px" }}>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#ffc83a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8a2 2 0 0 0 0 4v5h18v-5a2 2 0 0 1 0-4V5H3zM14 5v12" />
                    </svg>
                  </span>
                  <span className="cp sm busy">{"Demo mode"}</span>
                </div>
                <span className="b f15">{"Ticketing"}</span>
                <span className="mut f13" style={{ minHeight: "36px" }}>{"Checks that a ticket is real and which days it covers."}</span>
                <div className="rw jb">
                  <span className="mut f12">{"Used by: Ticket scan"}</span>
                  <span className="f13 sb lime">{"Set up"}</span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#4cd3ff", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z" />
                    </svg>
                  </span>
                  <span className="cp sm ok">{"Connected"}</span>
                </div>
                <span className="b f15">{"Music streaming"}</span>
                <span className="mut f13" style={{ minHeight: "36px" }}>{"Counts listening minutes, with the fan's consent."}</span>
                <div className="rw jb">
                  <span className="mut f12">{"Used by: Listening"}</span>
                  <span className="f13 sb lime">{"Manage"}</span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="13" cy="4" r="2" />
                      <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                    </svg>
                  </span>
                  <span className="cp sm sky">{"Sandbox"}</span>
                </div>
                <span className="b f15">{"Activity tracker"}</span>
                <span className="mut f13" style={{ minHeight: "36px" }}>{"Reads distance for movement quests."}</span>
                <div className="rw jb">
                  <span className="mut f12">{"Used by: Movement"}</span>
                  <span className="f13 sb lime">{"Set up"}</span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#ff5b3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18v12H3zM3 10h18M7 15h4" />
                    </svg>
                  </span>
                  <span className="cp sm busy">{"Demo mode"}</span>
                </div>
                <span className="b f15">{"Partner payments"}</span>
                <span className="mut f13" style={{ minHeight: "36px" }}>{"Confirms a purchase at a partner without a receipt code."}</span>
                <div className="rw jb">
                  <span className="mut f12">{"Used by: Partner payment"}</span>
                  <span className="f13 sb lime">{"Set up"}</span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#8c6bff", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 10v4l3 .500v-5zM7 9.500L19 5v14L7 14.500M9 15v4h3v-3" />
                    </svg>
                  </span>
                  <span className="cp sm sky">{"Sandbox"}</span>
                </div>
                <span className="b f15">{"Social posts"}</span>
                <span className="mut f13" style={{ minHeight: "36px" }}>{"Checks that a tagged post is public and still up."}</span>
                <div className="rw jb">
                  <span className="mut f12">{"Used by: Post check"}</span>
                  <span className="f13 sb lime">{"Set up"}</span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#ffc83a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
                    </svg>
                  </span>
                  <span className="cp sm ok">{"Connected"}</span>
                </div>
                <span className="b f15">{"Web push"}</span>
                <span className="mut f13" style={{ minHeight: "36px" }}>{"Sends notifications to phones and browsers."}</span>
                <div className="rw jb">
                  <span className="mut f12">{"Used by: Push"}</span>
                  <span className="f13 sb lime">{"Manage"}</span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#4cd3ff", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 7h16v12H3zM3 7l12-3v3M15 13h3" />
                    </svg>
                  </span>
                  <span className="cp sm busy">{"Demo mode"}</span>
                </div>
                <span className="b f15">{"Wallet passes"}</span>
                <span className="mut f13" style={{ minHeight: "36px" }}>{"Puts a prize ticket in the phone wallet, works offline."}</span>
                <div className="rw jb">
                  <span className="mut f12">{"Used by: Prizes"}</span>
                  <span className="f13 sb lime">{"Set up"}</span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" />
                    </svg>
                  </span>
                  <span className="cp sm ok">{"Connected"}</span>
                </div>
                <span className="b f15">{"Maps and calendar"}</span>
                <span className="mut f13" style={{ minHeight: "36px" }}>{"Opens directions and adds sets to a calendar."}</span>
                <div className="rw jb">
                  <span className="mut f12">{"Used by: Places"}</span>
                  <span className="f13 sb lime">{"Manage"}</span>
                </div>
              </div>
            </div>
            <div className="gr c2" style={{ gap: "20px", alignItems: "start" }}>
              <section className="card" style={{ padding: "18px" }}>
                <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                  <div className="col g2">
                    <h2 className="b f16">{"For developers"}</h2>
                    <span className="mut f13">{"Keys and webhooks"}</span>
                  </div>
                  <button type="button" className="bt xs sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    {"Add a webhook"}
                  </button>
                </div>
                <div className="col g12">
                  <div className="fld">
                    <span className="lab">{"API key"}</span>
                    <div className="inp md">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="8" cy="15" r="4" />
                        <path d="M11 12l9-9M16 7l3 3M14 9l2 2" />
                      </svg>
                      <input className="f1 sq-field" aria-label={"API key"} defaultValue={"sq_live_••••••••••••4f2a"} type="text" autoComplete="off" />
                      <button type="button" className="bt xs sec">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M8 8h12v12H8zM16 8V4H4v12h4" />
                        </svg>
                        {"Copy"}
                      </button>
                    </div>
                  </div>
                  <div className="rw g10 f13" style={{ padding: "8px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="live" />
                    <span className="mono f12 f1 el">{"northlight.example/hooks/sidequest"}</span>
                    <span className="mut">{"3 events"}</span>
                    <span className="cp sm ok">{"200, 2 s ago"}</span>
                  </div>
                </div>
              </section>
              <section className="card" style={{ padding: "18px" }}>
                <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                  <div className="col g2">
                    <h2 className="b f16">{"What a webhook sends"}</h2>
                  </div>
                  <span className="cp sm">{"quest.completed"}</span>
                </div>
                <div className="code">
                  {"{ "}
                  <span className="sky">{"\"event\""}</span>
                  {": "}
                  <span className="lime">{"\"quest.completed\""}</span>
                  {", "}
                  <span className="sky">{"\"quest_id\""}</span>
                  {": "}
                  <span className="lime">{"\"chain_lumen_backstage\""}</span>
                  {", "}
                  <span className="sky">{"\"fan\""}</span>
                  {": "}
                  <span className="lime">{"\"f_9k2m\""}</span>
                  {", "}
                  <span className="sky">{"\"xp\""}</span>
                  {": 300, "}
                  <span className="sky">{"\"points\""}</span>
                  {": 150, "}
                  <span className="sky">{"\"reward\""}</span>
                  {": { "}
                  <span className="sky">{"\"id\""}</span>
                  {": "}
                  <span className="lime">{"\"backstage_tour\""}</span>
                  {", "}
                  <span className="sky">{"\"stock_left\""}</span>
                  {": 13 }, "}
                  <span className="sky">{"\"at\""}</span>
                  {": "}
                  <span className="lime">{"\"2027-07-10T22:19:04+03:00\""}</span>
                  {" }"}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
