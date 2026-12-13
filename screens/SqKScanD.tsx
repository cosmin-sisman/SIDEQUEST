import { CodeForm } from "@/features/crew/CodeForm";
import { CrewTop } from "@/features/crew/CrewTop";
import { LastScans, StockList } from "@/features/crew/parts";
import { ScanCamera } from "@/features/crew/Scanner";
import { Viewfinder, type KScanProps } from "./SqKScanM";

// Design: design-ref/SqKScanD.dc.html (desktop, 1440). Fits one screen: the camera takes the free height.
export default function SqKScanD({ stand }: KScanProps) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea", display: "flex", flexDirection: "column" }}>
      <CrewTop active="Scan" stand={stand} />
      <div style={{ padding: "24px 40px 28px", maxWidth: "1280px", width: "100%", margin: "0 auto", flex: 1, minHeight: 0, boxSizing: "border-box" }}>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 400px", gap: "28px", alignItems: "start" }}>
          <div className="ph" style={{ height: "calc(100vh - 140px)", minHeight: "340px" }}>
            <ScanCamera />
            <div className="scr dk" style={{ background: "rgba(16,12,36,.38)" }} />
            <div style={{ position: "absolute", inset: "0 0 56px 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Viewfinder size="min(300px, 40vh)" />
            </div>
            <p className="tc f16 sb" style={{ position: "absolute", left: "0", right: "0", bottom: "24px" }}>
              Ask the fan to open the prize ticket
            </p>
          </div>
          <div className="col g16" style={{ maxHeight: "calc(100vh - 140px)", minHeight: "340px", overflow: "auto" }}>
            <div className="card col g10" style={{ padding: "16px" }}>
              <span className="b">Type a code instead</span>
              <CodeForm />
            </div>
            <div className="card col g14" style={{ padding: "16px" }}>
              <StockList rewards={stand.rewards} />
            </div>
            <div className="card" style={{ padding: "16px 18px 8px" }}>
              <div className="rw jb">
                <span className="b">Last scans</span>
                <span className="mut f13">{`${stand.scansToday} today`}</span>
              </div>
              <LastScans scans={stand.lastScans} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
