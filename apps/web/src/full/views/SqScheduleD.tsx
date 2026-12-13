// Schedule (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqScheduleD() {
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
            <A to="SqEventD" className="ib" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </A>
            <div className="col f1">
              <h1 className="dsp f32">{"Schedule"}</h1>
              <span className="mut f14">{"Saturday 10 July. Every set has a quest."}</span>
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
            <div className="rw jb">
              <div className="sg">
                <span className="">{"Fri 9"}</span>
                <span className="on">{"Sat 10"}</span>
                <span className="">{"Sun 11"}</span>
              </div>
              <div className="rw g8">
                <span className="cp sur lg">
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                  </svg>
                  {"Saved only"}
                </span>
                <span className="cp on lg">
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                  </svg>
                  {"With a quest"}
                </span>
              </div>
            </div>
            <div className="gr c4" style={{ gap: "14px", alignItems: "start" }}>
              <div className="col g10">
                <span className="b f14">{"Main Stage"}</span>
                <div className="ph" style={{ height: "150px", borderRadius: "18px" }}>
                  <img src="/full/42e6d6e87e7a855e5f9107a6c72809e3.jpg" alt="A singer on stage in coral light" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>{"22:30"}</span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="#ff5b3a" stroke="#ff5b3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">{"Ilinca Rae"}</span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>{"Pop"}</span>
                      <span className="mono lime">{"+100 XP"}</span>
                    </span>
                  </div>
                </div>
                <div className="ph" style={{ height: "170px", borderRadius: "18px" }}>
                  <img src="/full/5c18b59d7037565d226a890512a7f3ce.jpg" alt="Friends dancing in the crowd" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>{"23:45"}</span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">{"Soft Thunder"}</span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>{"Electronic"}</span>
                      <span className="mono lime">{"+120 XP"}</span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="col g10">
                <span className="b f14">{"Small Stage"}</span>
                <div className="ph" style={{ height: "130px", borderRadius: "18px" }}>
                  <img src="/full/42e6d6e87e7a855e5f9107a6c72809e3.jpg" alt="A singer on stage in coral light" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>{"19:45"}</span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">{"Tides of June"}</span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>{"Dream pop"}</span>
                      <span className="mono lime">{"+80 XP"}</span>
                    </span>
                  </div>
                </div>
                <div className="ph" style={{ height: "150px", borderRadius: "18px" }}>
                  <img src="/full/e01756abdc9db142b2eb2148fd27e6a7.jpg" alt="An artist with a guitar on a small stage" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>{"21:30"}</span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="#ff5b3a" stroke="#ff5b3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">{"Luna Vale"}</span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>{"Indie folk"}</span>
                      <span className="mono lime">{"+80 XP"}</span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="col g10">
                <span className="b f14">{"Forest Stage"}</span>
                <div className="ph" style={{ height: "190px", borderRadius: "18px" }}>
                  <img src="/full/2a010a6c5f7820f47739543b8b26c31a.jpg" alt="A DJ behind the decks, backlit in violet" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>{"21:45"}</span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">{"Mono Fjord"}</span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>{"House"}</span>
                      <span className="mono lime">{"+60 XP"}</span>
                    </span>
                  </div>
                </div>
                <div className="ph" style={{ height: "150px", borderRadius: "18px" }}>
                  <img src="/full/2a010a6c5f7820f47739543b8b26c31a.jpg" alt="A DJ behind the decks, backlit in violet" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>{"23:30"}</span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">{"Nightbus Radio"}</span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>{"Techno"}</span>
                      <span className="mono lime">{"+60 XP"}</span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="col g10">
                <span className="b f14">{"Lake Stage and Lumen"}</span>
                <div className="ph" style={{ height: "150px", borderRadius: "18px" }}>
                  <img src="/full/e01756abdc9db142b2eb2148fd27e6a7.jpg" alt="An artist with a guitar on a small stage" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>{"22:30"}</span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">{"Kino Sol"}</span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>{"Soul"}</span>
                      <span className="mono lime">{"+80 XP"}</span>
                    </span>
                  </div>
                </div>
                <div className="ph" style={{ height: "130px", borderRadius: "18px" }}>
                  <img src="/full/235719d3ae24b5b504b9c522c182c54a.jpg" alt="A tunnel of glowing light tubes at night" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>{"23:00"}</span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="#ff5b3a" stroke="#ff5b3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">{"Lumen goes dark"}</span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>{"Live moment"}</span>
                      <span className="mono lime">{"+150 XP"}</span>
                    </span>
                  </div>
                </div>
                <div className="ph" style={{ height: "150px", borderRadius: "18px" }}>
                  <img src="/full/e41a2f1003915d09d5e4fbff5794078d.jpg" alt="Confetti and fireworks above the main stage" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>{"00:30"}</span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">{"Closing fireworks"}</span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>{"Finale"}</span>
                      <span className="mono lime">{"+100 XP"}</span>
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
