import { BrandTabBar } from "@/components/shell/BrandTabBar";
import { DailyChart } from "@/features/brand/parts";
import { PerQuest, ReportKpis, RewardRates, TopPlaces, type BReportProps } from "./SqBReportD";

// Design: design-ref/SqBReportM.dc.html (phone, 390)
export default function SqBReportM({ b }: BReportProps) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="cmtop">
        <span className="it dsp f16" style={{ width: "36px", height: "36px", borderRadius: "11px", background: "#ff5b3a", color: "#100c24" }}>
          {b.brand.slice(0, 1).toLowerCase()}
        </span>
        <div className="col f1">
          <span className="dsp f20 el">Report</span>
          <span className="mut f12 el">{`${b.eventName}, so far`}</span>
        </div>
        <a className="ib sm line" aria-label="Download the report" href={`/brand/report/download?brand=${encodeURIComponent(b.brand)}`} download>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
          </svg>
        </a>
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
