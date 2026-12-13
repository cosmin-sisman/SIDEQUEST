import { CrewTop } from "@/features/crew/CrewTop";
import { DensityControl, LastScans, SignOutButton, StockList } from "@/features/crew/parts";
import type { StandData } from "@/features/crew/queries";

export type StationProps = { stand: StandData };

export function HourBars({ byHour }: { byHour: StandData["byHour"] }) {
  if (!byHour.length) return <p className="mut f13">No scans yet today.</p>;
  const max = Math.max(...byHour.map((h) => h.n), 1);
  return (
    <div className="rw g8" style={{ alignItems: "flex-end", height: "110px" }}>
      {byHour.map((h) => (
        <span key={h.hour} className="col ac g4 f1" style={{ height: "100%", justifyContent: "flex-end" }}>
          <span className="mono f12">{h.n}</span>
          <span style={{ width: "100%", height: `${Math.max(6, (h.n / max) * 70)}px`, background: "#d4ff3a", borderRadius: "6px" }} />
          <span className="mono f12 mut">{h.hour}</span>
        </span>
      ))}
    </div>
  );
}

export function Team({ stand }: StationProps) {
  return (
    <>
      {stand.team.map((s) => (
        <div key={s.id} className="rw g12" style={{ padding: "8px 0" }}>
          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: s.id === stand.crew.id ? "#ffc83a" : "#4cd3ff", fontSize: "14px" }}>
            {s.name.slice(0, 1).toUpperCase()}
          </span>
          <span className="col f1">
            <span className="b f14">{s.name}</span>
            <span className="mut f12">{s.role === "crew_lead" ? "Stand lead" : "Crew"}</span>
          </span>
          <span className="cp sm ">{`${s.scans} scans`}</span>
        </div>
      ))}
    </>
  );
}

const DENSITY: Record<string, string> = { free: "No queue", busy: "Busy", full: "Full" };

// Design: design-ref/SqStationD.dc.html (desktop, 1440)
export default function SqStationD({ stand }: StationProps) {
  const density = stand.place?.density ?? "free";
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <CrewTop active="Stand" stand={stand} />
      <div style={{ padding: "24px 40px 32px", maxWidth: "1280px", margin: "0 auto" }}>
        <div className="col g20">
          <div className="gr c4">
            <div className="kpi">
              <span className="rw jb">
                <span className="mut f13 sb">Scans today</span>
              </span>
              <span className="dsp f30">{stand.scansToday}</span>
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
                <span className="mut f13 sb">Held for fans</span>
              </span>
              <span className="dsp f30">
                {stand.held}
                <span className="f14 mut sb" style={{ marginLeft: "4px" }}>on their way</span>
              </span>
            </div>
            <div className="kpi">
              <span className="rw jb">
                <span className="mut f13 sb">Stand right now</span>
              </span>
              <span className="dsp f30">{DENSITY[density] ?? density}</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr)", gap: "20px", alignItems: "start" }}>
            <div className="col g20">
              <div className="card col g14" style={{ padding: "18px" }}>
                <div className="rw jb">
                  <span className="col">
                    <span className="b f16">Stock at this stand</span>
                    <span className="mut f13">It goes down only when you scan a ticket</span>
                  </span>
                  <span className={"cp " + (stand.stock > 0 ? "ok" : "busy")}>{stand.stock > 0 ? "Open" : "Empty"}</span>
                </div>
                <StockList rewards={stand.rewards} />
              </div>
              <section className="card" style={{ padding: "18px" }}>
                <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                  <h2 className="b f16">Scans by hour</h2>
                  <span className="mut f13">Today</span>
                </div>
                <HourBars byHour={stand.byHour} />
              </section>
            </div>
            <section className="card" style={{ padding: "18px" }}>
              <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                <h2 className="b f16">Last scans</h2>
                <span className="mut f13">{`${stand.scansToday} today`}</span>
              </div>
              <LastScans scans={stand.lastScans} />
            </section>
            <div className="col g20">
              <section className="card col g12" style={{ padding: "18px" }}>
                <div className="col g2">
                  <h2 className="b f16">How busy is it</h2>
                  <span className="mut f13">Fans see this on the map</span>
                </div>
                <DensityControl density={density} />
              </section>
              <section className="card" style={{ padding: "18px" }}>
                <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                  <h2 className="b f16">On this stand</h2>
                </div>
                <Team stand={stand} />
                <div style={{ marginTop: "12px" }}>
                  <SignOutButton />
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
