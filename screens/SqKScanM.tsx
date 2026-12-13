import { CrewTabBar } from "@/components/shell/CrewTabBar";
import { CodeForm } from "@/features/crew/CodeForm";
import { ScanCamera } from "@/features/crew/Scanner";
import type { StandData } from "@/features/crew/queries";

export type KScanProps = { stand: StandData };

export function Viewfinder({ size }: { size: string }) {
  return (
    <div aria-hidden="true" style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <span className="vf" style={{ left: "0", top: "0", borderRight: "none", borderBottom: "none", borderRadius: "16px 0 0 0", borderColor: "#d4ff3a" }} />
      <span className="vf" style={{ right: "0", top: "0", borderLeft: "none", borderBottom: "none", borderRadius: "0 16px 0 0", borderColor: "#d4ff3a" }} />
      <span className="vf" style={{ left: "0", bottom: "0", borderRight: "none", borderTop: "none", borderRadius: "0 0 0 16px", borderColor: "#d4ff3a" }} />
      <span className="vf" style={{ right: "0", bottom: "0", borderLeft: "none", borderTop: "none", borderRadius: "0 0 16px 0", borderColor: "#d4ff3a" }} />
    </div>
  );
}

// Design: design-ref/SqKScanM.dc.html (phone, 390). One screen tall: the viewfinder takes the free height.
export default function SqKScanM({ stand }: KScanProps) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", display: "flex", flexDirection: "column" }}>
      <ScanCamera />
      <div className="scr dk" style={{ background: "rgba(16,12,36,.38)" }} />
      <div className="rel">
        <div className="cmtop">
          {stand.place?.brand ? <span className="cp coral dsp f14">{stand.place.brand.toLowerCase()}</span> : null}
          <div className="col f1">
            <span className="dsp f20 el">Scan a fan</span>
            <span className="mut f12 el">{stand.place?.name ?? stand.crew.standCode}</span>
          </div>
          <span className="cp glass sm">{stand.crew.name}</span>
        </div>
      </div>
      <div className="rel col ac jc g14" style={{ flex: 1, minHeight: 0, padding: "12px 0" }}>
        <Viewfinder size="min(258px, 34dvh)" />
        <p className="tc f15 sb" style={{ padding: "0 40px" }}>
          Ask the fan to open the prize ticket
        </p>
      </div>
      <div className="rel" style={{ padding: "0 16px" }}>
        <div className="card col g10" style={{ padding: "12px 14px", background: "rgba(16,12,36,.72)" }}>
          <div className="rw g12">
            <span className="col f1">
              <span className="mono f22 lime">{stand.stock}</span>
              <span className="mut f12">left in stock</span>
            </span>
            <span className="col f1">
              <span className="mono f22">{stand.scansToday}</span>
              <span className="mut f12">scans today</span>
            </span>
          </div>
          <CodeForm />
        </div>
      </div>
      <CrewTabBar active="Scan" />
    </div>
  );
}
