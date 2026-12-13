import Link from "next/link";
import { HistoryChart, HistoryGroups, Ico, P, Seg, historyTabs } from "@/features/rewards/parts";
import type { HistoryData } from "@/features/rewards/queries";

// Design: design-ref/SqHistoryM.dc.html (phone, 390)
export default function SqHistoryM(d: HistoryData) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "100dvh", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="mhd" style={{}}>
        <Link className="ib" href="/rewards" aria-label="Back">
          <Ico d={P.back} />
        </Link>
        <span className="b f16">History</span>
        <span style={{ width: "44px" }} />
      </div>
      <div className="px col g12" style={{ paddingTop: "18px" }}>
        <HistoryChart d={d} />
        <Seg full items={historyTabs(d)} />
        <HistoryGroups d={d} />
      </div>
    </div>
  );
}
