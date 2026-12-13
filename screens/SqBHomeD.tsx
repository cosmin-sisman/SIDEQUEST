import Link from "next/link";
import { BrandSidebar } from "@/components/shell/BrandSidebar";
import { DailyChart, Kpis, NewQuestLink, QuestRows, StockRows } from "@/features/brand/parts";
import type { BrandData } from "@/features/brand/queries";
import { Ic, P } from "@/features/crew/ui";

export type BHomeProps = { b: BrandData; sent?: boolean };
const DENSITY: Record<string, string> = { free: "No queue", busy: "Busy", full: "Full" };

export function StandNow({ b }: { b: BrandData }) {
  return (
    <>
      <div className="kv" style={{ padding: "7px 0" }}>
        <span className="mut">Crew at the stand</span>
        <span className="sb">{b.crew.length ? b.crew.join(", ") : "Nobody assigned"}</span>
      </div>
      <div className="kv" style={{ padding: "7px 0" }}>
        <span className="mut">Stand right now</span>
        <span className="sb">{b.standDensity ? DENSITY[b.standDensity] ?? b.standDensity : "No stand"}</span>
      </div>
      <div className="kv" style={{ padding: "7px 0" }}>
        <span className="mut">Tickets held, not collected yet</span>
        <span className="sb">{b.rewards.reduce((s, r) => s + r.held, 0)}</span>
      </div>
    </>
  );
}

export function SentNote({ sent }: { sent?: boolean }) {
  if (!sent) return null;
  return (
    <div className="card vio rw g10" role="status" style={{ padding: "14px 18px" }}>
      <Ic d={P.send} />
      <span className="sb f14">Sent. Your quest is waiting for approval from the organizer.</span>
    </div>
  );
}

// Design: design-ref/SqBHomeD.dc.html (desktop, 1440)
export default function SqBHomeD({ b, sent }: BHomeProps) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "959px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "100vh" }}>
        <BrandSidebar active="Home" />
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">{`${b.brand} at ${b.eventName}`}</h1>
              <span className="mut f13">{b.day}</span>
            </div>
            <NewQuestLink />
          </header>
          <div className="ccont col g20" style={{ paddingBottom: "28px" }}>
            <SentNote sent={sent} />
            <div className="gr c4">
              <Kpis b={b} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 360px", gap: "20px", alignItems: "start" }}>
              <div className="col g20">
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <h2 className="b f16">Your quests</h2>
                    <NewQuestLink className="bt xs" />
                  </div>
                  <QuestRows quests={b.quests} />
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <h2 className="b f16">Last 7 days</h2>
                    <Link className="sb f14 lime rw g4" href="/brand/report">
                      Open the report
                      <Ic d={P.arrow} size={14} />
                    </Link>
                  </div>
                  <DailyChart daily={b.daily} />
                </section>
              </div>
              <div className="col g20">
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <h2 className="b f16">Stock</h2>
                    <span className={"cp sm " + (b.kpis.stock > 0 ? "ok" : "busy")}>{b.kpis.stock > 0 ? "Open" : "Empty"}</span>
                  </div>
                  <StockRows rewards={b.rewards} />
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <h2 className="b f16">At the stand now</h2>
                    <Link className="sb f14 lime rw g4" href="/crew">
                      Open the scanner
                      <Ic d={P.arrow} size={14} />
                    </Link>
                  </div>
                  <StandNow b={b} />
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
