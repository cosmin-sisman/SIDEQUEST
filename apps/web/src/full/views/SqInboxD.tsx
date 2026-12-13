// Inbox (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqInboxD() {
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
          <A to="SqTodayD" className="dnav on">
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
            <A to="SqTodayD" className="ib" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </A>
            <div className="col f1">
              <h1 className="dsp f32">{"Inbox"}</h1>
              <span className="mut f14">{"3 new"}</span>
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
                <div className="col g10">
                  <div className="rw jb">
                    <span className="lab">{"New"}</span>
                    <span className="sb f13 lime">{"Mark all as read"}</span>
                  </div>
                  <div className="card">
                    <A to="SqPLiveD" className="lr">
                      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#d4ff3a", color: "#100c24" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                        </svg>
                      </span>
                      <span className="col f1 g2">
                        <span className="b">{"Live moment in 10 minutes"}</span>
                        <span className="mut f13">{"Lumen goes dark at 23:00. You are 4 minutes away."}</span>
                        <span className="dim f12">{"now"}</span>
                      </span>
                      <span style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#d4ff3a", flexShrink: "0" }} />
                    </A>
                    <A to="SqSuccessD" className="lr">
                      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#3ddc84", color: "#100c24" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <span className="col f1 g2">
                        <span className="b">{"Your photo was approved"}</span>
                        <span className="mut f13">{"The Blue Heron mural counts. +50 XP, +30 points."}</span>
                        <span className="dim f12">{"18 min ago"}</span>
                      </span>
                      <span style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#d4ff3a", flexShrink: "0" }} />
                    </A>
                    <A to="SqQuestTeamD" className="lr">
                      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#4cd3ff", color: "#100c24" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="9" cy="8" r="3.5" />
                          <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
                        </svg>
                      </span>
                      <span className="col f1 g2">
                        <span className="b">{"Vlad wants to team up"}</span>
                        <span className="mut f13">{"Join his team for Floralia Spring."}</span>
                        <span className="dim f12">{"1 h ago"}</span>
                      </span>
                      <span style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#d4ff3a", flexShrink: "0" }} />
                    </A>
                  </div>
                </div>
                <div className="col g10">
                  <span className="lab">{"Earlier"}</span>
                  <div className="card">
                    <A to="SqPrizeD" className="lr">
                      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#ffc83a", color: "#100c24" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                        </svg>
                      </span>
                      <span className="col f1 g2">
                        <span className="b">{"Your free espresso expires tomorrow"}</span>
                        <span className="mut f13">{"Show the code at Măr Café before 20:00."}</span>{/* english-check: allow — a proper name keeps its Romanian spelling */}
                        <span className="dim f12">{"3 h ago"}</span>
                      </span>
                    </A>
                    <A to="SqSeasonD" className="lr">
                      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#8c6bff", color: "#100c24" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
                        </svg>
                      </span>
                      <span className="col f1 g2">
                        <span className="b">{"Season tier 2 unlocked"}</span>
                        <span className="mut f13">{"Aurora Summer. Your reward is in the wallet."}</span>
                        <span className="dim f12">{"yesterday"}</span>
                      </span>
                    </A>
                    <A to="SqQuestsD" className="lr">
                      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#ff5b3a", color: "#100c24" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M15.500 8.500l-2 5-5 2 2-5z" />
                        </svg>
                      </span>
                      <span className="col f1 g2">
                        <span className="b">{"New weekly quests"}</span>
                        <span className="mut f13">{"Three new quests, until Sunday."}</span>
                        <span className="dim f12">{"Monday"}</span>
                      </span>
                    </A>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card" style={{ padding: "18px" }}>
                  <div className="rw jb">
                    <span className="b f16">{"What reaches you"}</span>
                    <A to="SqNotifsD" className="sb f14 lime rw g4">
                      {"All settings"}
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </A>
                  </div>
                  <div className="col g14" style={{ marginTop: "14px" }}>
                    <div className="rw jb">
                      <span className="col">
                        <span className="sb f14">{"Live moments and drops"}</span>
                        <span className="mut f12">{"Time-critical, near you"}</span>
                      </span>
                      <span className="tg on" role="switch" aria-checked="true">
                        <i />
                      </span>
                    </div>
                    <div className="rw jb">
                      <span className="col">
                        <span className="sb f14">{"Friends"}</span>
                        <span className="mut f12">{"Invites and team quests"}</span>
                      </span>
                      <span className="tg on" role="switch" aria-checked="true">
                        <i />
                      </span>
                    </div>
                    <div className="rw jb">
                      <span className="col">
                        <span className="sb f14">{"Rewards"}</span>
                        <span className="mut f12">{"Approved proofs and expiring prizes"}</span>
                      </span>
                      <span className="tg on" role="switch" aria-checked="true">
                        <i />
                      </span>
                    </div>
                    <div className="rw jb">
                      <span className="col">
                        <span className="sb f14">{"New quests"}</span>
                        <span className="mut f12">{"Daily and weekly"}</span>
                      </span>
                      <span className="tg" role="switch" aria-checked="false">
                        <i />
                      </span>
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
