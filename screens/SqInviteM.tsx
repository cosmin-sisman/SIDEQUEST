import Link from "next/link";
import { Ico, BACK } from "@/features/friends/parts";
import { InviteCode, InviteButtons, InviteReward, InviteList } from "@/features/friends/inviteParts";
import type { InviteData } from "@/features/friends/queries";

// Design: design-ref/SqInviteM.dc.html (phone, 390)
export default function SqInviteM({ data }: { data: InviteData }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "917px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="mhd" style={{}}>
        <Link className="ib" href="/friends" aria-label="Back">
          <Ico size={20} d={BACK} />
        </Link>
      </div>
      <div className="px col g16" style={{ paddingTop: "18px" }}>
        <div className="col g8">
          <h1 className="dsp f36">Quests are better with someone</h1>
          <p className="mut f16">Send your link or let them scan the code.</p>
        </div>
        <InviteCode data={data} />
        <InviteButtons data={data} />
        <InviteReward />
        <InviteList data={data} />
      </div>
    </div>
  );
}
