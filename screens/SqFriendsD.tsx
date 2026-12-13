import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";
import { FriendStrip, Leaderboard, TeamCard, ActivityCard, DTopTools } from "@/features/friends/parts";
import type { FriendsData } from "@/features/friends/queries";

// Design: design-ref/SqFriendsD.dc.html (desktop, 1440)
export default function SqFriendsD({ data }: { data: FriendsData }) {
  const n = data.friends.length;
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "100vh" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Friends" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <div className="col f1">
              <h1 className="dsp f32">Friends</h1>
              <span className="mut f14">
                {n} {n === 1 ? "friend" : "friends"}, {data.activeCount} of them at {data.eventName} today
              </span>
            </div>
            <Link className="bt md" href="/invite">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Invite
            </Link>
            <DTopTools top={data.top} />
          </header>
          <div className="dcont">
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
                <div className="card" style={{ padding: "20px 28px" }}>
                  <FriendStrip data={data} />
                </div>
                <Leaderboard data={data} />
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <TeamCard data={data} />
                <ActivityCard data={data} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
