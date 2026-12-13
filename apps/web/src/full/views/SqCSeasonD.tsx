// Season pass (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqCSeasonD() {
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
          <A to="SqCSeasonD" className="cnav on">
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
              <h1 className="dsp f26">{"Aurora Summer"}</h1>
              <span className="mut f13">{"Season pass, 1 June to 31 August"}</span>
            </div>
            <A to="SqSeasonD" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              {"Preview as a fan"}
            </A>
            <button type="button" className="bt md">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              {"New season"}
            </button>
          </header>
          <div className="ccont col g20">
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 360px", gap: "20px", alignItems: "start" }}>
              <div className="col g20">
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Chapters"}</h2>
                      <span className="mut f13">{"Events and city weeks in order"}</span>
                    </div>
                    <button type="button" className="bt xs sec">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      {"Add a chapter"}
                    </button>
                  </div>
                  <div className="rw g12 ast">
                    <div className="card col g8 f1" style={{ padding: "16px", borderRadius: "18px", minWidth: "0" }}>
                      <div className="rw jb">
                        <span className="mut f12 sb">{"Chapter 1"}</span>
                        <span className="cp sm line">{"Ended"}</span>
                      </div>
                      <span className="dsp f20">{"The city warms up"}</span>
                      <span className="mut f13">{"June, city quests"}</span>
                      <span className="mono f13 mut">{"8 quests, 6,940 fans"}</span>
                    </div>
                    <div className="card sel col g8 f1" style={{ padding: "16px", borderRadius: "18px", minWidth: "0" }}>
                      <div className="rw jb">
                        <span className="mut f12 sb">{"Chapter 2"}</span>
                        <span className="cp sm ok">{"Live"}</span>
                      </div>
                      <span className="dsp f20">{"Aurora"}</span>
                      <span className="mut f13">{"9 to 11 July, the festival"}</span>
                      <span className="mono f13 lime">{"24 quests, 14,200 fans"}</span>
                    </div>
                    <div className="card col g8 f1" style={{ padding: "16px", borderRadius: "18px", minWidth: "0" }}>
                      <div className="rw jb">
                        <span className="mut f12 sb">{"Chapter 3"}</span>
                        <span className="cp sm sky">{"Scheduled"}</span>
                      </div>
                      <span className="dsp f20">{"After the lights"}</span>
                      <span className="mut f13">{"August, back in the city"}</span>
                      <span className="mono f13 mut">{"5 quests drafted"}</span>
                    </div>
                  </div>
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Tiers and who reached them"}</h2>
                      <span className="mut f13">{"Fans who reached each tier so far"}</span>
                    </div>
                    <button type="button" className="bt xs sec">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4" />
                      </svg>
                      {"Edit tiers"}
                    </button>
                  </div>
                  <div className="rw g14" style={{ padding: "12px 0" }}>
                    <span className="it mono f14" style={{ width: "36px", height: "36px", borderRadius: "99px", background: "#ff5b3a", color: "#100c24" }}>{"1"}</span>
                    <span className="col" style={{ width: "190px", flexShrink: "0" }}>
                      <span className="b f14">{"Sticker pack"}</span>
                      <span className="mono f12 mut">{"500 season XP"}</span>
                    </span>
                    <span className="f1">
                      <div className="pb" style={{ height: "10px", background: "#262050" }}>
                        <i style={{ width: "100.0%", background: "#ff5b3a" }} />
                      </div>
                    </span>
                    <span className="mono f13" style={{ width: "52px", textAlign: "right" }}>{"9,840"}</span>
                  </div>
                  <div className="rw g14" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it mono f14" style={{ width: "36px", height: "36px", borderRadius: "99px", background: "#ff5b3a", color: "#100c24" }}>{"2"}</span>
                    <span className="col" style={{ width: "190px", flexShrink: "0" }}>
                      <span className="b f14">{"A drink from Brisa"}</span>
                      <span className="mono f12 mut">{"1,200 season XP"}</span>
                    </span>
                    <span className="f1">
                      <div className="pb" style={{ height: "10px", background: "#262050" }}>
                        <i style={{ width: "62.19512195121951%", background: "#ff5b3a" }} />
                      </div>
                    </span>
                    <span className="mono f13" style={{ width: "52px", textAlign: "right" }}>{"6,120"}</span>
                  </div>
                  <div className="rw g14" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it mono f14" style={{ width: "36px", height: "36px", borderRadius: "99px", background: "#262050", color: "#f7f3ea" }}>{"3"}</span>
                    <span className="col" style={{ width: "190px", flexShrink: "0" }}>
                      <span className="b f14">{"15% off at Nord"}</span>
                      <span className="mono f12 mut">{"2,200 season XP"}</span>
                    </span>
                    <span className="f1">
                      <div className="pb" style={{ height: "10px", background: "#262050" }}>
                        <i style={{ width: "34.65447154471545%", background: "#ff5b3a" }} />
                      </div>
                    </span>
                    <span className="mono f13" style={{ width: "52px", textAlign: "right" }}>{"3,410"}</span>
                  </div>
                  <div className="rw g14" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it mono f14" style={{ width: "36px", height: "36px", borderRadius: "99px", background: "#262050", color: "#f7f3ea" }}>{"4"}</span>
                    <span className="col" style={{ width: "190px", flexShrink: "0" }}>
                      <span className="b f14">{"Front-of-stage, one set"}</span>
                      <span className="mono f12 mut">{"3,500 season XP"}</span>
                    </span>
                    <span className="f1">
                      <div className="pb" style={{ height: "10px", background: "#262050" }}>
                        <i style={{ width: "12.245934959349594%", background: "#ff5b3a" }} />
                      </div>
                    </span>
                    <span className="mono f13" style={{ width: "52px", textAlign: "right" }}>{"1,205"}</span>
                  </div>
                  <div className="rw g14" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it mono f14" style={{ width: "36px", height: "36px", borderRadius: "99px", background: "#262050", color: "#f7f3ea" }}>{"5"}</span>
                    <span className="col" style={{ width: "190px", flexShrink: "0" }}>
                      <span className="b f14">{"Meet and greet draw"}</span>
                      <span className="mono f12 mut">{"5,500 season XP"}</span>
                    </span>
                    <span className="f1">
                      <div className="pb" style={{ height: "10px", background: "#262050" }}>
                        <i style={{ width: "2.154471544715447%", background: "#ff5b3a" }} />
                      </div>
                    </span>
                    <span className="mono f13" style={{ width: "52px", textAlign: "right" }}>{"212"}</span>
                  </div>
                </section>
              </div>
              <div className="col g20">
                <div className="card vio col g10" style={{ padding: "18px" }}>
                  <span className="f13 sb rw g6">
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18V5l11-2v13" />
                      <circle cx="6" cy="18" r="3" />
                      <circle cx="17" cy="16" r="3" />
                    </svg>
                    {"Signature mechanic"}
                  </span>
                  <span className="dsp f24">{"Live moments and audio matches pay double season XP"}</span>
                  <span className="f13 sb">{"Every season has one. It decides which proofs feel special for three months."}</span>
                </div>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Season"}</h2>
                    </div>
                  </div>
                  <div className="kv" style={{ padding: "8px 0" }}>
                    <span className="mut">{"Runs"}</span>
                    <span className="sb">{"1 June to 31 August"}</span>
                  </div>
                  <div className="kv" style={{ padding: "8px 0" }}>
                    <span className="mut">{"Fans with season XP"}</span>
                    <span className="sb">{"16,480"}</span>
                  </div>
                  <div className="kv" style={{ padding: "8px 0" }}>
                    <span className="mut">{"Median season XP"}</span>
                    <span className="sb">{"1,060"}</span>
                  </div>
                  <div className="kv" style={{ padding: "8px 0" }}>
                    <span className="mut">{"Resets on"}</span>
                    <span className="sb">{"1 September, 00:00"}</span>
                  </div>
                  <div className="kv" style={{ padding: "8px 0" }}>
                    <span className="mut">{"Levels"}</span>
                    <span className="sb">{"Not touched by the reset"}</span>
                  </div>
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">{"Other seasons"}</h2>
                    </div>
                  </div>
                  <div className="rw g12" style={{ padding: "9px 0" }}>
                    <img className="th" src="/full/3b1a27174a2569dfe126f11d11e296b3.jpg" alt="" style={{ width: "40px", height: "40px", borderRadius: "11px", objectPosition: "center" }} />
                    <span className="col f1">
                      <span className="b f14">{"Polar Winter"}</span>
                      <span className="mut f12">{"Daily doors, streak freezes"}</span>
                    </span>
                    <span className="cp sm ">{"Draft"}</span>
                  </div>
                  <div className="rw g12" style={{ padding: "9px 0" }}>
                    <img className="th" src="/full/35a5529041035d0d7150d3ef3da71a12.jpg" alt="" style={{ width: "40px", height: "40px", borderRadius: "11px", objectPosition: "center" }} />
                    <span className="col f1">
                      <span className="b f14">{"Floralia Spring"}</span>
                      <span className="mut f12">{"Team herbarium"}</span>
                    </span>
                    <span className="cp sm line">{"Ended"}</span>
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
