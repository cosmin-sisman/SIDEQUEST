// Season pass (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqSeasonM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "1273px" } as CSSProperties}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f36">{"Your season"}</h1>
          <span className="mono lime f16">{"1,340"}</span>
        </div>
      </div>
      <div className="px col g14" style={{ paddingTop: "16px" }}>
        <A to="SqLevelsM" className="card vio col g12" style={{ padding: "18px", position: "relative", overflow: "hidden" }}>
          <span className="f13 sb">{"Aurora Summer, June to August"}</span>
          <div className="rw jb ae">
            <span className="dsp f44">{"Tier 2"}</span>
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
        <div className="rw jb" style={{ alignItems: "flex-end" }}>
          <div className="col g2">
            <h2 className="dsp f22">{"Chapters"}</h2>
          </div>
        </div>
        <div className="gr c3" style={{ gap: "10px" }}>
          <div className="ph" style={{ height: "118px", borderRadius: "18px" }}>
            <img src="/full/e9575a3c5d443b1db0065f1e03603cd6.jpg" alt="A flat white handed over the counter of a neighbourhood cafe" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp sm lime" style={{ position: "absolute", left: "8px", top: "8px" }}>{"Recap ready"}</span>
            <span className="col" style={{ position: "absolute", left: "10px", right: "8px", bottom: "8px" }}>
              <span className="f11" style={{ color: "#d9d4ee" }}>{"June"}</span>
              <span className="dsp f17">{"Warm-up"}</span>
            </span>
          </div>
          <div className="ph" style={{ height: "118px", borderRadius: "18px", boxShadow: "0 0 0 2px #d4ff3a" }}>
            <img src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="A festival on the lake shore in the evening" style={{ objectPosition: "center 75%" }} />
            <div className="scr" />
            <span className="cp sm cream" style={{ position: "absolute", left: "8px", top: "8px" }}>{"Now"}</span>
            <span className="col" style={{ position: "absolute", left: "10px", right: "8px", bottom: "8px" }}>
              <span className="f11" style={{ color: "#d9d4ee" }}>{"July"}</span>
              <span className="dsp f17">{"Aurora"}</span>
            </span>
          </div>
          <div className="ph" style={{ height: "118px", borderRadius: "18px" }}>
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
        <div className="rw jb" style={{ alignItems: "flex-end" }}>
          <div className="col g2">
            <h2 className="dsp f22">{"Other seasons"}</h2>
          </div>
        </div>
        <A to="SqQuestTeamM" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src="/full/35a5529041035d0d7150d3ef3da71a12.jpg" alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1">
            <span className="b">{"Floralia Spring"}</span>
            <span className="mut f13">{"Ended in May. You reached tier 3."}</span>
          </span>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </A>
        <A to="SqStreakM" className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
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
