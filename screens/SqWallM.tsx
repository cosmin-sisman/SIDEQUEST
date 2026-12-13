import { LiveFeed } from "@/features/wall/Live";
import type { WallData } from "@/features/wall/queries";
import { Logo } from "@/features/crew/ui";
import { fmt } from "@/lib/levels";
import { MomentCard, TopFans } from "./SqWallD";

// Design: design-ref/SqWallM.dc.html (phone, 390)
export default function SqWallM(w: WallData) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "32px" }}>
      <div className="mhd">
        <Logo box={30} font={19} />
        <span className="rw g8 f13 sb">
          <span className="live red" />
          {w.eventName ? `Live at ${w.eventName}` : "Live wall"}
        </span>
      </div>
      <div className="px col g14" style={{ paddingTop: "16px" }}>
        <div className="gr c3">
          <span className="col">
            <span className="mono f22">{fmt(w.counters.playing)}</span>
            <span className="mut f12">fans playing</span>
          </span>
          <span className="col">
            <span className="mono f22">{fmt(w.counters.questsToday)}</span>
            <span className="mut f12">quests today</span>
          </span>
          <span className="col">
            <span className="mono f22">{fmt(w.counters.prizes)}</span>
            <span className="mut f12">prizes collected</span>
          </span>
        </div>
        <MomentCard w={w} />
        <div className="card" style={{ padding: "8px 16px" }}>
          <span className="b f16" style={{ display: "block", padding: "8px 0 2px" }}>Just now</span>
          <LiveFeed initial={w.items} eventId={w.eventId} max={6} />
        </div>
        <div className="card" style={{ padding: "8px 16px" }}>
          <span className="b f16" style={{ display: "block", padding: "8px 0 2px" }}>Top fans this season</span>
          <TopFans w={w} />
        </div>
      </div>
    </div>
  );
}
