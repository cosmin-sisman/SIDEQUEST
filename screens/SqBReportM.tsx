import { BrandTabBar } from "@/components/shell/BrandTabBar";
import { DailyChart } from "@/features/brand/parts";
import { PerQuest, ReportKpis, RewardRates, TopPlaces, type BReportProps } from "./SqBReportD";

// Design: design-ref/SqBReportM.dc.html (phone, 390)
export default function SqBReportM({ b }: BReportProps) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="mhd">
        <span className="col">
          <span className="dsp f26">Report</span>
          <span className="mut f12">{`${b.brand} at ${b.eventName}. Totals only.`}</span>
        </span>
      </div>
      <div className="px col g14" style={{ paddingTop: "16px" }}>
        <div className="gr c2">
          <ReportKpis b={b} />
        </div>
        <section className="card" style={{ padding: "16px" }}>
          <h2 className="b f16" style={{ marginBottom: "12px" }}>Completions per quest</h2>
          <PerQuest b={b} />
        </section>
        <section className="card" style={{ padding: "16px" }}>
          <h2 className="b f16" style={{ marginBottom: "12px" }}>Per day</h2>
          <DailyChart daily={b.daily} />
        </section>
        <section className="card" style={{ padding: "16px" }}>
          <h2 className="b f16" style={{ marginBottom: "6px" }}>Prizes collected</h2>
          <RewardRates b={b} />
        </section>
        <section className="card" style={{ padding: "16px" }}>
          <h2 className="b f16" style={{ marginBottom: "12px" }}>Top places</h2>
          <TopPlaces b={b} />
        </section>
      </div>
      <BrandTabBar active="Report" />
    </div>
  );
}
