// Weekly quest (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqQuestWeeklyD() {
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
            <A to="SqQuestsD" className="ib" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </A>
            <div className="col f1">
              <h1 className="dsp f32">{"Weekly quest"}</h1>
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
                <div className="ph" style={{ height: "340px" }}>
                  <img src="/full/0a249733c62124dc2cb38eea6ecbf6ef.jpg" alt="Two runners on a lakeside path at sunrise" style={{ objectPosition: "center" }} />
                  <div className="scr full" />
                  <div className="abs" style={{ left: "28px", right: "28px", bottom: "24px" }}>
                    <div className="col g8">
                      <div className="rw g8">
                        <span className="cp ">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#4cd3ff", display: "block" }} />
                          {"Weekly"}
                        </span>
                        <span className="cp">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" />
                          </svg>
                          {"3 days left"}
                        </span>
                        <span className="cp">{"by Nord"}</span>
                      </div>
                      <h1 className="dsp f48">{"10 km with Nord"}</h1>
                      <p className="mut f16">{"Run or walk 10 km before Sunday night. Any route counts."}</p>
                    </div>
                  </div>
                  <span className="cp lime mono" style={{ position: "absolute", right: "20px", top: "20px", fontSize: "16px", padding: "9px 14px" }}>{"+120 XP"}</span>
                </div>
                <div className="gr c2" style={{ gap: "24px" }}>
                  <div className="col g12">
                    <div className="rw jb" style={{ alignItems: "flex-end" }}>
                      <div className="col g2">
                        <h2 className="dsp f22">{"Your week"}</h2>
                      </div>
                    </div>
                    <div className="card" style={{ padding: "16px" }}>
                      <div className="rw g16">
                        <span className="rel" style={{ width: "112px", height: "112px", display: "block", flexShrink: "0" }}>
                          <svg aria-hidden="true" width="112" height="112">
                            <circle cx="56.0" cy="56.0" r="50.0" fill="none" stroke="#262050" strokeWidth="12" />
                            <circle cx="56.0" cy="56.0" r="50.0" fill="none" stroke="#d4ff3a" strokeWidth="12" strokeLinecap="round" strokeDasharray="201.1 314.2" transform="rotate(-90 56.0 56.0)" />
                          </svg>
                          <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                            <span className="mono f24">{"6.4"}</span>
                            <span className="mut f12">{"of 10 km"}</span>
                          </span>
                        </span>
                        <div className="col f1 g6">
                          <span className="b f16">{"3.6 km to go"}</span>
                          <span className="mut f13">{"About 25 minutes of running, or one long walk home."}</span>
                          <span className="cp ok" style={{ alignSelf: "flex-start" }}>
                            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12.5l4.5 4.5L19 7.5" />
                            </svg>
                            {"Tracker connected"}
                          </span>
                        </div>
                      </div>
                      <div style={{ marginTop: "8px" }}>
                        <svg role="img" aria-label="Bar chart" viewBox="0 0 320 110" style={{ width: "100%", height: "auto" }}>
                          <rect x="8.0" y="30.6" width="29.7" height="57.4" rx="6.0" fill="#8c6bff" />
                          <text x="22.9" y="105" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"M"}</text>
                          <rect x="53.7" y="88.0" width="29.7" height="0.0" rx="6.0" fill="#8c6bff" />
                          <text x="68.6" y="105" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"T"}</text>
                          <rect x="99.4" y="6.0" width="29.7" height="82.0" rx="6.0" fill="#8c6bff" />
                          <text x="114.3" y="105" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"W"}</text>
                          <rect x="145.1" y="52.5" width="29.7" height="35.5" rx="6.0" fill="#8c6bff" />
                          <text x="160.0" y="105" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"T"}</text>
                          <rect x="190.9" y="88.0" width="29.7" height="0.0" rx="6.0" fill="#d4ff3a" />
                          <text x="205.7" y="105" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"F"}</text>
                          <rect x="236.6" y="88.0" width="29.7" height="0.0" rx="6.0" fill="#8c6bff" />
                          <text x="251.4" y="105" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"S"}</text>
                          <rect x="282.3" y="88.0" width="29.7" height="0.0" rx="6.0" fill="#8c6bff" />
                          <text x="297.1" y="105" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"S"}</text>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="col g12">
                    <div className="rw jb" style={{ alignItems: "flex-end" }}>
                      <div className="col g2">
                        <h2 className="dsp f22">{"What you get"}</h2>
                      </div>
                    </div>
                    <div className="card" style={{ padding: "12px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div className="rw g10">
                        <div className="f1 col g2" style={{ padding: "14px 16px", borderRadius: "16px", background: "#262050" }}>
                          <span className="mono lime f24">{"+120"}</span>
                          <span className="mut f12">{"XP, for your level"}</span>
                        </div>
                        <div className="f1 col g2" style={{ padding: "14px 16px", borderRadius: "16px", background: "#262050" }}>
                          <span className="mono sun f24">{"+80"}</span>
                          <span className="mut f12">{"points, for the shop"}</span>
                        </div>
                      </div>
                      <div className="rw g12" style={{ padding: "4px 6px 6px" }}>
                        <img className="th" src="/full/738bb30b300657fb58335e4b67117671.jpg" alt="" style={{ width: "52px", height: "52px", borderRadius: "14px", objectPosition: "center" }} />
                        <span className="col f1">
                          <span className="b">{"15% off at Nord"}</span>
                          <span className="mut f13">{"One voucher, valid 14 days"}</span>
                        </span>
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffc83a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                        </svg>
                      </div>
                    </div>
                    <div className="col g8">
                      <div className="rw g10 f13 mut as">
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 11v6M12 7.500v.5" />
                        </svg>
                        <span className="f1">{"Distance comes from your activity tracker. Manual entries and vehicle speeds are ignored."}</span>
                      </div>
                      <div className="rw g10 f13 mut as">
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 11v6M12 7.500v.5" />
                        </svg>
                        <span className="f1">{"No tracker? Walk the Lakeside loop and check in at the three posts instead."}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="col g10">
                  <A to="SqPMoveD" className="bt full">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="13" cy="4" r="2" />
                      <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                    </svg>
                    {"See my activity"}
                  </A>
                  <button type="button" className="bt full sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 11a8 8 0 0 0-14.500-4.500L4 8M4 4v4h4M4 13a8 8 0 0 0 14.500 4.500L20 16M20 20v-4h-4" />
                    </svg>
                    {"Sync now"}
                  </button>
                </div>
                <div className="card" style={{ padding: "16px" }}>
                  <span className="b f16">{"Friends on this quest"}</span>
                  <div className="rw g12" style={{ paddingTop: "12px" }}>
                    <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ff5b3a", fontSize: "14px" }}>{"M"}</span>
                    <span className="col f1 g4">
                      <span className="rw jb f14">
                        <span className="sb">{"Matei"}</span>
                        <span className="mono lime f13">{"10.0 km, done"}</span>
                      </span>
                      <div className="pb" style={{ height: "6px", background: "#262050" }}>
                        <i style={{ width: "100%", background: "#d4ff3a" }} />
                      </div>
                    </span>
                  </div>
                  <div className="rw g12" style={{ paddingTop: "12px" }}>
                    <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#d4ff3a", fontSize: "14px" }}>{"A"}</span>
                    <span className="col f1 g4">
                      <span className="rw jb f14">
                        <span className="sb">{"You"}</span>
                        <span className="mono mut f13">{"6.4 km"}</span>
                      </span>
                      <div className="pb" style={{ height: "6px", background: "#262050" }}>
                        <i style={{ width: "64%", background: "#8c6bff" }} />
                      </div>
                    </span>
                  </div>
                  <div className="rw g12" style={{ paddingTop: "12px" }}>
                    <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ffc83a", fontSize: "14px" }}>{"V"}</span>
                    <span className="col f1 g4">
                      <span className="rw jb f14">
                        <span className="sb">{"Vlad"}</span>
                        <span className="mono mut f13">{"5.2 km"}</span>
                      </span>
                      <div className="pb" style={{ height: "6px", background: "#262050" }}>
                        <i style={{ width: "52%", background: "#8c6bff" }} />
                      </div>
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
