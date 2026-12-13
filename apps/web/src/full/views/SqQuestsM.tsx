// Quests (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqQuestsM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "1848px" } as CSSProperties}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f36">{"Quests"}</h1>
          <A to="SqSearchM" className="ib" aria-label="Search">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4.5 4.5" />
            </svg>
          </A>
        </div>
      </div>
      <div className="px" style={{ paddingTop: "16px" }}>
        <div style={{ marginRight: "-24px" }}>
          <div className="rw g8" style={{ overflow: "hidden" }}>
            <span className="cp lg on">{"All"}</span>
            <span className="cp lg sur">{"Daily"}</span>
            <span className="cp lg sur">{"Weekly"}</span>
            <span className="cp lg sur">{"Chains"}</span>
            <span className="cp lg sur">{"Collections"}</span>
            <span className="cp lg sur">{"Season"}</span>
          </div>
        </div>
      </div>
      <div className="px rw g8" style={{ paddingTop: "12px" }}>
        <span className="cp line">
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6h16M7 12h10M10 18h4" />
          </svg>
          {"Closest first"}
        </span>
        <span className="cp line">
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12" />
            <circle cx="16" cy="6" r="2" />
            <circle cx="8" cy="12" r="2" />
            <circle cx="18" cy="18" r="2" />
          </svg>
          {"Any proof"}
        </span>
        <span className="cp line">
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
          </svg>
          {"Has a prize"}
        </span>
      </div>
      <div className="px col g10" style={{ paddingTop: "22px" }}>
        <div className="rw jb" style={{ alignItems: "flex-end" }}>
          <div className="col g2">
            <h2 className="dsp f22">{"Daily"}</h2>
          </div>
          <span className="mut f13">{"3 today"}</span>
        </div>
        <A to="SqPAdaptiveM" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src="/full/d46991bacc99889529115c308c554aa2.jpg" alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1 g6">
            <span className="rw jb g8">
              <span className="b el">{"Something new on your way"}</span>
              <span className="mono lime f14 nw">{"+50 XP"}</span>
            </span>
            <span className="mut f13 el">{"Picked for you, 8 min walk"}</span>
          </span>
        </A>
        <A to="SqQuestDailyM" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src="/full/e9575a3c5d443b1db0065f1e03603cd6.jpg" alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1 g6">
            <span className="rw jb g8">
              <span className="b el">{"The code on the receipt"}</span>
              <span className="mono lime f14 nw">{"+30 XP"}</span>
            </span>
            <span className="mut f13 el">{"Măr Café, Cotroceni"}</span>{/* english-check: allow — a proper name keeps its Romanian spelling */}
          </span>
        </A>
        <A to="SqPQuizM" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src="/full/9366d4934098a04cfc546417eabe9dd5.jpg" alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1 g6">
            <span className="rw jb g8">
              <span className="b el">{"Three questions on the tram"}</span>
              <span className="mono lime f14 nw">{"+20 XP"}</span>
            </span>
            <span className="mut f13 el">{"3 questions, 15 seconds each"}</span>
          </span>
        </A>
      </div>
      <div className="px col g10" style={{ paddingTop: "24px" }}>
        <div className="rw jb" style={{ alignItems: "flex-end" }}>
          <div className="col g2">
            <h2 className="dsp f22">{"Weekly"}</h2>
          </div>
          <span className="mut f13">{"ends Sunday"}</span>
        </div>
        <A to="SqQuestWeeklyM" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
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
        <A to="SqPListenM" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src="/full/3f207a4573c13206b694f21cd8385e95.jpg" alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1 g6">
            <span className="rw jb g8">
              <span className="b el">{"Aurora playlist of the week"}</span>
              <span className="mono lime f14 nw">{"+100 XP"}</span>
            </span>
            <div className="pb" style={{ height: "6px", background: "#262050" }}>
              <i style={{ width: "63%", background: "#d4ff3a" }} />
            </div>
            <span className="mut f13 el">{"38 of 60 minutes"}</span>
          </span>
        </A>
        <A to="SqPFriendM" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src="/full/b64e5fd53015bf683f4a55f0914b254b.jpg" alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1 g6">
            <span className="rw jb g8">
              <span className="b el">{"Bring a friend for coffee"}</span>
              <span className="mono lime f14 nw">{"+150 XP"}</span>
            </span>
            <span className="mut f13 el">{"For you and for them"}</span>
          </span>
        </A>
      </div>
      <div className="px col g10" style={{ paddingTop: "24px" }}>
        <div className="rw jb" style={{ alignItems: "flex-end" }}>
          <div className="col g2">
            <h2 className="dsp f22">{"Chains"}</h2>
          </div>
          <span className="mut f13">{"steps in order, one big prize"}</span>
        </div>
        <A to="SqQuestChainM" className="ph" style={{ height: "150px", borderRadius: "22px" }}>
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
            <span className="f13" style={{ color: "#d9d4ee" }}>{"Step 2 of 4. Prize: front-of-stage access"}</span>
            <div style={{ marginTop: "2px" }}>
              <div className="pb" style={{ height: "5px", background: "rgba(247,243,234,.22)" }}>
                <i style={{ width: "50%", background: "#d4ff3a" }} />
              </div>
            </div>
          </div>
        </A>
        <div className="gr c2">
          <A to="SqQuestChainM" className="ph" style={{ height: "150px", borderRadius: "22px" }}>
            <img src="/full/235719d3ae24b5b504b9c522c182c54a.jpg" alt="A tunnel of glowing light tubes at night" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+300 XP"}</span>
            <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
              <h3 className="dsp f17">{"The light behind the stage"}</h3>
              <span className="f13" style={{ color: "#d9d4ee" }}>{"At Aurora"}</span>
            </div>
          </A>
          <A to="SqQuestChainM" className="ph" style={{ height: "150px", borderRadius: "22px" }}>
            <img src="/full/956a62b6bd3f14b4d1e88fe73083564d.jpg" alt="A cold lemonade at a festival stand" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{"+200 XP"}</span>
            <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
              <h3 className="dsp f17">{"Brisa's secret recipe"}</h3>
              <span className="f13" style={{ color: "#d9d4ee" }}>{"At Aurora"}</span>
            </div>
          </A>
        </div>
      </div>
      <div className="px col g10" style={{ paddingTop: "24px" }}>
        <div className="rw jb" style={{ alignItems: "flex-end" }}>
          <div className="col g2">
            <h2 className="dsp f22">{"Collections"}</h2>
          </div>
          <span className="mut f13">{"any order, badges at each tier"}</span>
        </div>
        <A to="SqQuestCollectionM" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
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
            <span className="mut f13 el">{"Tiers at 4, 6 and 8"}</span>
          </span>
        </A>
        <A to="SqQuestCollectionM" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src="/full/6bb9691d570bf979febfff993d731286.jpg" alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1 g6">
            <span className="rw jb g8">
              <span className="b el">{"Aurora stages"}</span>
              <span className="mono mut f14">{"0/6"}</span>
            </span>
            <div className="rw" style={{ gap: "5px" }}>
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
            </div>
            <span className="mut f13 el">{"Opens at Aurora"}</span>
          </span>
        </A>
        <A to="SqQuestCollectionM" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src="/full/3b1a27174a2569dfe126f11d11e296b3.jpg" alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1 g6">
            <span className="rw jb g8">
              <span className="b el">{"Polar Market passport"}</span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
              </svg>
            </span>
            <span className="mut f13 el">{"Opens in December"}</span>
          </span>
        </A>
      </div>
      <div className="px col g10" style={{ paddingTop: "24px" }}>
        <div className="rw jb" style={{ alignItems: "flex-end" }}>
          <div className="col g2">
            <h2 className="dsp f22">{"Season"}</h2>
          </div>
        </div>
        <A to="SqSeasonM" className="ph" style={{ height: "180px", borderRadius: "22px" }}>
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
            <span className="f13" style={{ color: "#d9d4ee" }}>{"Tier 2 of 5. 1,340 season XP"}</span>
            <div style={{ marginTop: "2px" }}>
              <div className="pb" style={{ height: "5px", background: "rgba(247,243,234,.22)" }}>
                <i style={{ width: "45%", background: "#d4ff3a" }} />
              </div>
            </div>
          </div>
        </A>
      </div>
      <nav className="tabbar" aria-label="Main">
        <A to="SqTodayM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
          <span>{"Today"}</span>
        </A>
        <A to="SqQuestsM" className="tab on">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M15.500 8.500l-2 5-5 2 2-5z" />
          </svg>
          <span>{"Quests"}</span>
        </A>
        <A to="SqMapM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <span>{"Map"}</span>
        </A>
        <A to="SqWalletM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
          </svg>
          <span>{"Rewards"}</span>
        </A>
        <A to="SqProfileM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="4" />
            <path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6" />
          </svg>
          <span>{"You"}</span>
        </A>
      </nav>
    </div>
  )
}
