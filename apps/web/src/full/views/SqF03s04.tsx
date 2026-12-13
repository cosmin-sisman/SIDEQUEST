// Flow 3, step 4: It runs, watched live. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF03s04() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#100c24", color: "#f7f3ea", "--h": "1167px" } as CSSProperties}>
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
          <A to="SqCLiveD" className="cnav on">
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
          <A to="SqF03s03" className="cnav">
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
              <h1 className="dsp f26">{"Live ops"}</h1>
              <span className="mut f13">{"Everything on this page updates by itself"}</span>
            </div>
            <span className="rw g8 f13 sb ok">
              <span className="live" />
              {"Live, 00:14"}
            </span>
            <A to="SqCPushD" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 10v4l3 .500v-5zM7 9.500L19 5v14L7 14.500M9 15v4h3v-3" />
              </svg>
              {"Send a push"}
            </A>
            <button type="button" className="bt md dline">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 4v16M17 4v16" />
              </svg>
              {"Pause all quests"}
            </button>
          </header>
          <div className="ccont col g20">
            <div className="gr c4">
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Online now"}</span>
                  <span className="f12 sb ok rw g2">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                    {"212 in 5 min"}
                  </span>
                </span>
                <span className="dsp f30">{"4,812"}</span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Proof checks a minute"}</span>
                </span>
                <span className="dsp f30">{"318"}</span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Median check time"}</span>
                </span>
                <span className="dsp f30">{"1.2 s"}</span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Push delivered"}</span>
                </span>
                <span className="dsp f30">{"98.4%"}</span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 380px", gap: "20px", alignItems: "start" }}>
              <div className="col g20">
                <div className="rel">
                  <div className="rel hid" style={{ height: "470px", borderRadius: "22px", border: "1px solid #3a3368" }}>
                    <svg aria-hidden="true" viewBox="0 0 720 470" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
                      <rect width="720" height="470" fill="#151031" />
                      <path d="M-10 141 C216 122 360 235 730 216" stroke="#221c47" strokeWidth="22" fill="none" />
                      <path d="M259 -10 C288 188 216 329 302 480" stroke="#221c47" strokeWidth="17" fill="none" />
                      <path d="M-10 367 C288 329 504 423 730 348" stroke="#1d1840" strokeWidth="12" fill="none" />
                      <path d="M533 141 C504 258 576 376 518 480" stroke="#1d1840" strokeWidth="10" fill="none" />
                      <ellipse cx="172.79999999999998" cy="126.9" rx="108.0" ry="61.1" fill="#ff5a5a" fillOpacity="0.16" stroke="#ff5a5a" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 172.79999999999998 126.9)" />
                      <ellipse cx="475.20000000000005" cy="94.0" rx="79.2" ry="47.0" fill="#ffb020" fillOpacity="0.16" stroke="#ffb020" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 475.20000000000005 94.0)" />
                      <ellipse cx="597.6" cy="263.20000000000005" rx="72.0" ry="51.7" fill="#3ddc84" fillOpacity="0.16" stroke="#3ddc84" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 597.6 263.20000000000005)" />
                      <ellipse cx="403.20000000000005" cy="343.09999999999997" rx="93.60000000000001" ry="51.7" fill="#3ddc84" fillOpacity="0.16" stroke="#3ddc84" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 403.20000000000005 343.09999999999997)" />
                      <ellipse cx="237.60000000000002" cy="310.2" rx="72.0" ry="42.3" fill="#ffb020" fillOpacity="0.16" stroke="#ffb020" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 237.60000000000002 310.2)" />
                      <ellipse cx="360.0" cy="197.4" rx="43.199999999999996" ry="32.900000000000006" fill="#8c6bff" fillOpacity="0.16" stroke="#8c6bff" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 360.0 197.4)" />
                      <ellipse cx="64.8" cy="376.0" rx="43.199999999999996" ry="32.900000000000006" fill="#3ddc84" fillOpacity="0.16" stroke="#3ddc84" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 64.8 376.0)" />
                    </svg>
                    <span className="col ac g2 tc" style={{ position: "absolute", left: "24%", top: "27%", transform: "translate(-50%,-50%)" }}>
                      <span className="b f13 nw">{"Main Stage"}</span>
                      <span className="f11 sb nw" style={{ color: "#ff5a5a" }}>{"92% full"}</span>
                    </span>
                    <span className="col ac g2 tc" style={{ position: "absolute", left: "66%", top: "20%", transform: "translate(-50%,-50%)" }}>
                      <span className="b f13 nw">{"Small Stage"}</span>
                      <span className="f11 sb nw" style={{ color: "#ffb020" }}>{"61% full"}</span>
                    </span>
                    <span className="col ac g2 tc" style={{ position: "absolute", left: "83%", top: "56%", transform: "translate(-50%,-50%)" }}>
                      <span className="b f13 nw">{"Forest Stage"}</span>
                      <span className="f11 sb nw" style={{ color: "#3ddc84" }}>{"38% full"}</span>
                    </span>
                    <span className="col ac g2 tc" style={{ position: "absolute", left: "56%", top: "73%", transform: "translate(-50%,-50%)" }}>
                      <span className="b f13 nw">{"Lake Stage"}</span>
                      <span className="f11 sb nw" style={{ color: "#3ddc84" }}>{"34% full"}</span>
                    </span>
                    <span className="col ac g2 tc" style={{ position: "absolute", left: "33%", top: "66%", transform: "translate(-50%,-50%)" }}>
                      <span className="b f13 nw">{"Food court"}</span>
                      <span className="f11 sb nw" style={{ color: "#ffb020" }}>{"70% full"}</span>
                    </span>
                    <span className="col ac g2 tc" style={{ position: "absolute", left: "50%", top: "42%", transform: "translate(-50%,-50%)" }}>
                      <span className="b f13 nw">{"Lumen"}</span>
                      <span className="f11 sb nw" style={{ color: "#8c6bff" }}>{"open"}</span>
                    </span>
                    <span className="col ac g2 tc" style={{ position: "absolute", left: "9%", top: "80%", transform: "translate(-50%,-50%)" }}>
                      <span className="b f13 nw">{"Gate"}</span>
                      <span className="f11 sb nw" style={{ color: "#3ddc84" }}>{"calm"}</span>
                    </span>
                    <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
                      <span className="live" />
                      {"Updated 2 s ago"}
                    </span>
                  </div>
                </div>
                <div className="gr c2" style={{ gap: "20px" }}>
                  <section className="card" style={{ padding: "18px" }}>
                    <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                      <div className="col g2">
                        <h2 className="b f16">{"Drops and stock"}</h2>
                      </div>
                    </div>
                    <div className="col g6" style={{ padding: "10px 0" }}>
                      <div className="rw jb f14">
                        <span className="b">{"Brisa collectible can"}</span>
                        <span className="mono f13">
                          <span className="lime">{"212"}</span>
                          {" of 300"}
                        </span>
                      </div>
                      <div className="pb" style={{ height: "8px", background: "#262050" }}>
                        <i style={{ width: "70.66666666666667%", background: "#d4ff3a" }} />
                      </div>
                      <div className="rw jb f12 mut">
                        <span>{"Runs out around 00:40"}</span>
                        <span className="sb txt">{"Pause"}</span>
                      </div>
                    </div>
                    <div className="col g6" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                      <div className="rw jb f14">
                        <span className="b">{"Front-of-stage, one set"}</span>
                        <span className="mono f13">
                          <span className="bad">{"3"}</span>
                          {" of 20"}
                        </span>
                      </div>
                      <div className="pb" style={{ height: "8px", background: "#262050" }}>
                        <i style={{ width: "15.0%", background: "#ff5a5a" }} />
                      </div>
                      <div className="rw jb f12 mut">
                        <span>{"Tonight only"}</span>
                        <span className="sb txt">{"Add 10"}</span>
                      </div>
                    </div>
                    <div className="col g6" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                      <div className="rw jb f14">
                        <span className="b">{"Backstage tour"}</span>
                        <span className="mono f13">
                          <span className="lime">{"14"}</span>
                          {" of 20"}
                        </span>
                      </div>
                      <div className="pb" style={{ height: "8px", background: "#262050" }}>
                        <i style={{ width: "70.0%", background: "#d4ff3a" }} />
                      </div>
                      <div className="rw jb f12 mut">
                        <span>{"Held 30 min after a win"}</span>
                        <span className="sb txt">{"Pause"}</span>
                      </div>
                    </div>
                  </section>
                  <section className="card" style={{ padding: "18px" }}>
                    <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                      <div className="col g2">
                        <h2 className="b f16">{"Happening now"}</h2>
                      </div>
                      <span className="rw g6 f12 sb ok">
                        <span className="live" />
                        {"Live"}
                      </span>
                    </div>
                    <div className="rw g10 as" style={{ padding: "9px 0" }}>
                      <span className="it" style={{ width: "28px", height: "28px", borderRadius: "9px", background: "#262050", color: "#ffc83a" }}>
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                        </svg>
                      </span>
                      <span className="f1 f13">
                        {"Late show approved, "}
                        <span className="b">{"50 cans"}</span>
                        {" ready at the Brisa stand"}
                      </span>
                      <span className="mono f12 mut nw">{"now"}</span>
                    </div>
                    <div className="rw g10 as" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                      <span className="it" style={{ width: "28px", height: "28px", borderRadius: "9px", background: "#262050", color: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 8.500a6 6 0 0 1 0 7M10 6a10 10 0 0 1 0 12M14 4a14 14 0 0 1 0 16" />
                        </svg>
                      </span>
                      <span className="f1 f13">
                        <span className="b">{"Ioana"}</span>
                        {" tapped in at the Small Stage"}
                      </span>
                      <span className="mono f12 mut nw">{"2 s"}</span>
                    </div>
                    <div className="rw g10 as" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                      <span className="it" style={{ width: "28px", height: "28px", borderRadius: "9px", background: "#262050", color: "#4cd3ff" }}>
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                          <circle cx="12" cy="13" r="3.5" />
                        </svg>
                      </span>
                      <span className="f1 f13">
                        {"Photo approved for "}
                        <span className="b">{"City murals"}</span>
                        {", score 0.93"}
                      </span>
                      <span className="mono f12 mut nw">{"5 s"}</span>
                    </div>
                    <div className="rw g10 as" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                      <span className="it" style={{ width: "28px", height: "28px", borderRadius: "9px", background: "#262050", color: "#ffc83a" }}>
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                        </svg>
                      </span>
                      <span className="f1 f13">
                        {"Brisa can claimed, "}
                        <span className="b">{"211 left"}</span>
                      </span>
                      <span className="mono f12 mut nw">{"9 s"}</span>
                    </div>
                    <div className="rw g10 as" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                      <span className="it" style={{ width: "28px", height: "28px", borderRadius: "9px", background: "#262050", color: "#ff5a5a" }}>
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
                        </svg>
                      </span>
                      <span className="f1 f13">{"Check-in refused, outside the zone"}</span>
                      <span className="mono f12 mut nw">{"14 s"}</span>
                    </div>
                    <div className="rw g10 as" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                      <span className="it" style={{ width: "28px", height: "28px", borderRadius: "9px", background: "#262050", color: "#ff5b3a" }}>
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="9" cy="8" r="3.5" />
                          <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
                        </svg>
                      </span>
                      <span className="f1 f13">
                        {"Team of 4 finished "}
                        <span className="b">{"Lumen photo"}</span>
                      </span>
                      <span className="mono f12 mut nw">{"20 s"}</span>
                    </div>
                    <div className="rw g10 as" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                      <span className="it" style={{ width: "28px", height: "28px", borderRadius: "9px", background: "#262050", color: "#8c6bff" }}>
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3" />
                        </svg>
                      </span>
                      <span className="f1 f13">{"Audio match at the Forest Stage"}</span>
                      <span className="mono f12 mut nw">{"26 s"}</span>
                    </div>
                  </section>
                </div>
              </div>
              <div className="col g20">
                <div className="card lime col g10" style={{ padding: "18px" }}>
                  <div className="rw jb f13 sb">
                    <span className="rw g6">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                      </svg>
                      {"Next live moment"}
                    </span>
                    <span>{"00:15, in 1 min"}</span>
                  </div>
                  <span className="dsp f24">{"Late show at the Lake Stage"}</span>
                  <span className="f13 sb">{"90 seconds, by Brisa. A can for the first 50 fans within 60 m."}</span>
                  <div className="rw g10">
                    <A to="SqF03s05" className="bt dark sm">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 4l13 8-13 8z" />
                      </svg>
                      {"Start it now"}
                    </A>
                    <button type="button" className="bt sm" style={{ background: "rgba(16,12,36,.12)" }}>{"Edit"}</button>
                  </div>
                </div>
                <div className="card col g10" style={{ padding: "18px", borderColor: "rgba(255,176,32,.5)" }}>
                  <div className="rw g8 f13 sb busy">
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 19L16 8M14 6l4 4M18 3v3M16.500 4.500h3M6 5v2M5 6h2M19 14v2M18 15h2" />
                    </svg>
                    {"Suggestion"}
                  </div>
                  <span className="b f16">{"Main Stage is at 92%"}</span>
                  <span className="mut f13">
                    {"A 15 minute bonus quest at the Lake Stage would pull about 300 people across. It worked on Friday."}
                  </span>
                  <div className="rw g10">
                    <A to="SqQB1D" className="bt sm">{"Launch the bonus quest"}</A>
                    <button type="button" className="bt sm sec">{"Not now"}</button>
                  </div>
                </div>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Zones"}</h2>
                      <span className="mut f13">{"Share of safe capacity"}</span>
                    </div>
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
