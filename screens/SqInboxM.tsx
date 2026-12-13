import Link from "next/link";
import { FanTabBar } from "@/components/shell/FanTabBar";
import { Ico } from "@/features/home/icons";
import { M_STYLE } from "@/features/home/ui";
import { InboxLists } from "@/features/home/InboxParts";
import type { InboxData } from "@/features/home/queries";

// Design: design-ref/SqInboxM.dc.html (phone, 390)
export default function SqInboxM({ fresh, earlier }: InboxData) {
  return (
    <div className="sqa sqm" style={M_STYLE}>
      <div className="mhd" style={{}}>
        <Link className="ib" href="/today" aria-label="Back">
          <Ico k="i13" s={20} />
        </Link>
        <span className="b f16">Inbox</span>
        <Link className="ib" href="/settings/notifications" aria-label="Notification settings">
          <Ico k="i30" s={20} />
        </Link>
      </div>
      <div className="px col g10" style={{ paddingTop: "20px" }}>
        <InboxLists fresh={fresh} earlier={earlier} />
      </div>
      <FanTabBar active="Today" />
    </div>
  );
}
