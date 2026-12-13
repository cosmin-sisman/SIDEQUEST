// Event hub: Aurora (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqEventD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", "--h": "978px" } as CSSProperties}>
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
          <A to="SqQuestsD" className="dnav">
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
          <A to="SqEventD" className="dnav on">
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
              <h1 className="dsp f32">{"Aurora"}</h1>
              <span className="mut f14">{"Event mode is on. Quests follow where you are."}</span>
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
                <div className="ph" style={{ height: "300px" }}>
                  <img src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="A festival on the lake shore in the evening" style={{ objectPosition: "center 72%" }} />
                  <div className="scr" />
                  <div className="rw g8" style={{ position: "absolute", left: "24px", top: "20px" }}>
                    <span className="cp glass">{"Chapter 2, day 2 of 3"}</span>
                    <span className="cp glass">
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="8" r="3.5" />
                        <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
                      </svg>
                      {"14,200 here now"}
                    </span>
                  </div>
                  <div className="col g6" style={{ position: "absolute", left: "28px", bottom: "22px" }}>
                    <h1 className="dsp f96">{"Aurora"}</h1>
                    <span className="f16" style={{ color: "#d9d4ee" }}>{"On the lake shore, 9 to 11 July"}</span>
                  </div>
                </div>
                <div className="gr c2" style={{ gap: "16px" }}>
                  <A to="SqPAudioD" className="ph" style={{ height: "240px" }}>
                    <img src="/full/6bb9691d570bf979febfff993d731286.jpg" alt="A small festival stage at sunset" />
                    <div className="scr" />
                    <span className="cp lime" style={{ position: "absolute", left: "14px", top: "14px" }}>
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                      </svg>
                      {"Picked for you, now"}
                    </span>
                    <span className="cp glass mono" style={{ position: "absolute", right: "14px", top: "14px" }}>{"+80 XP"}</span>
                    <div className="col g8" style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px" }}>
                      <h2 className="dsp f32">{"Catch Luna Vale at the Small Stage"}</h2>
                      <div className="rw g8">
                        <span className="cp glass" style={{ color: "#3ddc84" }}>
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="4" />
                          </svg>
                          {"Space in the crowd"}
                        </span>
                        <span className="cp glass">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="13" cy="4" r="2" />
                            <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                          </svg>
                          {"4 min"}
                        </span>
                        <span className="cp glass">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                          </svg>
                          {"2x XP"}
                        </span>
                      </div>
                    </div>
                  </A>
                  <div className="col g12">
                    <A to="SqPLiveD" className="card vio rw g12" style={{ padding: "14px 16px" }}>
                      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#100c24", color: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b f16">{"Live moment at 23:00"}</span>
                        <span className="f13 sb">{"Lumen goes dark for 60 seconds. Be there."}</span>
                      </span>
                      <span className="mono f16">{"01:16:22"}</span>
                    </A>
                    <div className="gr c4" style={{ gap: "10px" }}>
                      <A to="SqScheduleD" className="card col ac g8" style={{ padding: "14px 6px", borderRadius: "18px" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4cd3ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                        </svg>
                        <span className="f13 sb">{"Schedule"}</span>
                      </A>
                      <A to="SqMapD" className="card col ac g8" style={{ padding: "14px 6px", borderRadius: "18px" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" />
                        </svg>
                        <span className="f13 sb">{"Map"}</span>
                      </A>
                      <A to="SqWalletD" className="card col ac g8" style={{ padding: "14px 6px", borderRadius: "18px" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffc83a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 7h16v12H3zM3 7l12-3v3M15 13h3" />
                        </svg>
                        <span className="f13 sb">{"Wallet"}</span>
                      </A>
                      <A to="SqFriendsD" className="card col ac g8" style={{ padding: "14px 6px", borderRadius: "18px" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff5b3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="9" cy="8" r="3.5" />
                          <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
                        </svg>
                        <span className="f13 sb">{"Friends"}</span>
                      </A>
                    </div>
                  </div>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">{"Quests here"}</h2>
                    </div>
                  </div>
                  <div className="gr c3">
                    <A to="SqQuestChainD" className="ph" style={{ height: "200px", borderRadius: "22px" }}>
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
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"Step 1 of 4. 212 of 300 cans left"}</span>
                        <div style={{ marginTop: "2px" }}>
                          <div className="pb" style={{ height: "5px", background: "rgba(247,243,234,.22)" }}>
                            <i style={{ width: "25%", background: "#d4ff3a" }} />
                          </div>
                        </div>
                      </div>
                    </A>
                    <A to="SqQuestChainD" className="ph" style={{ height: "200px", borderRadius: "22px" }}>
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
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"Step 2 of 5. Live moment at 23:00"}</span>
                        <div style={{ marginTop: "2px" }}>
                          <div className="pb" style={{ height: "5px", background: "rgba(247,243,234,.22)" }}>
                            <i style={{ width: "40%", background: "#d4ff3a" }} />
                          </div>
                        </div>
                      </div>
                    </A>
                    <A to="SqQuestCollectionD" className="ph" style={{ height: "200px", borderRadius: "22px" }}>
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
                        <span className="f13" style={{ color: "#d9d4ee" }}>{"2 of 6 stages tapped"}</span>
                        <div style={{ marginTop: "2px" }}>
                          <div className="pb" style={{ height: "5px", background: "rgba(247,243,234,.22)" }}>
                            <i style={{ width: "33%", background: "#d4ff3a" }} />
                          </div>
                        </div>
                      </div>
                    </A>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card" style={{ padding: "16px 18px 8px" }}>
                  <div className="rw jb">
                    <span className="b f16">{"On now"}</span>
                    <A to="SqScheduleD" className="sb f14 lime rw g4">
                      {"Schedule"}
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </A>
                  </div>
                  <div className="rw g12" style={{ padding: "10px 0" }}>
                    <img className="th" src="/full/e01756abdc9db142b2eb2148fd27e6a7.jpg" alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectPosition: "center" }} />
                    <span className="col f1">
                      <span className="b f14">{"Luna Vale"}</span>
                      <span className="mut f12">{"Small Stage, until 22:15"}</span>
                    </span>
                    <span className="cp sm ok">{"Space"}</span>
                  </div>
                  <div className="rw g12" style={{ padding: "10px 0" }}>
                    <img className="th" src="/full/2a010a6c5f7820f47739543b8b26c31a.jpg" alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectPosition: "center" }} />
                    <span className="col f1">
                      <span className="b f14">{"Mono Fjord"}</span>
                      <span className="mut f12">{"Forest Stage, until 23:00"}</span>
                    </span>
                    <span className="cp sm busy">{"Busy"}</span>
                  </div>
                  <div className="rw g12" style={{ padding: "10px 0" }}>
                    <img className="th" src="/full/42e6d6e87e7a855e5f9107a6c72809e3.jpg" alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectPosition: "center" }} />
                    <span className="col f1">
                      <span className="b f14">{"Ilinca Rae"}</span>
                      <span className="mut f12">{"Main Stage, from 22:30"}</span>
                    </span>
                    <span className="cp sm bad">{"Full"}</span>
                  </div>
                </div>
                <div className="card" style={{ padding: "16px 18px 8px" }}>
                  <div className="rw jb" style={{ marginBottom: "4px" }}>
                    <span className="b f16">{"Your friends here"}</span>
                    <span className="mut f13">{"3 of 4"}</span>
                  </div>
                  <div className="rw g12" style={{ padding: "10px 0" }}>
                    <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#4cd3ff", fontSize: "14px" }}>{"I"}</span>
                    <span className="col f1">
                      <span className="f14">
                        <span className="b">{"Ioana"}</span>
                        {" is at the Small Stage"}
                      </span>
                      <span className="mut f12">{"now"}</span>
                    </span>
                  </div>
                  <div className="rw g12" style={{ padding: "10px 0" }}>
                    <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ffc83a", fontSize: "14px" }}>{"V"}</span>
                    <span className="col f1">
                      <span className="f14">
                        <span className="b">{"Vlad"}</span>
                        {" is in the food court"}
                      </span>
                      <span className="mut f12">{"5 min ago"}</span>
                    </span>
                  </div>
                  <div className="rw g12" style={{ padding: "10px 0" }}>
                    <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ff5b3a", fontSize: "14px" }}>{"M"}</span>
                    <span className="col f1">
                      <span className="f14">
                        <span className="b">{"Matei"}</span>
                        {" is on his way"}
                      </span>
                      <span className="mut f12">{"arrives 22:00"}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
