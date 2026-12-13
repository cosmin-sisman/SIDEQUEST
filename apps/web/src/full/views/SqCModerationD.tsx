// Moderation queue (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqCModerationD() {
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
          <A to="SqCModerationD" className="cnav on">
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
              <h1 className="dsp f26">{"Moderation"}</h1>
              <span className="mut f13">{"12 proofs wait for a person"}</span>
            </div>
            <span className="cp sur">
              {"Pass score 0.80"}
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12" />
                <circle cx="16" cy="6" r="2" />
                <circle cx="8" cy="12" r="2" />
                <circle cx="18" cy="18" r="2" />
              </svg>
            </span>
          </header>
          <div className="ctabs">
            <span className="ctab on">{"Queue 12"}</span>
            <span className="ctab">{"Decided today 214"}</span>
            <span className="ctab">{"Appeals 2"}</span>
          </div>
          <div className="ccont col g20">
            <div className="gr c4">
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Waiting for a person"}</span>
                </span>
                <span className="dsp f30">{"12"}</span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Median wait"}</span>
                </span>
                <span className="dsp f30">{"2 min"}</span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Passed without a person"}</span>
                  <span className="f12 sb ok rw g2">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                    {"0.8 pt"}
                  </span>
                </span>
                <span className="dsp f30">{"96.2%"}</span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">{"Decisions overturned"}</span>
                </span>
                <span className="dsp f30">{"1.8%"}</span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 440px", gap: "20px", alignItems: "start" }}>
              <div className="col g12">
                <div className="rw jb">
                  <div className="sg sm">
                    <span className="on">{"Waiting 12"}</span>
                    <span className="">{"Photos"}</span>
                    <span className="">{"Videos"}</span>
                    <span className="">{"Posts"}</span>
                  </div>
                  <span className="mut f13">{"Oldest first"}</span>
                </div>
                <div className="gr c3" style={{ gap: "12px" }}>
                  <div className="card hid col sel" style={{ borderRadius: "18px" }}>
                    <div className="ph" style={{ height: "128px", borderRadius: "0" }}>
                      <img src="/full/d46991bacc99889529115c308c554aa2.jpg" alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>{"Photo"}</span>
                      <span className="cp sm glass mono" style={{ position: "absolute", right: "8px", top: "8px" }}>{"0.74"}</span>
                    </div>
                    <span className="col g4" style={{ padding: "10px 12px 12px" }}>
                      <span className="b f13 el">{"City murals"}</span>
                      <span className="mut f12">{"Mural only partly in frame"}</span>
                    </span>
                  </div>
                  <div className="card hid col" style={{ borderRadius: "18px" }}>
                    <div className="ph" style={{ height: "128px", borderRadius: "0" }}>
                      <img src="/full/b64e5fd53015bf683f4a55f0914b254b.jpg" alt="Four friends in front of a light installation" style={{ objectPosition: "center" }} />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>{"Photo"}</span>
                      <span className="cp sm glass mono" style={{ position: "absolute", right: "8px", top: "8px" }}>{"0.69"}</span>
                    </div>
                    <span className="col g4" style={{ padding: "10px 12px 12px" }}>
                      <span className="b f13 el">{"Team photo at Lumen"}</span>
                      <span className="mut f12">{"Found 3 faces, the team has 4"}</span>
                    </span>
                  </div>
                  <div className="card hid col" style={{ borderRadius: "18px" }}>
                    <div className="ph" style={{ height: "128px", borderRadius: "0" }}>
                      <img src="/full/5c18b59d7037565d226a890512a7f3ce.jpg" alt="Friends dancing in the crowd" style={{ objectPosition: "center" }} />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>{"Video"}</span>
                      <span className="cp sm glass mono" style={{ position: "absolute", right: "8px", top: "8px" }}>{"0.71"}</span>
                    </div>
                    <span className="col g4" style={{ padding: "10px 12px 12px" }}>
                      <span className="b f13 el">{"The light behind the stage"}</span>
                      <span className="mut f12">{"Too dark to see the installation"}</span>
                    </span>
                  </div>
                  <div className="card hid col" style={{ borderRadius: "18px" }}>
                    <div className="ph" style={{ height: "128px", borderRadius: "0" }}>
                      <img src="/full/e9575a3c5d443b1db0065f1e03603cd6.jpg" alt="A flat white handed over the counter of a neighbourhood cafe" style={{ objectPosition: "center" }} />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>{"Photo"}</span>
                      <span className="cp sm glass mono" style={{ position: "absolute", right: "8px", top: "8px" }}>{"0.55"}</span>
                    </div>
                    <span className="col g4" style={{ padding: "10px 12px 12px" }}>
                      <span className="b f13 el">{"Something new on your way"}</span>
                      <span className="mut f12">{"Looks like a photo of a screen"}</span>
                    </span>
                  </div>
                  <div className="card hid col" style={{ borderRadius: "18px" }}>
                    <div className="ph" style={{ height: "128px", borderRadius: "0" }}>
                      <img src="/full/60d974092cb3679d553581637a90e5b4.jpg" alt="Pressed leaves and flowers on notebook pages" style={{ objectPosition: "center" }} />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>{"Photo"}</span>
                      <span className="cp sm glass mono" style={{ position: "absolute", right: "8px", top: "8px" }}>{"0.77"}</span>
                    </div>
                    <span className="col g4" style={{ padding: "10px 12px 12px" }}>
                      <span className="b f13 el">{"Floralia herbarium"}</span>
                      <span className="mut f12">{"Species not recognised"}</span>
                    </span>
                  </div>
                  <div className="card hid col" style={{ borderRadius: "18px" }}>
                    <div className="ph" style={{ height: "128px", borderRadius: "0" }}>
                      <img src="/full/235719d3ae24b5b504b9c522c182c54a.jpg" alt="A tunnel of glowing light tubes at night" style={{ objectPosition: "center" }} />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>{"Post"}</span>
                    </div>
                    <span className="col g4" style={{ padding: "10px 12px 12px" }}>
                      <span className="b f13 el">{"#LumenAurora post"}</span>
                      <span className="mut f12">{"Post was taken down after 6 hours"}</span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="card col g14" style={{ padding: "16px" }}>
                <div className="ph" style={{ height: "300px", borderRadius: "16px" }}>
                  <img src="/full/d46991bacc99889529115c308c554aa2.jpg" alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
                  <span className="cp glass mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"score 0.74, needs 0.80"}</span>
                </div>
                <div className="rw g12">
                  <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#d4ff3a", fontSize: "16px" }}>{"A"}</span>
                  <span className="col f1">
                    <span className="b">{"Ana, for City murals"}</span>
                    <span className="mut f13">{"Sent 3 minutes ago, 12 m from the wall"}</span>
                  </span>
                  <span className="cp sm">{"First time in review"}</span>
                </div>
                <div className="col g8">
                  <div className="rw g10 f14 as">
                    <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <span className="f1">{"Taken now, in the app, at the right place"}</span>
                  </div>
                  <div className="rw g10 f14 as">
                    <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <span className="f1">{"Not seen before from any account"}</span>
                  </div>
                  <div className="rw g10 f14 as">
                    <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#ffb020", color: "#100c24" }}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
                      </svg>
                    </span>
                    <span className="f1">{"The mural is only partly in frame"}</span>
                  </div>
                </div>
                <div className="col g8">
                  <button type="button" className="bt md full">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    {"Approve"}
                  </button>
                  <div className="rw g8">
                    <button type="button" className="bt md sec grow">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                        <circle cx="12" cy="13" r="3.5" />
                      </svg>
                      {"Ask for a retake"}
                    </button>
                    <button type="button" className="bt md dline grow">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                      {"Reject"}
                    </button>
                  </div>
                </div>
                <span className="mut f12 tc">{"Keys: A approve, T retake, R reject. The fan is told in under a minute."}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
