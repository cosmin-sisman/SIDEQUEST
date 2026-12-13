import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";
import { Ico, BACK, DTopTools, FriendHead, FriendStats, ChallengeLink, SharedQuests, BadgeRow, PrivacyNote, RemoveFriend } from "@/features/friends/parts";
import type { FriendData } from "@/features/friends/queries";

// Design: design-ref/SqFriendD.dc.html (desktop, 1440)
export default function SqFriendD({ data }: { data: FriendData }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "100vh" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Friends" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href="/friends" aria-label="Back">
              <Ico size={20} d={BACK} />
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">{data.friend.name}</h1>
            </div>
            <DTopTools top={data.top} />
          </header>
          <div className="dcont">
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
                <SharedQuests data={data} />
                <BadgeRow data={data} />
                <PrivacyNote />
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card" style={{ padding: "24px" }}>
                  <div className="col g16">
                    <FriendHead data={data} />
                    <FriendStats data={data} />
                    <ChallengeLink data={data} />
                    <RemoveFriend data={data} />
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
