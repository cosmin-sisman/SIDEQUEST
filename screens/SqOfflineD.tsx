import { StateButton, OnlineWatcher } from "@/features/states/clients";
import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";

import { StateSub, StateTop, OfflineStill, OfflineWaiting, OfflineSide } from "@/features/states/parts";
// Design: design-ref/SqOfflineD.dc.html (desktop, 1440)
export default function SqOfflineD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Today" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <div className="col f1">
              <h1 className="dsp f32">
                Today
              </h1>
              <span className="mut f14">
                <StateSub />
              </span>
            </div>
            <StateTop />
          </header>
          <div className="dcont">
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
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
                <OfflineStill desktop />
                <OfflineWaiting desktop />
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <OfflineSide />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
