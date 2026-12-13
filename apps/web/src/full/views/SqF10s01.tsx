// Flow 10, step 1: Profile. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF10s01() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "1096px" } as CSSProperties}>
      <div className="mhd">
        <span className="b f16">{"You"}</span>
        <A to="SqF10s02" className="ib" aria-label="Settings">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" />
          </svg>
        </A>
      </div>
      <div className="px col g16" style={{ paddingTop: "14px" }}>
        <div className="col ac tc g10">
          <span className="av" aria-hidden="true" style={{ width: "88px", height: "88px", background: "#d4ff3a", fontSize: "36px" }}>{"A"}</span>
          <div className="col g8 ac">
            <h1 className="dsp f36">{"Ana"}</h1>
            <span className="mut f14">{"Bucharest, playing since March"}</span>
            <div className="rw g8 wr jc">
              <span className="cp">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="15" r="5" />
                  <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                </svg>
                {"Silver"}
              </span>
              <span className="cp">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                </svg>
                {"6 days"}
              </span>
              <span className="cp vio">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
                </svg>
                {"Season tier 2"}
              </span>
            </div>
          </div>
        </div>
        <div className="gr c3" style={{ gap: "10px" }}>
          <A to="SqHistoryM" className="card col ac" style={{ padding: "14px 6px", borderRadius: "18px" }}>
            <span className="mono f24">{"63"}</span>
            <span className="mut f12">{"quests done"}</span>
          </A>
          <A to="SqLevelsM" className="card col ac" style={{ padding: "14px 6px", borderRadius: "18px" }}>
            <span className="mono f24">{"2,180"}</span>
            <span className="mut f12">{"total XP"}</span>
          </A>
          <A to="SqBadgesM" className="card col ac" style={{ padding: "14px 6px", borderRadius: "18px" }}>
            <span className="mono f24">{"4"}</span>
            <span className="mut f12">{"badges"}</span>
          </A>
        </div>
        <A to="SqLevelsM" className="card vio col g12" style={{ padding: "18px", position: "relative", overflow: "hidden" }}>
          <span className="it" style={{ position: "absolute", right: "16px", top: "16px", width: "52px", height: "52px", borderRadius: "99px", background: "#100c24" }}>
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z" />
            </svg>
          </span>
          <span className="f13 sb">{"Your level"}</span>
          <span className="dsp f40">{"Silver"}</span>
          <div className="rw g4">
            <span className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: "rgba(16,12,36,.14)", color: "#100c24" }}>{"Bronze"}</span>
            <span className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: "#100c24", color: "#f7f3ea" }}>{"Silver"}</span>
            <span className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: "rgba(16,12,36,.14)", color: "#100c24" }}>{"Gold"}</span>
            <span className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: "rgba(16,12,36,.14)", color: "#100c24" }}>{"Platinum"}</span>
          </div>
          <div className="rw jb f13 sb">
            <span>{"To Gold"}</span>
            <span className="mono">{"820 XP"}</span>
          </div>
        </A>
        <div className="card">
          <A to="SqFriendsM" className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">{"Friends"}</span>
              <span className="mut f13">{"4 friends, 3 at Aurora"}</span>
            </span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </A>
          <A to="SqBadgesM" className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="15" r="5" />
                <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">{"Badges"}</span>
              <span className="mut f13">{"4 of 9"}</span>
            </span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </A>
          <A to="SqHistoryM" className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12a8 8 0 1 0 2.500-5.800L4 8M4 4v4h4M12 8v4l3 2" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">{"Points and XP history"}</span>
            </span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </A>
          <A to="SqRecapM" className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5b3a" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6" />
                <circle cx="8.500" cy="9.500" r="1.500" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">{"Your Aurora recap"}</span>
              <span className="mut f13">{"Ready to share"}</span>
            </span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </A>
          <A to="SqTastesM" className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#8c6bff" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">{"Your tastes"}</span>
              <span className="mut f13">{"Indie, street art, coffee and 4 more"}</span>
            </span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </A>
        </div>
        <A to="SqEditProfileM" className="bt sec full md">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4" />
          </svg>
          {"Edit profile"}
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
        <A to="SqQuestsM" className="tab">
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
        <A to="SqProfileM" className="tab on">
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
