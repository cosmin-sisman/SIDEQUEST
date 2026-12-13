import Link from "next/link";
import { Ico, BACK, FriendHead, FriendStats, ChallengeLink, SharedQuests, BadgeRow, PrivacyNote, RemoveFriend } from "@/features/friends/parts";
import type { FriendData } from "@/features/friends/queries";

// Design: design-ref/SqFriendM.dc.html (phone, 390)
export default function SqFriendM({ data }: { data: FriendData }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="mhd" style={{}}>
        <Link className="ib" href="/friends" aria-label="Back">
          <Ico size={20} d={BACK} />
        </Link>
        <Link className="ib" href="/invite" aria-label="Invite more friends">
          <Ico size={20} d="M12 5v14M5 12h14" />
        </Link>
      </div>
      <div className="px col g18" style={{ paddingTop: "8px", gap: "18px" }}>
        <FriendHead data={data} />
        <FriendStats data={data} />
        <ChallengeLink data={data} />
        <SharedQuests data={data} />
        <BadgeRow data={data} />
        <PrivacyNote />
        <RemoveFriend data={data} />
      </div>
    </div>
  );
}
