// Flow 7, step 1: Friends and the leaderboard. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF07s01() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "927px" } as CSSProperties}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f36">{"Friends"}</h1>
          <A to="SqF07s02" className="bt sm sec">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            {"Invite"}
          </A>
        </div>
      </div>
      <div className="px col g16" style={{ paddingTop: "18px" }}>
        <div className="rw jb">
          <A to="SqFriendM" className="col ac g4">
            <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#d4ff3a", fontSize: "23px" }}>{"A"}</span>
            <span className="b f14">{"You"}</span>
            <span className="rw g4 f12 ok">
              <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "#3ddc84", display: "block" }} />
              {"here"}
            </span>
          </A>
          <A to="SqFriendM" className="col ac g4">
            <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#4cd3ff", fontSize: "23px" }}>{"I"}</span>
            <span className="b f14">{"Ioana"}</span>
            <span className="rw g4 f12 ok">
              <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "#3ddc84", display: "block" }} />
              {"here"}
            </span>
          </A>
          <A to="SqFriendM" className="col ac g4">
            <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#ffc83a", fontSize: "23px" }}>{"V"}</span>
            <span className="b f14">{"Vlad"}</span>
            <span className="rw g4 f12 ok">
              <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "#3ddc84", display: "block" }} />
              {"here"}
            </span>
          </A>
          <A to="SqFriendM" className="col ac g4">
            <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#ff5b3a", fontSize: "23px" }}>{"M"}</span>
            <span className="b f14">{"Matei"}</span>
            <span className="rw g4 f12 mut">{"in 6 min"}</span>
          </A>
        </div>
        <div className="card vio col g12" style={{ padding: "18px" }}>
          <div className="rw jb f13 sb">
            <span>{"Team quest"}</span>
            <span className="mono">{"+120 each"}</span>
          </div>
          <h2 className="dsp f26">{"One photo with the whole team at Lumen"}</h2>
          <div className="rw" style={{ gap: "5px" }}>
            <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#100c24" }} />
            <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#100c24" }} />
            <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#100c24" }} />
            <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "rgba(16,12,36,.16)" }} />
          </div>
          <span className="f13 sb">{"3 of 4 are here. Matei is 6 minutes away."}</span>
          <A to="SqPPhotoM" className="bt dark full">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
            {"Take the photo"}
          </A>
        </div>
        <div className="col g10">
          <div className="rw jb">
            <div className="sg sm">
              <span className="on">{"This week"}</span>
              <span className="">{"Season"}</span>
              <span className="">{"All time"}</span>
            </div>
            <span className="mut f13">{"season XP"}</span>
          </div>
          <div className="card" style={{ padding: "4px 14px" }}>
            <A to="SqFriendM" className="rw g12" style={{ padding: "12px 4px" }}>
              <span className="mono f14 mut" style={{ width: "18px" }}>{"1"}</span>
              <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#4cd3ff", fontSize: "15px" }}>{"I"}</span>
              <span className="col f1">
                <span className="b">{"Ioana"}</span>
                <span className="mut f12">{"Gold"}</span>
              </span>
              <span className="mono ">{"1,240"}</span>
            </A>
            <A to="SqFriendM" className="rw g12" style={{ padding: "12px 4px", borderTop: "1px solid #3a3368" }}>
              <span className="mono f14 mut" style={{ width: "18px" }}>{"2"}</span>
              <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#d4ff3a", fontSize: "15px" }}>{"A"}</span>
              <span className="col f1">
                <span className="b lime">{"You"}</span>
                <span className="mut f12">{"Silver"}</span>
              </span>
              <span className="mono lime">{"1,180"}</span>
            </A>
            <A to="SqFriendM" className="rw g12" style={{ padding: "12px 4px", borderTop: "1px solid #3a3368" }}>
              <span className="mono f14 mut" style={{ width: "18px" }}>{"3"}</span>
              <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#ffc83a", fontSize: "15px" }}>{"V"}</span>
              <span className="col f1">
                <span className="b">{"Vlad"}</span>
                <span className="mut f12">{"Silver"}</span>
              </span>
              <span className="mono ">{"960"}</span>
            </A>
            <A to="SqFriendM" className="rw g12" style={{ padding: "12px 4px", borderTop: "1px solid #3a3368" }}>
              <span className="mono f14 mut" style={{ width: "18px" }}>{"4"}</span>
              <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#ff5b3a", fontSize: "15px" }}>{"M"}</span>
              <span className="col f1">
                <span className="b">{"Matei"}</span>
                <span className="mut f12">{"Gold"}</span>
              </span>
              <span className="mono ">{"910"}</span>
            </A>
            <A to="SqFriendM" className="rw g12" style={{ padding: "12px 4px", borderTop: "1px solid #3a3368" }}>
              <span className="mono f14 mut" style={{ width: "18px" }}>{"5"}</span>
              <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#8c6bff", fontSize: "15px" }}>{"D"}</span>
              <span className="col f1">
                <span className="b">{"Dan"}</span>
                <span className="mut f12">{"Bronze"}</span>
              </span>
              <span className="mono ">{"340"}</span>
            </A>
          </div>
        </div>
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
