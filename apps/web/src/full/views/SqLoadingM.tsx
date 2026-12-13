// Loading (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqLoadingM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "844px" } as CSSProperties}>
      <div className="px rw jb" style={{ paddingTop: "24px" }}>
        <span className="col g8">
          <span className="sk" style={{ width: "120px", height: "14px", borderRadius: "7px" }} />
          <span className="sk sh" style={{ width: "190px", height: "30px", borderRadius: "10px" }} />
        </span>
        <span className="sk sh" style={{ width: "44px", height: "44px", borderRadius: "99px" }} />
      </div>
      <div className="px col g14" style={{ paddingTop: "18px" }}>
        <span className="sk sh" style={{ width: "100%", height: "312px", borderRadius: "26px" }} />
        <div className="card col g12" style={{ padding: "14px 16px" }}>
          <span className="sk sh" style={{ width: "150px", height: "14px", borderRadius: "7px" }} />
          <div className="rw jb">
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
          </div>
        </div>
        <div className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
          <span className="sk sh" style={{ width: "60px", height: "60px", borderRadius: "14px" }} />
          <span className="col f1 g8">
            <span className="sk sh" style={{ width: "70%", height: "14px", borderRadius: "7px" }} />
            <span className="sk" style={{ width: "45%", height: "11px", borderRadius: "6px" }} />
          </span>
          <span className="sk" style={{ width: "56px", height: "22px", borderRadius: "11px" }} />
        </div>
        <div className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
          <span className="sk sh" style={{ width: "60px", height: "60px", borderRadius: "14px" }} />
          <span className="col f1 g8">
            <span className="sk sh" style={{ width: "70%", height: "14px", borderRadius: "7px" }} />
            <span className="sk" style={{ width: "45%", height: "11px", borderRadius: "6px" }} />
          </span>
          <span className="sk" style={{ width: "56px", height: "22px", borderRadius: "11px" }} />
        </div>
      </div>
      <nav className="tabbar" aria-label="Main">
        <A to="SqTodayM" className="tab on">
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
