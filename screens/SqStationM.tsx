import { CrewTabBar } from "@/components/shell/CrewTabBar";
import { DensityControl, LastScans, SignOutButton, StockList } from "@/features/crew/parts";
import { HourBars, Team, type StationProps } from "./SqStationD";

// Design: design-ref/SqStationM.dc.html (phone, 390)
export default function SqStationM({ stand }: StationProps) {
  const density = stand.place?.density ?? "free";
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="cmtop">
        {stand.place?.brand ? <span className="cp coral dsp f14">{stand.place.brand.toLowerCase()}</span> : null}
        <div className="col f1">
          <span className="dsp f20 el">{stand.place?.name ?? "Stand"}</span>
          <span className="mut f12 el">{`${stand.crew.name}, ${stand.crew.standCode}`}</span>
        </div>
        <span className={"cp sm " + (stand.stock > 0 ? "ok" : "busy")}>{stand.stock > 0 ? "Open" : "Empty"}</span>
      </div>
      <div className="px col g14" style={{ paddingTop: "14px" }}>
        <div className="gr c2">
          <div className="kpi">
            <span className="mut f13 sb">Scans today</span>
            <span className="dsp f30">{stand.scansToday}</span>
          </div>
          <div className="kpi">
            <span className="mut f13 sb">Left in stock</span>
            <span className="dsp f30">
              {stand.stock}
              <span className="f14 mut sb" style={{ marginLeft: "4px" }}>{`of ${stand.total}`}</span>
            </span>
          </div>
        </div>
        <section className="card col g12" style={{ padding: "16px" }}>
          <div className="col g2">
            <h2 className="b f16">How busy is it</h2>
            <span className="mut f13">Fans see this on the map</span>
          </div>
          <DensityControl density={density} />
        </section>
        <div className="card col g14" style={{ padding: "16px" }}>
          <span className="b f16">Stock at this stand</span>
          <StockList rewards={stand.rewards} />
        </div>
        <section className="card" style={{ padding: "16px 16px 8px" }}>
          <div className="rw jb">
            <h2 className="b f16">Last scans</h2>
            <span className="mut f13">{`${stand.held} held`}</span>
          </div>
          <LastScans scans={stand.lastScans} />
        </section>
        <section className="card" style={{ padding: "16px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <h2 className="b f16">Scans by hour</h2>
            <span className="mut f13">Today</span>
          </div>
          <HourBars byHour={stand.byHour} />
        </section>
        <section className="card" style={{ padding: "16px" }}>
          <h2 className="b f16" style={{ marginBottom: "6px" }}>On this stand</h2>
          <Team stand={stand} />
          <div style={{ marginTop: "12px" }}>
            <SignOutButton />
          </div>
        </section>
      </div>
      <CrewTabBar active="Stand" />
    </div>
  );
}
