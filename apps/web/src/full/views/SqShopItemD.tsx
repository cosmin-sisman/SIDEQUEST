// Shop item (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqShopItemD() {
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
          <A to="SqWalletD" className="dnav on">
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
            <A to="SqShopD" className="ib" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </A>
            <div className="col f1">
              <h1 className="dsp f32">{"Shop"}</h1>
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
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "36px", alignItems: "start" }}>
              <div className="ph" style={{ height: "560px" }}>
                <img src="/full/2fbc80903338b6710bf74943e92a5fc0.jpg" alt="A slim drink can with a wavy pattern" style={{ objectPosition: "center" }} />
              </div>
              <div className="col g20">
                <div className="col g14">
                  <div className="col g6">
                    <span className="mut f14">{"Drinks, by Brisa"}</span>
                    <h1 className="dsp f48">{"Brisa collectible can"}</h1>
                    <p className="mut f16">{"A limited can made for Aurora Summer. Cold when you pick it up, yours to keep."}</p>
                  </div>
                  <div className="rw g10">
                    <span className="cp lg lime mono">{"250 pts"}</span>
                    <span className="cp lg">
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
                      </svg>
                      {"212 left"}
                    </span>
                  </div>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">{"Pick up at the Brisa stand"}</span>
                        <span className="mut f13">{"At Aurora, next to the Small Stage"}</span>
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7v5l3 2" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">{"Held for you until Sunday, 23:00"}</span>
                        <span className="mut f13">{"Not picked up by then? The points come back."}</span>
                      </span>
                    </div>
                  </div>
                  <div className="card" style={{ padding: "16px" }}>
                    <div className="rw jb f14">
                      <span className="mut">{"You have"}</span>
                      <span className="mono">{"640 pts"}</span>
                    </div>
                    <div className="rw jb f14" style={{ marginTop: "8px" }}>
                      <span className="mut">{"This costs"}</span>
                      <span className="mono coral">{"-250 pts"}</span>
                    </div>
                    <div className="hr" style={{ margin: "12px 0" }} />
                    <div className="rw jb">
                      <span className="b">{"Left after"}</span>
                      <span className="mono lime f17">{"390 pts"}</span>
                    </div>
                  </div>
                </div>
                <div className="rw">
                  <A to="SqPrizeD" className="bt grow">{"Get it for 250 points"}</A>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
