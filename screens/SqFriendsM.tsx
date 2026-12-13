import Link from "next/link";
import { FanTabBar } from "@/components/shell/FanTabBar";

// Design: design-ref/SqFriendsM.dc.html (phone, 390)
export default function SqFriendsM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "927px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f36">
            Friends
          </h1>
          <Link className="bt sm sec" href="/invite">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Invite
          </Link>
        </div>
      </div>
      <div className="px col g16" style={{ paddingTop: "18px" }}>
        <div className="rw jb">
          <Link className="col ac g4" href="/friends/profile">
            <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#d4ff3a", fontSize: "23px" }}>
              A
            </span>
            <span className="b f14">
              You
            </span>
            <span className="rw g4 f12 ok">
              <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "#3ddc84", display: "block" }} />
              here
            </span>
          </Link>
          <Link className="col ac g4" href="/friends/profile">
            <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#4cd3ff", fontSize: "23px" }}>
              I
            </span>
            <span className="b f14">
              Ioana
            </span>
            <span className="rw g4 f12 ok">
              <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "#3ddc84", display: "block" }} />
              here
            </span>
          </Link>
          <Link className="col ac g4" href="/friends/profile">
            <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#ffc83a", fontSize: "23px" }}>
              V
            </span>
            <span className="b f14">
              Vlad
            </span>
            <span className="rw g4 f12 ok">
              <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "#3ddc84", display: "block" }} />
              here
            </span>
          </Link>
          <Link className="col ac g4" href="/friends/profile">
            <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#ff5b3a", fontSize: "23px" }}>
              M
            </span>
            <span className="b f14">
              Matei
            </span>
            <span className="rw g4 f12 mut">
              in 6 min
            </span>
          </Link>
        </div>
        <div className="card vio col g12" style={{ padding: "18px" }}>
          <div className="rw jb f13 sb">
            <span>
              Team quest
            </span>
            <span className="mono">
              +120 each
            </span>
          </div>
          <h2 className="dsp f26">
            One photo with the whole team at Lumen
          </h2>
          <div className="rw" style={{ gap: "5px" }}>
            <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#100c24" }} />
            <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#100c24" }} />
            <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#100c24" }} />
            <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "rgba(16,12,36,.16)" }} />
          </div>
          <span className="f13 sb">
            3 of 4 are here. Matei is 6 minutes away.
          </span>
          <Link className="bt dark full" href="/proof/photo">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
            Take the photo
          </Link>
        </div>
        <div className="col g10">
          <div className="rw jb">
            <div className="sg sm">
              <span className="on">
                This week
              </span>
              <span className="">
                Season
              </span>
              <span className="">
                All time
              </span>
            </div>
            <span className="mut f13">
              season XP
            </span>
          </div>
          <div className="card" style={{ padding: "4px 14px" }}>
            <Link className="rw g12" href="/friends/profile" style={{ padding: "12px 4px" }}>
              <span className="mono f14 mut" style={{ width: "18px" }}>
                1
              </span>
              <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#4cd3ff", fontSize: "15px" }}>
                I
              </span>
              <span className="col f1">
                <span className="b">
                  Ioana
                </span>
                <span className="mut f12">
                  Gold
                </span>
              </span>
              <span className="mono ">
                1,240
              </span>
            </Link>
            <Link className="rw g12" href="/friends/profile" style={{ padding: "12px 4px", borderTop: "1px solid #3a3368" }}>
              <span className="mono f14 mut" style={{ width: "18px" }}>
                2
              </span>
              <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#d4ff3a", fontSize: "15px" }}>
                A
              </span>
              <span className="col f1">
                <span className="b lime">
                  You
                </span>
                <span className="mut f12">
                  Silver
                </span>
              </span>
              <span className="mono lime">
                1,180
              </span>
            </Link>
            <Link className="rw g12" href="/friends/profile" style={{ padding: "12px 4px", borderTop: "1px solid #3a3368" }}>
              <span className="mono f14 mut" style={{ width: "18px" }}>
                3
              </span>
              <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#ffc83a", fontSize: "15px" }}>
                V
              </span>
              <span className="col f1">
                <span className="b">
                  Vlad
                </span>
                <span className="mut f12">
                  Silver
                </span>
              </span>
              <span className="mono ">
                960
              </span>
            </Link>
            <Link className="rw g12" href="/friends/profile" style={{ padding: "12px 4px", borderTop: "1px solid #3a3368" }}>
              <span className="mono f14 mut" style={{ width: "18px" }}>
                4
              </span>
              <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#ff5b3a", fontSize: "15px" }}>
                M
              </span>
              <span className="col f1">
                <span className="b">
                  Matei
                </span>
                <span className="mut f12">
                  Gold
                </span>
              </span>
              <span className="mono ">
                910
              </span>
            </Link>
            <Link className="rw g12" href="/friends/profile" style={{ padding: "12px 4px", borderTop: "1px solid #3a3368" }}>
              <span className="mono f14 mut" style={{ width: "18px" }}>
                5
              </span>
              <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#8c6bff", fontSize: "15px" }}>
                D
              </span>
              <span className="col f1">
                <span className="b">
                  Dan
                </span>
                <span className="mut f12">
                  Bronze
                </span>
              </span>
              <span className="mono ">
                340
              </span>
            </Link>
          </div>
        </div>
      </div>
      <FanTabBar active="You" />
    </div>
  );
}
