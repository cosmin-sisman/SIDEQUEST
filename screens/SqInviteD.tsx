import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";
import { Ico, BACK, DTopTools } from "@/features/friends/parts";
import { InviteCode, InviteButtons, InviteReward, InviteList } from "@/features/friends/inviteParts";
import type { InviteData } from "@/features/friends/queries";

// Design: design-ref/SqInviteD.dc.html (desktop, 1440)
export default function SqInviteD({ data }: { data: InviteData }) {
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
              <h1 className="dsp f32">Invite</h1>
            </div>
            <DTopTools top={data.top} />
          </header>
          <div className="dcont">
            <div style={{ display: "grid", gridTemplateColumns: "360px minmax(0,1fr)", gap: "36px", alignItems: "start" }}>
              <div className="col g14">
                <InviteCode data={data} />
                <InviteButtons data={data} />
              </div>
              <div className="col g16">
                <div className="col g8">
                  <h1 className="dsp f44">Quests are better with someone</h1>
                  <p className="mut f16">Send your link or let them scan the code.</p>
                </div>
                <InviteReward />
                <InviteList data={data} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
