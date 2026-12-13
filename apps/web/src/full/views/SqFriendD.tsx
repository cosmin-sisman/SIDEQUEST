// Friend profile (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqFriendD() {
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
          <A to="SqFriendsD" className="dnav on">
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
            <A to="SqFriendsD" className="ib" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </A>
            <div className="col f1">
              <h1 className="dsp f32">{"Ioana"}</h1>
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
                  <span className="lab">{"You both did"}</span>
                  <A to="SqQuestCollectionD" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
                    <img className="th" src="/full/d46991bacc99889529115c308c554aa2.jpg" alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                    <span className="col f1 g6">
                      <span className="rw jb g8">
                        <span className="b el">{"City murals"}</span>
                      </span>
                      <span className="mut f13 el">{"Ioana is at 4 of 8, you are at 3"}</span>
                    </span>
                  </A>
                  <A to="SqSeasonD" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
                    <img className="th" src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                    <span className="col f1 g6">
                      <span className="rw jb g8">
                        <span className="b el">{"Aurora Summer"}</span>
                      </span>
                      <span className="mut f13 el">{"Ioana is 198th, you are 212th"}</span>
                    </span>
                  </A>
                </div>
                <div className="col g10">
                  <span className="lab">{"Badges"}</span>
                  <div className="rw g10">
                    <span className="it" style={{ width: "52px", height: "52px", borderRadius: "99px", background: "#ffc83a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="15" r="5" />
                        <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                      </svg>
                    </span>
                    <span className="it" style={{ width: "52px", height: "52px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                      </svg>
                    </span>
                    <span className="it" style={{ width: "52px", height: "52px", borderRadius: "99px", background: "#4cd3ff", color: "#100c24" }}>
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18V5l11-2v13" />
                        <circle cx="6" cy="18" r="3" />
                        <circle cx="17" cy="16" r="3" />
                      </svg>
                    </span>
                    <span className="it" style={{ width: "52px", height: "52px", borderRadius: "99px", background: "#ff5b3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="8" r="3.5" />
                        <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
                      </svg>
                    </span>
                    <span className="it" style={{ width: "52px", height: "52px", borderRadius: "99px", background: "#8c6bff", color: "#100c24" }}>
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="6" cy="18" r="2.500" />
                        <circle cx="18" cy="6" r="2.500" />
                        <path d="M8.500 18H14a3.500 3.500 0 0 0 0-7h-4a3.500 3.500 0 0 1 0-7h5.500" />
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="rw g10 f13 mut as">
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                  </svg>
                  <span className="f1">
                    {"Friends see a first name, a colour, the level and badges. Never your location outside an event."}
                  </span>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card" style={{ padding: "24px" }}>
                  <div className="col g16">
                    <div className="col ac g10 tc">
                      <span className="av" aria-hidden="true" style={{ width: "96px", height: "96px", background: "#4cd3ff", fontSize: "40px" }}>{"I"}</span>
                      <h1 className="dsp f36">{"Ioana"}</h1>
                      <div className="rw g8">
                        <span className="cp sun">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="15" r="5" />
                            <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                          </svg>
                          {"Gold"}
                        </span>
                        <span className="cp ok">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                          {"At Aurora now"}
                        </span>
                      </div>
                    </div>
                    <div className="gr c3" style={{ gap: "10px" }}>
                      <div className="card col ac" style={{ padding: "14px 6px", borderRadius: "18px" }}>
                        <span className="mono f24">{"48"}</span>
                        <span className="mut f12">{"quests"}</span>
                      </div>
                      <div className="card col ac" style={{ padding: "14px 6px", borderRadius: "18px" }}>
                        <span className="mono f24">{"12"}</span>
                        <span className="mut f12">{"day streak"}</span>
                      </div>
                      <div className="card col ac" style={{ padding: "14px 6px", borderRadius: "18px" }}>
                        <span className="mono f24">{"9"}</span>
                        <span className="mut f12">{"badges"}</span>
                      </div>
                    </div>
                    <A to="SqPFriendD" className="bt full">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                      </svg>
                      {"Challenge Ioana to a quest"}
                    </A>
                    <button type="button" className="bt full sec md">{"Remove friend"}</button>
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
