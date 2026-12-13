// Friends and leaderboard (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import { A } from '../link'

export default function SqFriendsD() {
  return (
    <div style={{ minWidth: "0" }}>
      <header className="dtop">
        <div className="col f1">
          <h1 className="dsp f32">{"Friends"}</h1>
          <span className="mut f14">{"4 friends, 3 of them at Aurora"}</span>
        </div>
        <A to="SqInviteD" className="bt md">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          {"Invite"}
        </A>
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
            <div className="card" style={{ padding: "20px 28px" }}>
              <div className="rw jb">
                <A to="SqFriendD" className="col ac g4">
                  <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#d4ff3a", fontSize: "23px" }}>{"A"}</span>
                  <span className="b f14">{"You"}</span>
                  <span className="rw g4 f12 ok">
                    <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "#3ddc84", display: "block" }} />
                    {"here"}
                  </span>
                </A>
                <A to="SqFriendD" className="col ac g4">
                  <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#4cd3ff", fontSize: "23px" }}>{"I"}</span>
                  <span className="b f14">{"Ioana"}</span>
                  <span className="rw g4 f12 ok">
                    <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "#3ddc84", display: "block" }} />
                    {"here"}
                  </span>
                </A>
                <A to="SqFriendD" className="col ac g4">
                  <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#ffc83a", fontSize: "23px" }}>{"V"}</span>
                  <span className="b f14">{"Vlad"}</span>
                  <span className="rw g4 f12 ok">
                    <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "#3ddc84", display: "block" }} />
                    {"here"}
                  </span>
                </A>
                <A to="SqFriendD" className="col ac g4">
                  <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#ff5b3a", fontSize: "23px" }}>{"M"}</span>
                  <span className="b f14">{"Matei"}</span>
                  <span className="rw g4 f12 mut">{"in 6 min"}</span>
                </A>
              </div>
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
                <A to="SqFriendD" className="rw g12" style={{ padding: "12px 4px" }}>
                  <span className="mono f14 mut" style={{ width: "18px" }}>{"1"}</span>
                  <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#4cd3ff", fontSize: "15px" }}>{"I"}</span>
                  <span className="col f1">
                    <span className="b">{"Ioana"}</span>
                    <span className="mut f12">{"Gold"}</span>
                  </span>
                  <span className="mono ">{"1,240"}</span>
                </A>
                <A to="SqFriendD" className="rw g12" style={{ padding: "12px 4px", borderTop: "1px solid #3a3368" }}>
                  <span className="mono f14 mut" style={{ width: "18px" }}>{"2"}</span>
                  <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#d4ff3a", fontSize: "15px" }}>{"A"}</span>
                  <span className="col f1">
                    <span className="b lime">{"You"}</span>
                    <span className="mut f12">{"Silver"}</span>
                  </span>
                  <span className="mono lime">{"1,180"}</span>
                </A>
                <A to="SqFriendD" className="rw g12" style={{ padding: "12px 4px", borderTop: "1px solid #3a3368" }}>
                  <span className="mono f14 mut" style={{ width: "18px" }}>{"3"}</span>
                  <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#ffc83a", fontSize: "15px" }}>{"V"}</span>
                  <span className="col f1">
                    <span className="b">{"Vlad"}</span>
                    <span className="mut f12">{"Silver"}</span>
                  </span>
                  <span className="mono ">{"960"}</span>
                </A>
                <A to="SqFriendD" className="rw g12" style={{ padding: "12px 4px", borderTop: "1px solid #3a3368" }}>
                  <span className="mono f14 mut" style={{ width: "18px" }}>{"4"}</span>
                  <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#ff5b3a", fontSize: "15px" }}>{"M"}</span>
                  <span className="col f1">
                    <span className="b">{"Matei"}</span>
                    <span className="mut f12">{"Gold"}</span>
                  </span>
                  <span className="mono ">{"910"}</span>
                </A>
                <A to="SqFriendD" className="rw g12" style={{ padding: "12px 4px", borderTop: "1px solid #3a3368" }}>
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
          <div className="col g16" style={{ minWidth: "0" }}>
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
              <A to="SqPPhotoD" className="bt dark full">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                  <circle cx="12" cy="13" r="3.5" />
                </svg>
                {"Take the photo"}
              </A>
            </div>
            <div className="card" style={{ padding: "16px 18px 8px" }}>
              <div className="rw jb" style={{ marginBottom: "4px" }}>
                <span className="b f16">{"Activity"}</span>
              </div>
              <div className="rw g12" style={{ padding: "10px 0" }}>
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#4cd3ff", fontSize: "14px" }}>{"I"}</span>
                <span className="col f1">
                  <span className="f14">
                    <span className="b">{"Ioana"}</span>
                    {" finished City murals, 4 of 8"}
                  </span>
                  <span className="mut f12">{"12 min ago"}</span>
                </span>
              </div>
              <div className="rw g12" style={{ padding: "10px 0" }}>
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ffc83a", fontSize: "14px" }}>{"V"}</span>
                <span className="col f1">
                  <span className="f14">
                    <span className="b">{"Vlad"}</span>
                    {" ran 5.2 km for 10 km with Nord"}
                  </span>
                  <span className="mut f12">{"1 h ago"}</span>
                </span>
              </div>
              <div className="rw g12" style={{ padding: "10px 0" }}>
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ff5b3a", fontSize: "14px" }}>{"M"}</span>
                <span className="col f1">
                  <span className="f14">
                    <span className="b">{"Matei"}</span>
                    {" reached Gold"}
                  </span>
                  <span className="mut f12">{"yesterday"}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
