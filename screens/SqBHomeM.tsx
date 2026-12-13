import { BrandTabBar } from "@/components/shell/BrandTabBar";
import { DailyChart, Kpis, NewQuestLink, QuestRows, StockRows } from "@/features/brand/parts";
import { SentNote, StandNow, type BHomeProps } from "./SqBHomeD";

// Design: design-ref/SqBHomeM.dc.html (phone, 390)
export default function SqBHomeM({ b, sent }: BHomeProps) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="mhd">
        <span className="rw g10" style={{ minWidth: 0 }}>
          <span className="it dsp f16" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#ff5b3a", color: "#100c24", flexShrink: 0 }}>
            {b.brand.slice(0, 1).toLowerCase()}
          </span>
          <span className="col" style={{ minWidth: 0 }}>
            <span className="dsp f20 el">{`${b.brand} at ${b.eventName}`}</span>
            <span className="mut f12">{b.day}</span>
          </span>
        </span>
        <NewQuestLink className="bt sm" />
      </div>
      <div className="px col g14" style={{ paddingTop: "16px" }}>
        <SentNote sent={sent} />
        <div className="gr c2">
          <Kpis b={b} />
        </div>
        <section className="card" style={{ padding: "16px 16px 6px" }}>
          <h2 className="b f16" style={{ marginBottom: "10px" }}>Your quests</h2>
          <QuestRows quests={b.quests} />
        </section>
        <section className="card" style={{ padding: "16px" }}>
          <h2 className="b f16" style={{ marginBottom: "12px" }}>Stock</h2>
          <StockRows rewards={b.rewards} />
        </section>
        <section className="card" style={{ padding: "16px" }}>
          <h2 className="b f16" style={{ marginBottom: "12px" }}>Last 7 days</h2>
          <DailyChart daily={b.daily} />
        </section>
        <section className="card" style={{ padding: "16px" }}>
          <h2 className="b f16" style={{ marginBottom: "6px" }}>At the stand now</h2>
          <StandNow b={b} />
        </section>
      </div>
      <BrandTabBar active="Home" />
    </div>
  );
}
