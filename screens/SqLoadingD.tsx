import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";

import { StateTop } from "@/features/states/parts";
// Design: design-ref/SqLoadingD.dc.html (desktop, 1440)
export default function SqLoadingD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "962px" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Today" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <div className="col f1">
              <h1 className="dsp f32">
                Today
              </h1>
              <span className="mut f14">
                Getting your quests
              </span>
            </div>
            <StateTop />
          </header>
          <div className="dcont">
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
                <span className="sk sh" style={{ width: "100%", height: "380px", borderRadius: "26px" }} />
                <div className="gr c3" style={{ gap: "16px" }}>
                  <span className="sk sh" style={{ width: "100%", height: "190px", borderRadius: "22px" }} />
                  <span className="sk sh" style={{ width: "100%", height: "190px", borderRadius: "22px" }} />
                  <span className="sk sh" style={{ width: "100%", height: "190px", borderRadius: "22px" }} />
                </div>
                <div className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
                  <span className="sk sh" style={{ width: "60px", height: "60px", borderRadius: "14px" }} />
                  <span className="col f1 g8">
                    <span className="sk sh" style={{ width: "70%", height: "14px", borderRadius: "7px" }} />
                    <span className="sk" style={{ width: "45%", height: "11px", borderRadius: "6px" }} />
                  </span>
                  <span className="sk" style={{ width: "56px", height: "22px", borderRadius: "11px" }} />
                </div>
                <div className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
                  <span className="sk sh" style={{ width: "60px", height: "60px", borderRadius: "14px" }} />
                  <span className="col f1 g8">
                    <span className="sk sh" style={{ width: "70%", height: "14px", borderRadius: "7px" }} />
                    <span className="sk" style={{ width: "45%", height: "11px", borderRadius: "6px" }} />
                  </span>
                  <span className="sk" style={{ width: "56px", height: "22px", borderRadius: "11px" }} />
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <span className="sk sh" style={{ width: "100%", height: "150px", borderRadius: "22px" }} />
                <span className="sk sh" style={{ width: "100%", height: "200px", borderRadius: "22px" }} />
                <span className="sk" style={{ width: "100%", height: "160px", borderRadius: "22px" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
