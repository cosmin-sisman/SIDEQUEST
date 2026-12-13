// Quests (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqQuestsD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", "--h": "1348px" } as CSSProperties}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <aside className="dside">
          <A to="SqTodayD" style={{ padding: "0 10px 24px", display: "block" }}>
            <span className="rw g10">
              <span className="it" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#d4ff3a" }}>
                <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                </svg>
              </span>
              <span className="dsp" style={{ fontSize: "22px", color: "#f7f3ea" }}>{"sidequest"}</span>
            </span>
          </A>
          <A to="SqTodayD" className="dnav">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            {"Today"}
          </A>
          <A to="SqQuestsD" className="dnav on">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M15.500 8.500l-2 5-5 2 2-5z" />
            </svg>
            {"Quests"}
          </A>
          <A to="SqMapD" className="dnav">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {"Map"}
          </A>
          <A to="SqWalletD" className="dnav">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
            </svg>
            {"Rewards"}
          </A>
          <A to="SqFriendsD" className="dnav">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="8" r="3.5" />
              <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
            </svg>
            {"Friends"}
          </A>
          <A to="SqSeasonD" className="dnav">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
            </svg>
            {"Season"}
          </A>
          <span className="dnavl">{"Happening soon"}</span>
          <A to="SqEventD" className="dnav">
            <img className="th" src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="" style={{ width: "26px", height: "26px", borderRadius: "8px", objectPosition: "center 80%" }} />
            {"Aurora"}
            <span className="cp sm vio" style={{ marginLeft: "auto" }}>{"5 days"}</span>
          </A>
          <span className="f1" />
          <A to="SqLevelsD" className="card col g10" style={{ padding: "14px", borderRadius: "18px", marginBottom: "8px" }}>
            <span className="rw jb">
              <span className="b f14">{"Silver"}</span>
              <span className="mono f12 lime">{"2,180 XP"}</span>
            </span>
            <div className="pb" style={{ height: "8px", background: "#262050" }}>
              <i style={{ width: "39%", background: "#d4ff3a" }} />
            </div>
            <span className="mut f12">{"820 XP to Gold"}</span>
          </A>
          <A to="SqProfileD" className="rw g10" style={{ padding: "8px 10px" }}>
            <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#d4ff3a", fontSize: "15px" }}>{"A"}</span>
            <span className="col f1">
              <span className="b f14">{"Ana Ionescu"}</span>
              <span className="mut f12">{"Bucharest"}</span>
            </span>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" />
            </svg>
          </A>
        </aside>
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <div className="col f1">
              <h1 className="dsp f32">{"Quests"}</h1>
              <span className="mut f14">{"15 open now, 4 near you"}</span>
            </div>
            <span className="dsearch">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4.5 4.5" />
              </svg>
              {"Search quests, places, friends"}
            </span>
            <A to="SqStreakD" className="cp lg sur">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
              </svg>
              {"6"}
            </A>
            <A to="SqShopD" className="cp lg sur mono">
              <span className="lime">{"640"}</span>
              {" pts"}
            </A>
            <A to="SqInboxD" className="ib line" aria-label="Inbox">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
              </svg>
            </A>
          </header>
          <div className="dcont">
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
                <div className="rw jb g12">
                  <div className="rw g8" style={{ overflow: "hidden" }}>
                    <span className="cp lg on">{"All"}</span>
                    <span className="cp lg sur">{"Daily"}</span>
                    <span className="cp lg sur">{"Weekly"}</span>
                    <span className="cp lg sur">{"Chains"}</span>
                    <span className="cp lg sur">{"Collections"}</span>
                    <span className="cp lg sur">{"Season"}</span>
                  </div>
                  <div className="rw g8">
                    <span className="cp line lg">
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 6h16M7 12h10M10 18h4" />
                      </svg>
                      {"Closest first"}
                    </span>
                    <span className="cp line lg">
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12" />
                        <circle cx="16" cy="6" r="2" />
                        <circle cx="8" cy="12" r="2" />
                        <circle cx="18" cy="18" r="2" />
                      </svg>
                      {"Any proof"}
                    </span>
                  </div>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">{"Daily"}</h2>
                      <span className="mut f13">{"Reset at midnight. One is always picked for you."}</span>
                    </div>
                  </div>
                  <div className="gr c3">
                    <A to="SqPAdaptiveD" className="ph" style={{ height: "210px", borderRadius: "22px" }}>
                      <img src="/full/d46991bacc99889529115c308c554aa2.jpg" alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <span className="cp glass">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                          {"Daily"}
                        </span>
                      </span>
                      <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+50 XP"}</span>
                      <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
                        <h3 className="dsp f20">{"Something new on your way"}</h3>
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"8 min walk from your route"}</span>
                      </div>
                    </A>
                    <A to="SqQuestDailyD" className="ph" style={{ height: "210px", borderRadius: "22px" }}>
                      <img src="/full/e9575a3c5d443b1db0065f1e03603cd6.jpg" alt="A flat white handed over the counter of a neighbourhood cafe" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <span className="cp glass">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                          {"Daily"}
                        </span>
                      </span>
                      <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+30 XP"}</span>
                      <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
                        <h3 className="dsp f20">{"The code on the receipt"}</h3>
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"Măr Café, Cotroceni"}</span>{/* english-check: allow — a proper name keeps its Romanian spelling */}
                      </div>
                    </A>
                    <A to="SqPQuizD" className="ph" style={{ height: "210px", borderRadius: "22px" }}>
                      <img src="/full/9366d4934098a04cfc546417eabe9dd5.jpg" alt="Morning light inside a city tram" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <span className="cp glass">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                          {"Daily"}
                        </span>
                      </span>
                      <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+20 XP"}</span>
                      <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
                        <h3 className="dsp f20">{"Three questions on the tram"}</h3>
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"3 questions, 15 seconds each"}</span>
                      </div>
                    </A>
                  </div>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">{"Weekly"}</h2>
                      <span className="mut f13">{"Monday to Sunday. Progress adds up across days."}</span>
                    </div>
                  </div>
                  <div className="gr c3">
                    <A to="SqQuestWeeklyD" className="ph" style={{ height: "210px", borderRadius: "22px" }}>
                      <img src="/full/0a249733c62124dc2cb38eea6ecbf6ef.jpg" alt="Two runners on a lakeside path at sunrise" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <span className="cp glass">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#4cd3ff", display: "block" }} />
                          {"Weekly"}
                        </span>
                      </span>
                      <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+120 XP"}</span>
                      <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
                        <h3 className="dsp f20">{"10 km with Nord"}</h3>
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"6.4 of 10 km"}</span>
                        <div style={{ marginTop: "2px" }}>
                          <div className="pb" style={{ height: "5px", background: "rgba(247,243,234,.22)" }}>
                            <i style={{ width: "64%", background: "#d4ff3a" }} />
                          </div>
                        </div>
                      </div>
                    </A>
                    <A to="SqPListenD" className="ph" style={{ height: "210px", borderRadius: "22px" }}>
                      <img src="/full/3f207a4573c13206b694f21cd8385e95.jpg" alt="Someone listening on headphones on a park bench" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <span className="cp glass">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#4cd3ff", display: "block" }} />
                          {"Weekly"}
                        </span>
                      </span>
                      <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+100 XP"}</span>
                      <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
                        <h3 className="dsp f20">{"Aurora playlist of the week"}</h3>
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"38 of 60 minutes"}</span>
                        <div style={{ marginTop: "2px" }}>
                          <div className="pb" style={{ height: "5px", background: "rgba(247,243,234,.22)" }}>
                            <i style={{ width: "63%", background: "#d4ff3a" }} />
                          </div>
                        </div>
                      </div>
                    </A>
                    <A to="SqPFriendD" className="ph" style={{ height: "210px", borderRadius: "22px" }}>
                      <img src="/full/b64e5fd53015bf683f4a55f0914b254b.jpg" alt="Four friends in front of a light installation" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <span className="cp glass">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#4cd3ff", display: "block" }} />
                          {"Weekly"}
                        </span>
                      </span>
                      <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+150 XP"}</span>
                      <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
                        <h3 className="dsp f20">{"Bring a friend for coffee"}</h3>
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"For you and for them"}</span>
                      </div>
                    </A>
                  </div>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">{"Chains"}</h2>
                      <span className="mut f13">{"Steps in order, one prize at the end."}</span>
                    </div>
                  </div>
                  <div className="gr c3">
                    <A to="SqQuestChainD" className="ph" style={{ height: "210px", borderRadius: "22px" }}>
                      <img src="/full/12661d3ba2c5607d8aea93b57a2a384c.jpg" alt="The festival gate at dusk, wrapped in string lights" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <span className="cp glass">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                          {"Chain"}
                        </span>
                      </span>
                      <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+250 XP"}</span>
                      <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
                        <h3 className="dsp f20">{"Road to Aurora"}</h3>
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"Step 2 of 4"}</span>
                        <div style={{ marginTop: "2px" }}>
                          <div className="pb" style={{ height: "5px", background: "rgba(247,243,234,.22)" }}>
                            <i style={{ width: "50%", background: "#d4ff3a" }} />
                          </div>
                        </div>
                      </div>
                    </A>
                    <A to="SqQuestChainD" className="ph" style={{ height: "210px", borderRadius: "22px" }}>
                      <img src="/full/235719d3ae24b5b504b9c522c182c54a.jpg" alt="A tunnel of glowing light tubes at night" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <span className="cp glass">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                          {"Chain"}
                        </span>
                      </span>
                      <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+300 XP"}</span>
                      <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
                        <h3 className="dsp f20">{"The light behind the stage"}</h3>
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"5 steps, at Aurora"}</span>
                      </div>
                    </A>
                    <A to="SqQuestChainD" className="ph" style={{ height: "210px", borderRadius: "22px" }}>
                      <img src="/full/956a62b6bd3f14b4d1e88fe73083564d.jpg" alt="A cold lemonade at a festival stand" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <span className="cp glass">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                          {"Chain"}
                        </span>
                      </span>
                      <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+200 XP"}</span>
                      <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
                        <h3 className="dsp f20">{"Brisa's secret recipe"}</h3>
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"4 steps, at Aurora"}</span>
                      </div>
                    </A>
                  </div>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">{"Collections"}</h2>
                      <span className="mut f13">{"Any order. A badge at every tier."}</span>
                    </div>
                  </div>
                  <div className="gr c3">
                    <A to="SqQuestCollectionD" className="ph" style={{ height: "210px", borderRadius: "22px" }}>
                      <img src="/full/d46991bacc99889529115c308c554aa2.jpg" alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <span className="cp glass">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#ffc83a", display: "block" }} />
                          {"Collection"}
                        </span>
                      </span>
                      <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+320 XP"}</span>
                      <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
                        <h3 className="dsp f20">{"City murals"}</h3>
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"3 of 8 murals"}</span>
                        <div style={{ marginTop: "2px" }}>
                          <div className="pb" style={{ height: "5px", background: "rgba(247,243,234,.22)" }}>
                            <i style={{ width: "37%", background: "#d4ff3a" }} />
                          </div>
                        </div>
                      </div>
                    </A>
                    <A to="SqQuestCollectionD" className="ph" style={{ height: "210px", borderRadius: "22px" }}>
                      <img src="/full/6bb9691d570bf979febfff993d731286.jpg" alt="A small festival stage at sunset" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <span className="cp glass">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#ffc83a", display: "block" }} />
                          {"Collection"}
                        </span>
                      </span>
                      <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+240 XP"}</span>
                      <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
                        <h3 className="dsp f20">{"Aurora stages"}</h3>
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"2 of 6 stages"}</span>
                      </div>
                    </A>
                    <A to="SqQuestCollectionD" className="ph" style={{ height: "210px", borderRadius: "22px" }}>
                      <img src="/full/3b1a27174a2569dfe126f11d11e296b3.jpg" alt="A winter night market with string lights and snow" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <span className="cp glass">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#ffc83a", display: "block" }} />
                          {"Collection"}
                        </span>
                      </span>
                      <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+300 XP"}</span>
                      <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
                        <h3 className="dsp f20">{"Polar Market passport"}</h3>
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"0 of 10 stalls"}</span>
                      </div>
                    </A>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card" style={{ padding: "16px" }}>
                  <span className="b f16">{"In progress"}</span>
                  <div className="col g10" style={{ marginTop: "12px" }}>
                    <A to="SqQuestWeeklyD" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
                      <img className="th" src="/full/0a249733c62124dc2cb38eea6ecbf6ef.jpg" alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                      <span className="col f1 g6">
                        <span className="rw jb g8">
                          <span className="b el">{"10 km with Nord"}</span>
                          <span className="mono lime f14 nw">{"+120 XP"}</span>
                        </span>
                        <div className="pb" style={{ height: "6px", background: "#262050" }}>
                          <i style={{ width: "64%", background: "#d4ff3a" }} />
                        </div>
                        <span className="mut f13 el">{"6.4 of 10 km"}</span>
                      </span>
                    </A>
                    <A to="SqQuestChainD" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
                      <img className="th" src="/full/12661d3ba2c5607d8aea93b57a2a384c.jpg" alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                      <span className="col f1 g6">
                        <span className="rw jb g8">
                          <span className="b el">{"Road to Aurora"}</span>
                          <span className="mono lime f14">{"2/4"}</span>
                        </span>
                        <div className="rw" style={{ gap: "5px" }}>
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                        </div>
                        <span className="mut f13 el">{"Next: link your ticket"}</span>
                      </span>
                    </A>
                    <A to="SqQuestCollectionD" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
                      <img className="th" src="/full/d46991bacc99889529115c308c554aa2.jpg" alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                      <span className="col f1 g6">
                        <span className="rw jb g8">
                          <span className="b el">{"City murals"}</span>
                          <span className="mono lime f14">{"3/8"}</span>
                        </span>
                        <div className="rw" style={{ gap: "5px" }}>
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                        </div>
                        <span className="mut f13 el">{"Next tier at 4"}</span>
                      </span>
                    </A>
                  </div>
                </div>
                <A to="SqSeasonD" className="ph" style={{ height: "230px", borderRadius: "22px" }}>
                  <img src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="A festival on the lake shore in the evening" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                    <span className="cp glass">
                      <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#ff5b3a", display: "block" }} />
                      {"Season"}
                    </span>
                  </span>
                  <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
                    <h3 className="dsp f26">{"Aurora Summer"}</h3>
                    <span className="f13" style={{ color: "#d9d4ee" }}>{"Season pass. Tier 2 of 5, 1,340 season XP"}</span>
                    <div style={{ marginTop: "2px" }}>
                      <div className="pb" style={{ height: "5px", background: "rgba(247,243,234,.22)" }}>
                        <i style={{ width: "45%", background: "#d4ff3a" }} />
                      </div>
                    </div>
                  </div>
                </A>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
