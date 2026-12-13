import Link from "next/link";
import { BadgeLatest, BadgeTile, Ico, P } from "@/features/rewards/parts";
import type { BadgesData } from "@/features/rewards/queries";

// Design: design-ref/SqBadgesM.dc.html (phone, 390)
export default function SqBadgesM(d: BadgesData) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "100dvh", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="mhd" style={{}}>
        <Link className="ib" href="/rewards" aria-label="Back">
          <Ico d={P.back} />
        </Link>
        <span className="b f16">Badges</span>
        <span className="cp mono">
          {d.earnedCount} of {d.total}
        </span>
      </div>
      <div className="px col g14" style={{ paddingTop: "18px" }}>
        <BadgeLatest d={d} />
        {d.list.length ? (
          <div className="gr c3" style={{ gap: "10px" }}>
            {d.list.map((b) => (
              <BadgeTile key={b.id} b={b} />
            ))}
          </div>
        ) : (
          <div className="card dash mut f13" style={{ padding: "18px", borderRadius: "20px" }}>
            Badges for this event are not set up yet.
          </div>
        )}
      </div>
    </div>
  );
}
