import Link from "next/link";
import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { Ic, P, pct, shortDay } from "@/features/crew/ui";
import type { BrandData } from "./queries";

const STATUS: Record<string, { label: string; cls: string; note: string }> = {
  live: { label: "Live", cls: "ok", note: "started" },
  pending: { label: "Waiting for approval", cls: "busy", note: "waiting" },
  draft: { label: "Draft", cls: "", note: "not sent" },
  paused: { label: "Paused", cls: "busy", note: "started" },
  ended: { label: "Ended", cls: "", note: "started" },
};

export function QuestRows({ quests }: { quests: BrandData["quests"] }) {
  if (!quests.length) return <p className="mut f13" style={{ padding: "12px 0" }}>No quests yet. Send the first one for approval.</p>;
  return (
    <>
      {quests.map((q) => {
        const s = STATUS[q.status] ?? { label: q.status, cls: "", note: "started" };
        const counted = q.status === "live" || q.status === "paused" || q.status === "ended";
        return (
          <Link key={q.id} className="rw g12" href="/brand/report" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
            <img className="th" src={media(q.img)} alt="" style={{ width: "52px", height: "52px", borderRadius: "13px", objectPosition: "center", background: "#262050", flexShrink: 0 }} />
            <span className="col f1 g2" style={{ minWidth: 0 }}>
              <span className="rw g8 wr">
                <span className="b">{q.title}</span>
                <span className={"cp sm " + s.cls}>{s.label}</span>
              </span>
              <span className="mut f13 el">{q.summary ?? `${q.steps} ${q.steps === 1 ? "step" : "steps"}`}</span>
            </span>
            <span className="col ae">
              <span className="mono f15">{counted ? fmt(q.started) : ""}</span>
              <span className="mut f12">{counted ? `${q.finished} finished` : s.note}</span>
            </span>
          </Link>
        );
      })}
    </>
  );
}

export function StockRows({ rewards }: { rewards: BrandData["rewards"] }) {
  if (!rewards.length) return <p className="mut f13">No prize stock yet. It comes with your first quest.</p>;
  return (
    <div className="col g14">
      {rewards.map((r) => (
        <div key={r.id} className="col g10">
          <div className="rw jb g12">
            <span className="b f14 el">{r.name}</span>
            <span className="mono f14" style={{ whiteSpace: "nowrap" }}>
              <span className="lime">{r.stock}</span>
              {` of ${r.total}`}
            </span>
          </div>
          <div className="pb" style={{ height: "10px", background: "#262050" }}>
            <i style={{ width: `${pct(r.stock, r.total)}%`, background: "#d4ff3a" }} />
          </div>
          <div className="rw jb f13 mut">
            <span>{`${r.held} held for fans on their way`}</span>
            <span>{`${r.redeemed} collected`}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Bars per day from real counts: quest steps passed and prizes collected. */
export function DailyChart({ daily, height = 120 }: { daily: BrandData["daily"]; height?: number }) {
  const max = Math.max(1, ...daily.map((d) => Math.max(d.completions, d.redeemed)));
  return (
    <div className="col g10">
      <div className="rw g8" style={{ alignItems: "flex-end", height }}>
        {daily.map((d) => (
          <span key={d.day} className="col ac g4 f1" style={{ height: "100%", justifyContent: "flex-end" }}>
            <span className="mono f12">{d.completions}</span>
            <span className="rw g2" style={{ alignItems: "flex-end", width: "100%", justifyContent: "center" }}>
              <span style={{ width: "40%", height: `${Math.max(4, (d.completions / max) * (height - 50))}px`, background: "#ff5b3a", borderRadius: "6px" }} />
              <span style={{ width: "40%", height: `${Math.max(4, (d.redeemed / max) * (height - 50))}px`, background: "#d4ff3a", borderRadius: "6px" }} />
            </span>
            <span className="mono f12 mut">{shortDay(d.day)}</span>
          </span>
        ))}
      </div>
      <div className="rw g14 f12 mut">
        <span className="rw g6"><span style={{ width: 10, height: 10, borderRadius: 3, background: "#ff5b3a" }} />Steps passed</span>
        <span className="rw g6"><span style={{ width: 10, height: 10, borderRadius: 3, background: "#d4ff3a" }} />Prizes collected</span>
      </div>
    </div>
  );
}

export function Kpi({ label, value, of }: { label: string; value: string; of?: string }) {
  return (
    <div className="kpi">
      <span className="rw jb">
        <span className="mut f13 sb">{label}</span>
      </span>
      <span className="dsp f30">
        {value}
        {of ? <span className="f14 mut sb" style={{ marginLeft: "4px" }}>{of}</span> : null}
      </span>
    </div>
  );
}

export function Kpis({ b }: { b: BrandData }) {
  return (
    <>
      <Kpi label={`Fans who played ${b.brand} quests`} value={fmt(b.kpis.reach)} />
      <Kpi label="Quests finished" value={fmt(b.kpis.finished)} of={`of ${fmt(b.kpis.started)} started`} />
      <Kpi label="Prizes collected" value={fmt(b.kpis.redeemed)} of={`of ${fmt(b.kpis.issued)} won`} />
      <Kpi label="Stock left" value={fmt(b.kpis.stock)} of={`of ${fmt(b.kpis.total)}`} />
    </>
  );
}

export function NewQuestLink({ className = "bt md" }: { className?: string }) {
  return (
    <Link className={className} href="/brand/new">
      <Ic d={P.plus} size={16} />
      New quest
    </Link>
  );
}
