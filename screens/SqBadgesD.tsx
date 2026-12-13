import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";
import { BadgeIcon, BadgeLatest, BadgeTile, DTop } from "@/features/rewards/parts";
import type { BadgesData } from "@/features/rewards/queries";

// Design: design-ref/SqBadgesD.dc.html (desktop, 1440)
export default function SqBadgesD(d: BadgesData) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "100vh" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Rewards" />
        <div style={{ minWidth: "0" }}>
          <DTop head={d} title="Badges" sub={`${d.earnedCount} of ${d.total} earned`} back="/rewards" />
          <div className="dcont">
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
                {d.list.length ? (
                  <div className="gr c5" style={{ gap: "10px" }}>
                    {d.list.map((b) => (
                      <BadgeTile key={b.id} b={b} big />
                    ))}
                  </div>
                ) : (
                  <div className="card dash mut f13" style={{ padding: "18px", borderRadius: "20px" }}>
                    Badges for this event are not set up yet.
                  </div>
                )}
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <BadgeLatest d={d} />
                <div className="card" style={{ padding: "16px" }}>
                  <span className="b f16">Next badge</span>
                  <div className="col g10" style={{ marginTop: "12px" }}>
                    {d.next ? (
                      <Link className="card rw g12" href="/quests" style={{ padding: "10px", borderRadius: "20px" }}>
                        <span className="it" style={{ width: "60px", height: "60px", borderRadius: "14px", background: "#262050", color: "#a9a3c9" }}>
                          <BadgeIcon name={d.next.icon} size={28} />
                        </span>
                        <span className="col f1 g6" style={{ minWidth: "0" }}>
                          <span className="b el">{d.next.name}</span>
                          <span className="mut f13">{d.next.description}</span>
                        </span>
                      </Link>
                    ) : (
                      <span className="mut f13">You earned every badge there is.</span>
                    )}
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
