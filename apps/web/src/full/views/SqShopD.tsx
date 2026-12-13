// Shop (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqShopD() {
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
            <A to="SqWalletD" className="ib" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </A>
            <div className="col f1">
              <h1 className="dsp f32">{"Shop"}</h1>
              <span className="mut f14">{"Spend points on things you can hold"}</span>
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
                <div className="rw g8" style={{ overflow: "hidden" }}>
                  <span className="cp lg on">{"All"}</span>
                  <span className="cp lg sur">{"Merch"}</span>
                  <span className="cp lg sur">{"Drinks"}</span>
                  <span className="cp lg sur">{"At Aurora"}</span>
                  <span className="cp lg sur">{"Boosts"}</span>
                </div>
                <div className="gr c3" style={{ gap: "16px" }}>
                  <A to="SqShopItemD" className="card hid col" style={{ borderRadius: "20px" }}>
                    <div className="ph" style={{ height: "190px", borderRadius: "0" }}>
                      <img src="/full/390a11df8269f13f352fd0c001be112d.jpg" alt="A plain canvas tote bag" style={{ objectPosition: "center" }} />
                    </div>
                    <span className="col g6" style={{ padding: "12px 14px 14px" }}>
                      <span className="b">{"Nord tote bag"}</span>
                      <span className="rw jb">
                        <span className="mono lime f15 nw">{"400 pts"}</span>
                        <span className="mut f12">{"38 left"}</span>
                      </span>
                    </span>
                  </A>
                  <A to="SqShopItemD" className="card hid col" style={{ borderRadius: "20px" }}>
                    <div className="ph" style={{ height: "190px", borderRadius: "0" }}>
                      <img src="/full/738bb30b300657fb58335e4b67117671.jpg" alt="A plain black t-shirt, folded" style={{ objectPosition: "center" }} />
                    </div>
                    <span className="col g6" style={{ padding: "12px 14px 14px" }}>
                      <span className="b">{"Nord t-shirt"}</span>
                      <span className="rw jb">
                        <span className="mono mut f15 nw">{"900 pts"}</span>
                        <span className="mut f12">{"12 left"}</span>
                      </span>
                    </span>
                  </A>
                  <A to="SqShopItemD" className="card hid col" style={{ borderRadius: "20px" }}>
                    <div className="ph" style={{ height: "190px", borderRadius: "0" }}>
                      <img src="/full/2fbc80903338b6710bf74943e92a5fc0.jpg" alt="A slim drink can with a wavy pattern" style={{ objectPosition: "center" }} />
                    </div>
                    <span className="col g6" style={{ padding: "12px 14px 14px" }}>
                      <span className="b">{"Brisa collectible can"}</span>
                      <span className="rw jb">
                        <span className="mono lime f15 nw">{"250 pts"}</span>
                        <span className="mut f12">{"212 left"}</span>
                      </span>
                    </span>
                  </A>
                  <A to="SqShopItemD" className="card hid col" style={{ borderRadius: "20px" }}>
                    <div className="ph" style={{ height: "190px", borderRadius: "0" }}>
                      <img src="/full/3b1a27174a2569dfe126f11d11e296b3.jpg" alt="A winter night market with string lights and snow" style={{ objectPosition: "center" }} />
                    </div>
                    <span className="col g6" style={{ padding: "12px 14px 14px" }}>
                      <span className="b">{"Streak freeze"}</span>
                      <span className="rw jb">
                        <span className="mono lime f15 nw">{"150 pts"}</span>
                        <span className="mut f12">{"Covers one missed day"}</span>
                      </span>
                    </span>
                  </A>
                  <A to="SqShopItemD" className="card hid col" style={{ borderRadius: "20px" }}>
                    <div className="ph" style={{ height: "190px", borderRadius: "0" }}>
                      <img src="/full/b82bf6932c9405188e46d604117de882.jpg" alt="A tray of street food passed over a counter" style={{ objectPosition: "center" }} />
                    </div>
                    <span className="col g6" style={{ padding: "12px 14px 14px" }}>
                      <span className="b">{"Skip the food queue"}</span>
                      <span className="rw jb">
                        <span className="mono lime f15 nw">{"300 pts"}</span>
                        <span className="mut f12">{"Once, any stall"}</span>
                      </span>
                    </span>
                  </A>
                  <A to="SqShopItemD" className="card hid col" style={{ borderRadius: "20px" }}>
                    <div className="ph" style={{ height: "190px", borderRadius: "0" }}>
                      <img src="/full/e41a2f1003915d09d5e4fbff5794078d.jpg" alt="Confetti and fireworks above the main stage" style={{ objectPosition: "center" }} />
                      <span className="cp glass" style={{ position: "absolute", left: "10px", top: "10px" }}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                        </svg>
                        {"Gold level"}
                      </span>
                    </div>
                    <span className="col g6" style={{ padding: "12px 14px 14px" }}>
                      <span className="b">{"Front-of-stage, one set"}</span>
                      <span className="rw jb">
                        <span className="mono mut f15 nw">{"1,500 pts"}</span>
                        <span className="mut f12">{"20 a night"}</span>
                      </span>
                    </span>
                  </A>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card lime rw g16" style={{ padding: "18px" }}>
                  <span className="col f1 g2">
                    <span className="f13 sb">{"Points to spend"}</span>
                    <span className="mono f56" style={{ lineHeight: "1" }}>{"640"}</span>
                  </span>
                  <span className="col ae g8">
                    <A to="SqShopD" className="bt dark sm">{"Open the shop"}</A>
                    <A to="SqHistoryD" className="f13 sb u">{"History"}</A>
                  </span>
                </div>
                <div className="card" style={{ padding: "18px" }}>
                  <span className="b f16">{"How points work"}</span>
                  <div className="col g10" style={{ marginTop: "12px" }}>
                    <div className="rw g10 as f14">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7.500l1.300 3 3.200.300-2.400 2.200.700 3.200-2.800-1.700-2.800 1.700.700-3.200-2.400-2.200 3.200-.300z" />
                      </svg>
                      <span className="f1 mut">{"Every quest pays points and XP. Points are for spending."}</span>
                    </div>
                    <div className="rw g10 as f14">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                      </svg>
                      <span className="f1 mut">{"Some items need a level. Spending never lowers your level."}</span>
                    </div>
                    <div className="rw g10 as f14">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
                      </svg>
                      <span className="f1 mut">{"Stock is limited. An item is yours when you see the ticket."}</span>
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
