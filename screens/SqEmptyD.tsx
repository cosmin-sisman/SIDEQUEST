import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqEmptyD.dc.html (desktop, 1440)
export default function SqEmptyD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "963px" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Quests" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <div className="col f1">
              <h1 className="dsp f32">
                Quests
              </h1>
              <span className="mut f14">
                Near Cotroceni, within 1 km
              </span>
            </div>
            <span className="dsearch">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4.5 4.5" />
              </svg>
              Search quests, places, friends
            </span>
            <Link className="cp lg sur" href="/streak">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
              </svg>
              6
            </Link>
            <Link className="cp lg sur mono" href="/shop">
              <span className="lime">
                640
              </span>
              {" pts"}
            </Link>
            <Link className="ib line" href="/inbox" aria-label="Inbox">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
              </svg>
            </Link>
          </header>
          <div className="dcont">
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
                <div className="rw g8" style={{ overflow: "hidden" }}>
                  <span className="cp lg on">
                    Near me
                  </span>
                  <span className="cp lg sur">
                    Daily
                  </span>
                  <span className="cp lg sur">
                    Weekly
                  </span>
                  <span className="cp lg sur">
                    Chains
                  </span>
                  <span className="cp lg sur">
                    Collections
                  </span>
                </div>
                <div className="card dash col ac tc g12" style={{ padding: "40px 24px", borderRadius: "26px" }}>
                  <span className="it" style={{ width: "84px", height: "84px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M15.500 8.500l-2 5-5 2 2-5z" />
                    </svg>
                  </span>
                  <h2 className="dsp f32">
                    No quests around here yet
                  </h2>
                  <p className="mut f15" style={{ maxWidth: "340px" }}>
                    New ones appear every morning at 7. Widen the area, or tell us a little more about what you like.
                  </p>
                  <div className="rw g10 wr jc" style={{ marginTop: "6px" }}>
                    <Link className="bt md" href="/quests">
                      Widen to 5 km
                    </Link>
                    <Link className="bt md sec" href="/tastes">
                      Edit my tastes
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card dash col ac tc g12" style={{ padding: "28px 24px", borderRadius: "26px" }}>
                  <span className="it" style={{ width: "64px", height: "64px", borderRadius: "99px", background: "#ffc83a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                    </svg>
                  </span>
                  <h2 className="dsp f22">
                    No prizes yet
                  </h2>
                  <p className="mut f15" style={{ maxWidth: "340px" }}>
                    Finish a quest with a gift on it and the ticket lands here.
                  </p>
                  <div className="rw g10 wr jc" style={{ marginTop: "6px" }}>
                    <Link className="bt sm" href="/quests">
                      See quests with prizes
                    </Link>
                  </div>
                </div>
                <div className="card dash col ac tc g12" style={{ padding: "28px 24px", borderRadius: "26px" }}>
                  <span className="it" style={{ width: "64px", height: "64px", borderRadius: "99px", background: "#4cd3ff", color: "#100c24" }}>
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="8" r="3.5" />
                      <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
                    </svg>
                  </span>
                  <h2 className="dsp f22">
                    It is quiet in here
                  </h2>
                  <p className="mut f15" style={{ maxWidth: "340px" }}>
                    Add a friend and you get team quests and a leaderboard.
                  </p>
                  <div className="rw g10 wr jc" style={{ marginTop: "6px" }}>
                    <Link className="bt sm" href="/invite">
                      Invite a friend
                    </Link>
                  </div>
                </div>
                <div className="card dash col ac tc g12" style={{ padding: "28px 24px", borderRadius: "26px" }}>
                  <span className="it" style={{ width: "64px", height: "64px", borderRadius: "99px", background: "#8c6bff", color: "#100c24" }}>
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
                    </svg>
                  </span>
                  <h2 className="dsp f22">
                    You are all caught up
                  </h2>
                  <p className="mut f15" style={{ maxWidth: "340px" }}>
                    Nothing new since this morning.
                  </p>
                  <div className="rw g10 wr jc" style={{ marginTop: "6px" }}>
                    <Link className="bt sm sec" href="/settings/notifications">
                      Notification settings
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
