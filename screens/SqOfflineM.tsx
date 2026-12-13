import { StateButton, OnlineWatcher } from "@/features/states/clients";
import Link from "next/link";
import { FanTabBar } from "@/components/shell/FanTabBar";

import { OfflineStill, OfflineWaiting } from "@/features/states/parts";
// Design: design-ref/SqOfflineM.dc.html (phone, 390)
export default function SqOfflineM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f32">
            Today
          </h1>
        </div>
      </div>
      <div className="px col g12" style={{ paddingTop: "14px" }}>
        <div className="card rw g12" style={{ padding: "12px 14px", background: "rgba(255,176,32,.1)", borderColor: "rgba(255,176,32,.45)" }}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffb020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 3l18 18M5 12.500a10 10 0 0 1 3.500-2.300M19 12.500a10 10 0 0 0-5-2.900M8.500 16a5 5 0 0 1 7 0M12 19.500v.5" />
          </svg>
          <span className="col f1">
            <span className="b">
              You are offline
            </span>
            <OnlineWatcher />
          </span>
          <StateButton className="bt xs sec">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 11a8 8 0 0 0-14.500-4.500L4 8M4 4v4h4M4 13a8 8 0 0 0 14.500 4.500L20 16M20 20v-4h-4" />
            </svg>
            Retry
          </StateButton>
        </div>
        <OfflineStill />
        <OfflineWaiting />
      </div>
      <FanTabBar active="Today" />
    </div>
  );
}
