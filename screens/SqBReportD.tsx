import { BrandSidebar } from "@/components/shell/BrandSidebar";
import { DailyChart, Kpi } from "@/features/brand/parts";
import type { BrandData } from "@/features/brand/queries";
import { pct } from "@/features/crew/ui";
import { fmt } from "@/lib/levels";

export type BReportProps = { b: BrandData };

export function ReportKpis({ b }: BReportProps) {
  return (
    <>
      <Kpi label="Reach" value={fmt(b.kpis.reach)} of="fans played" />
      <Kpi label="Quests finished" value={fmt(b.kpis.finished)} of={`of ${fmt(b.kpis.started)} started`} />
      <Kpi label="Prizes collected" value={fmt(b.kpis.redeemed)} of={`of ${fmt(b.kpis.issued)} won`} />
      <Kpi label="Redemption rate" value={`${b.kpis.rate}%`} />
    </>
  );
}

export function PerQuest({ b }: BReportProps) {
  const rows = b.quests.filter((q) => q.status !== "pending" && q.status !== "draft");
  if (!rows.length) return <p className="mut f13">No live quest yet. Numbers show up once fans can play.</p>;
  const max = Math.max(1, ...rows.map((q) => q.started));
  return (
    <div className="col g12">
      {rows.map((q) => (
        <div key={q.id} className="col g6">
          <div className="rw jb f13 g12">
            <span className="sb el">{q.title}</span>
            <span className="mono" style={{ whiteSpace: "nowrap" }}>{`${fmt(q.finished)} of ${fmt(q.started)}`}</span>
          </div>
          <div className="pb" style={{ height: "22px", background: "#262050", borderRadius: "9px", position: "relative" }}>
            <i style={{ width: `${Math.max(2, (q.started / max) * 100)}%`, background: "#ff5b3a", borderRadius: "9px", opacity: ".45" }} />
            <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${Math.max(q.finished ? 2 : 0, (q.finished / max) * 100)}%`, background: "#ff5b3a", borderRadius: "9px" }} />
          </div>
          <span className="mono f12 mut">{`${pct(q.finished, q.started)}% of those who started finished`}</span>
        </div>
      ))}
    </div>
  );
}

export function TopPlaces({ b }: BReportProps) {
  if (!b.places.length) return <p className="mut f13">No steps passed at a place yet.</p>;
  const max = Math.max(1, ...b.places.map((p) => p.n));
  const colours = ["#ff5b3a", "#ffc83a", "#4cd3ff", "#d4ff3a", "#8c6bff"];
  return (
    <div className="col g10">
      {b.places.map((p, i) => (
        <div key={p.name} className="rw g12 f13">
          <span className="sb el" style={{ width: "110px", flexShrink: "0" }}>{p.name}</span>
          <span className="f1">
            <div className="pb" style={{ height: "10px", background: "#262050" }}>
              <i style={{ width: `${(p.n / max) * 100}%`, background: colours[i % colours.length] }} />
            </div>
          </span>
          <span className="mono f12" style={{ width: "44px", textAlign: "right" }}>{fmt(p.n)}</span>
        </div>
      ))}
    </div>
  );
}

export function RewardRates({ b }: BReportProps) {
  if (!b.rewards.length) return <p className="mut f13">No prizes yet.</p>;
  return (
    <>
      {b.rewards.map((r, i) => (
        <div key={r.id} className="rw jb f14 g12" style={{ padding: "10px 0", borderTop: i ? "1px solid #2a2450" : undefined }}>
          <span className="col" style={{ minWidth: 0 }}>
            <span className="sb el">{r.name}</span>
            <span className="mut f12">{`${r.redeemed} collected of ${r.issued} won, ${r.stock} left`}</span>
          </span>
          <span className="mono f17 lime">{`${pct(r.redeemed, r.issued)}%`}</span>
        </div>
      ))}
    </>
  );
}

// Design: design-ref/SqBReportD.dc.html (desktop, 1440)
export default function SqBReportD({ b }: BReportProps) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "100vh" }}>
        <BrandSidebar active="Report" />
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">Report</h1>
              <span className="mut f13">Totals only. Fans are never listed by name.</span>
            </div>
            <span className="cp sur">{`${b.brand} at ${b.eventName}, so far`}</span>
            <a className="bt md sec" href={`/brand/report/download?brand=${encodeURIComponent(b.brand)}`} download>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
              </svg>
              Download the report
            </a>
          </header>
          <div className="ccont col g20" style={{ paddingBottom: "28px" }}>
            <div className="gr c4">
              <ReportKpis b={b} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) minmax(0,1fr) minmax(0,1fr)", gap: "20px", alignItems: "start" }}>
              <section className="card" style={{ padding: "18px" }}>
                <div className="col g2" style={{ marginBottom: "14px" }}>
                  <h2 className="b f16">Completions per quest</h2>
                  <span className="mut f13">Finished, out of fans who started</span>
                </div>
                <PerQuest b={b} />
              </section>
              <div className="col g20">
                <section className="card" style={{ padding: "18px" }}>
                  <div className="col g2" style={{ marginBottom: "14px" }}>
                    <h2 className="b f16">Per day</h2>
                    <span className="mut f13">Last 7 days</span>
                  </div>
                  <DailyChart daily={b.daily} height={130} />
                </section>
              </div>
              <div className="col g20">
                <section className="card" style={{ padding: "18px" }}>
                  <h2 className="b f16" style={{ marginBottom: "8px" }}>Prizes collected</h2>
                  <RewardRates b={b} />
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="col g2" style={{ marginBottom: "14px" }}>
                    <h2 className="b f16">Top places</h2>
                    <span className="mut f13">Where fans passed your steps</span>
                  </div>
                  <TopPlaces b={b} />
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
