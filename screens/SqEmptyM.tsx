import Link from "next/link";
import { FanTabBar } from "@/components/shell/FanTabBar";

// Design: design-ref/SqEmptyM.dc.html (phone, 390)
export default function SqEmptyM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "1236px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f36">
            Quests
          </h1>
          <Link className="ib" href="/search" aria-label="Search">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4.5 4.5" />
            </svg>
          </Link>
        </div>
      </div>
      <div className="px col g14" style={{ paddingTop: "16px" }}>
        <div style={{ marginRight: "-24px" }}>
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
        </div>
        <div className="card dash col ac tc g12" style={{ padding: "40px 24px", borderRadius: "26px" }}>
          <span className="it" style={{ width: "84px", height: "84px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
            <svg aria-hidden="true" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M15.500 8.500l-2 5-5 2 2-5z" />
            </svg>
          </span>
          <h2 className="dsp f28">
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
      </div>
      <FanTabBar active="Quests" />
    </div>
  );
}
