// Season pass (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqSeasonD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", "--h": "900px" } as CSSProperties}>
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
          <A to="SqSeasonD" className="dnav on">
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
              <h1 className="dsp f32">{"Your season"}</h1>
              <span className="mut f14">{"Season XP resets every three months. Your level never does."}</span>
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
                <div className="gr c2" style={{ gap: "16px" }}>
                  <A to="SqLevelsD" className="card vio col g12" style={{ padding: "18px", position: "relative", overflow: "hidden" }}>
                    <span className="f13 sb">{"Aurora Summer, June to August"}</span>
                    <div className="rw jb ae">
                      <span className="dsp f56">{"Tier 2"}</span>
                      <span className="mono f20">{"1,340 XP"}</span>
                    </div>
                    <div className="pb" style={{ height: "10px", background: "rgba(16,12,36,.16)" }}>
                      <i style={{ width: "14%", background: "#100c24" }} />
                    </div>
                    <div className="rw jb f13 sb">
                      <span>{"Tier 3 at 2,200"}</span>
                      <span>{"47 days left"}</span>
                    </div>
                  </A>
                  <div className="col g12">
                    <div className="card" style={{ padding: "14px 16px" }}>
                      <div className="rw g12">
                        <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3" />
                          </svg>
                        </span>
                        <span className="col f1">
                          <span className="b">{"This season: live moments"}</span>
                          <span className="mut f13">{"Match the song at a stage and that quest pays double season XP."}</span>
                        </span>
                      </div>
                    </div>
                    <div className="card" style={{ padding: "14px 16px" }}>
                      <div className="rw g12">
                        <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#d4ff3a", fontSize: "16px" }}>{"A"}</span>
                        <span className="col f1">
                          <span className="b">{"You are 212th of 12,480"}</span>
                          <span className="mut f13">{"Top 2% this season. Ioana is 198th."}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">{"Chapters"}</h2>
                      <span className="mut f13">{"Each chapter is a place. The festival is one of them."}</span>
                    </div>
                  </div>
                  <div className="gr c3" style={{ gap: "10px" }}>
                    <div className="ph" style={{ height: "170px", borderRadius: "18px" }}>
                      <img src="/full/e9575a3c5d443b1db0065f1e03603cd6.jpg" alt="A flat white handed over the counter of a neighbourhood cafe" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span className="cp sm lime" style={{ position: "absolute", left: "8px", top: "8px" }}>{"Recap ready"}</span>
                      <span className="col" style={{ position: "absolute", left: "10px", right: "8px", bottom: "8px" }}>
                        <span className="f11" style={{ color: "#d9d4ee" }}>{"June"}</span>
                        <span className="dsp f17">{"Warm-up"}</span>
                      </span>
                    </div>
                    <div className="ph" style={{ height: "170px", borderRadius: "18px", boxShadow: "0 0 0 2px #d4ff3a" }}>
                      <img src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="A festival on the lake shore in the evening" style={{ objectPosition: "center 75%" }} />
                      <div className="scr" />
                      <span className="cp sm cream" style={{ position: "absolute", left: "8px", top: "8px" }}>{"Now"}</span>
                      <span className="col" style={{ position: "absolute", left: "10px", right: "8px", bottom: "8px" }}>
                        <span className="f11" style={{ color: "#d9d4ee" }}>{"July"}</span>
                        <span className="dsp f17">{"Aurora"}</span>
                      </span>
                    </div>
                    <div className="ph" style={{ height: "170px", borderRadius: "18px" }}>
                      <img src="/full/e41a2f1003915d09d5e4fbff5794078d.jpg" alt="Confetti and fireworks above the main stage" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                        </svg>
                        {"August"}
                      </span>
                      <span className="col" style={{ position: "absolute", left: "10px", right: "8px", bottom: "8px" }}>
                        <span className="f11" style={{ color: "#d9d4ee" }}>{"August"}</span>
                        <span className="dsp f17">{"Afterglow"}</span>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">{"Other seasons"}</h2>
                    </div>
                  </div>
                  <div className="gr c2">
                    <A to="SqQuestTeamD" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
                      <img className="th" src="/full/35a5529041035d0d7150d3ef3da71a12.jpg" alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
                      <span className="col f1">
                        <span className="b">{"Floralia Spring"}</span>
                        <span className="mut f13">{"Ended in May. You reached tier 3."}</span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </A>
                    <A to="SqStreakD" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
                      <img className="th" src="/full/3b1a27174a2569dfe126f11d11e296b3.jpg" alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
                      <span className="col f1">
                        <span className="b">{"Polar Winter"}</span>
                        <span className="mut f13">{"Opens on 1 December."}</span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </A>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="col g10">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">{"Tiers and rewards"}</h2>
                    </div>
                  </div>
                  <div className="card">
                    <div className="lr">
                      <span className="it mono f14" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#d4ff3a", color: "#100c24" }}>{"1"}</span>
                      <span className="col f1">
                        <span className="b">{"100 points"}</span>
                        <span className="mut f13">{"Tier 1, at 500 season XP"}</span>
                      </span>
                      <span className="cp sm ok">
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        {"Claimed"}
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it mono f14" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#d4ff3a", color: "#100c24" }}>{"2"}</span>
                      <span className="col f1">
                        <span className="b">{"A Brisa collectible can"}</span>
                        <span className="mut f13">{"Tier 2, at 1,200 season XP"}</span>
                      </span>
                      <span className="cp sm ok">
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        {"Claimed"}
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it mono f14" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#8c6bff", color: "#100c24" }}>{"3"}</span>
                      <span className="col f1">
                        <span className="b">{"A Nord t-shirt"}</span>
                        <span className="mut f13">{"Tier 3, at 2,200 season XP"}</span>
                      </span>
                      <span className="mono f13 lime">{"860 XP to go"}</span>
                    </div>
                    <div className="lr" style={{ opacity: ".6" }}>
                      <span className="it mono f14" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#262050", color: "#a9a3c9" }}>{"4"}</span>
                      <span className="col f1">
                        <span className="b">{"Front-of-stage access"}</span>
                        <span className="mut f13">{"Tier 4, at 3,500 season XP"}</span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                      </svg>
                    </div>
                    <div className="lr" style={{ opacity: ".6" }}>
                      <span className="it mono f14" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#262050", color: "#a9a3c9" }}>{"5"}</span>
                      <span className="col f1">
                        <span className="b">{"20% off next year's ticket"}</span>
                        <span className="mut f13">{"Tier 5, at 5,500 season XP"}</span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                      </svg>
                    </div>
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
