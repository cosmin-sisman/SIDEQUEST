import Link from "next/link";
import { CrewTabBar } from "@/components/shell/CrewTabBar";
import { DENSITY_LABEL, DensityControl, DropCards, HourChart, LastScans, SignOutButton, Spark } from "@/features/crew/parts";
import { dayLabel, Ic, P } from "@/features/crew/ui";
import { Team, type StationProps } from "./SqStationD";

// Design: design-ref/SqStationM.dc.html (phone, 390)
export default function SqStationM({ stand }: StationProps) {
  const density = stand.place?.density ?? "free";
  const busiest = stand.byHour.length ? stand.byHour.reduce((a, b) => (b.n > a.n ? b : a)) : null;
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="cmtop">
        {stand.place?.brand ? <span className="cp coral dsp f14">{stand.place.brand.toLowerCase()}</span> : null}
        <div className="col f1">
          <span className="dsp f20 el">{stand.place?.name ?? "Stand"}</span>
          <span className="mut f12 el">{`${dayLabel(new Date())}, ${stand.crew.name} on ${stand.crew.standCode}`}</span>
        </div>
      </div>
      <div className="col g14" style={{ padding: "16px" }}>
        <div className="gr c2">
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">Scans today</span>
              {stand.last10 > 0 ? (
                <span className="f12 sb ok rw g2">
                  <Ic d="M12 19V5M6 11l6-6 6 6" size={12} />
                  {stand.last10}
                </span>
              ) : null}
            </span>
            <span className="dsp f30">{stand.scansToday}</span>
            <Spark byHour={stand.byHour} />
          </div>
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">Left in stock</span>
            </span>
            <span className="dsp f30">
              {stand.stock}
              <span className="f14 mut sb" style={{ marginLeft: "4px" }}>{`of ${stand.total}`}</span>
            </span>
          </div>
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">Held</span>
              <span className={"f12 sb rw g2 " + (density === "free" ? "ok" : "")}>{DENSITY_LABEL[density] ?? density}</span>
            </span>
            <span className="dsp f30">
              {stand.held}
              <span className="f14 mut sb" style={{ marginLeft: "4px" }}>fans</span>
            </span>
          </div>
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">Scans in all</span>
            </span>
            <span className="dsp f30">
              {stand.scansAll}
              <span className="f14 mut sb" style={{ marginLeft: "4px" }}>here</span>
            </span>
          </div>
        </div>
        <DropCards stand={stand} stack />
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">Scans by hour</h2>
            </div>
            <span className="mut f13">{busiest ? `Busiest around ${busiest.hour}:00` : "Today"}</span>
          </div>
          <HourChart byHour={stand.byHour} />
        </section>
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">Last scans</h2>
            </div>
            <Link className="sb f14 lime rw g4" href="/crew/station?all=1">
              {`All ${stand.scansAll}`}
              <Ic d="M9 5l7 7-7 7" size={14} />
            </Link>
          </div>
          <LastScans scans={stand.lastScans} />
        </section>
        <section className="card col g12" style={{ padding: "18px" }}>
          <div className="col g2">
            <h2 className="b f16">How busy is it</h2>
            <span className="mut f13">Fans see this on the map</span>
          </div>
          <DensityControl density={density} />
        </section>
        <section className="card" style={{ padding: "18px" }}>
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
