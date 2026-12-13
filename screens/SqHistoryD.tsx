import { FanSidebar } from "@/components/shell/FanSidebar";
import { DTop, HistoryChart, HistoryGroups, PointsCard, Seg, historyTabs } from "@/features/rewards/parts";
import type { HistoryData } from "@/features/rewards/queries";

// Design: design-ref/SqHistoryD.dc.html (desktop, 1440)
export default function SqHistoryD(d: HistoryData) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "100vh" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Rewards" />
        <div style={{ minWidth: "0" }}>
          <DTop head={d} title="History" sub="Every point and every XP, with the quest behind it" back="/rewards" />
          <div className="dcont">
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
                <div>
                  <Seg items={historyTabs(d)} />
                </div>
                <div className="col g10">
                  <HistoryGroups d={d} />
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <HistoryChart d={d} />
                <PointsCard points={d.points} big />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
