import Link from "next/link";
import { FanTabBar } from "@/components/shell/FanTabBar";
import { FriendStrip, Leaderboard, TeamCard, ActivityCard } from "@/features/friends/parts";
import type { FriendsData } from "@/features/friends/queries";

// Design: design-ref/SqFriendsM.dc.html (phone, 390)
export default function SqFriendsM({ data }: { data: FriendsData }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "927px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f36">Friends</h1>
          <Link className="bt sm sec" href="/invite">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Invite
          </Link>
        </div>
      </div>
      <div className="px col g16" style={{ paddingTop: "18px" }}>
        <FriendStrip data={data} />
        <TeamCard data={data} />
        <Leaderboard data={data} />
        {data.activity.length ? <ActivityCard data={data} /> : null}
      </div>
      <FanTabBar active="You" />
    </div>
  );
}
