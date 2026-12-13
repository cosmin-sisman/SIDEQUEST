import { obj } from "@/lib/types";
import { askRestock, crewSignOut, setDensity, toggleDrop } from "./actions";
import type { Scan, StandData } from "./queries";
import { hhmm, Ic, P, pct } from "./ui";

export function LastScans({ scans }: { scans: Scan[] }) {
  if (!scans.length) return <p className="mut f13" style={{ padding: "12px 0" }}>No scans at this stand yet. The first one shows up here.</p>;
  return (
    <>
      {scans.map((s, i) => (
        <div key={s.code} className="rw g12" style={{ padding: "10px 0", borderTop: i ? "1px solid #3a3368" : undefined }}>
          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: s.colour, fontSize: "14px" }}>
            {s.firstName.slice(0, 1).toUpperCase()}
          </span>
          <span className="col f1" style={{ minWidth: 0 }}>
            <span className="b f14 el">{s.firstName}</span>
            <span className="mut f12 el">{s.reward}</span>
          </span>
          <span className="col ae">
            <span className="mono f12 mut">{hhmm(s.at)}</span>
            <Ic d={P.check} size={14} stroke="#3ddc84" />
          </span>
        </div>
      ))}
    </>
  );
}

export function StockList({ rewards }: { rewards: StandData["rewards"] }) {
  if (!rewards.length) return <p className="mut f13">No reward is picked up at this stand yet.</p>;
  return (
    <>
      {rewards.map((r) => (
        <div key={r.id} className="col g10">
          <div className="rw jb g12">
            <span className="b el">{r.name}</span>
            <span className="mono f14" style={{ whiteSpace: "nowrap" }}>
              <span className="lime">{r.stock ?? 0}</span>
              {` of ${r.stock_total ?? 0}`}
            </span>
          </div>
          <div className="pb" style={{ height: "8px", background: "#262050" }}>
            <i style={{ width: `${pct(r.stock ?? 0, r.stock_total ?? 0)}%`, background: "#d4ff3a" }} />
          </div>
          <div className="rw jb f13 mut">
            <span>{r.handedToday} handed out today</span>
            <span>{r.held} held for fans on their way</span>
          </div>
        </div>
      ))}
    </>
  );
}

const LEVELS = [
  { v: "free", label: "Free" },
  { v: "busy", label: "Busy" },
  { v: "full", label: "Full" },
];

/** Free / busy / full: writes places.density, which fans see on the map. */
export function DensityControl({ density }: { density: string | null }) {
  return (
    <form action={setDensity} className="sg full" role="group" aria-label="How busy the stand is">
      {LEVELS.map((l) => (
        <button key={l.v} type="submit" name="density" value={l.v} aria-pressed={density === l.v} style={{ flex: 1, border: 0, padding: "8px 16px", borderRadius: "999px", fontSize: "14px", fontWeight: 600, background: density === l.v ? "#f7f3ea" : "transparent", color: density === l.v ? "#100c24" : "#a9a3c9" }}>
          {l.label}
        </button>
      ))}
    </form>
  );
}

export function SignOutButton({ className = "bt sec md full" }: { className?: string }) {
  return (
    <form action={crewSignOut}>
      <button type="submit" className={className}>
        <Ic d={P.out} />
        End shift and sign out
      </button>
    </form>
  );
}

/** When the stock runs out at today's pace (scans per hour since the first scan of the day). */
function pace(r: StandData["rewards"][number], stand: StandData): string {
  const stock = r.stock ?? 0;
  if (stock <= 0) return "Out of stock";
  if (!r.handedToday || !stand.byHour.length) return "No scans yet today";
  const nowH = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Bucharest", hour: "2-digit", hour12: false }).format(new Date()));
  const hours = Math.max(1, ((nowH - Number(stand.byHour[0].hour) + 24) % 24) + 1);
  const left = stock / (r.handedToday / hours);
  if (left > 18) return "At this pace it lasts all night";
  return `At this pace it runs out around ${hhmm(new Date(Date.now() + left * 3600e3).toISOString())}`;
}

/** The designed "Tonight's drop" card, one per reward picked up at the stand, with the two real actions. */
export function DropCards({ stand, stack }: { stand: StandData; stack?: boolean }) {
  if (!stand.rewards.length) {
    return (
      <div className="card col g12" style={{ padding: "18px" }}>
        <span className="b f16">{"Tonight's drop"}</span>
        <p className="mut f13">No reward is picked up at this stand yet.</p>
      </div>
    );
  }
  return (
    <>
      {stand.rewards.map((r, i) => {
        const stock = r.stock ?? 0;
        const paused = r.status === "paused";
        const asked = obj(r.data).restock_requested_at as string | undefined;
        return (
          <div key={r.id} className="card col g12" style={{ padding: "18px" }}>
            <div className="rw jb g12">
              <span className="col" style={{ minWidth: 0 }}>
                <span className="b f16">{i === 0 ? "Tonight's drop" : "Also at this stand"}</span>
                <span className="mut f13">{r.description ? `${r.name}: ${r.description}` : r.name}</span>
              </span>
              <span className={"cp " + (!paused && stock > 0 ? "ok" : "busy")}>{paused ? "Paused" : stock > 0 ? "Open" : "Empty"}</span>
            </div>
            <div className="pb" style={{ height: "10px", background: "#262050" }}>
              <i style={{ width: `${pct(stock, r.stock_total ?? 0)}%`, background: "#d4ff3a" }} />
            </div>
            <div className="rw jb f13 g12">
              <span className="mut">{`${stock} left, ${r.held} held`}</span>
              <span className="mut" style={{ textAlign: "right" }}>{pace(r, stand)}</span>
            </div>
            <div className={stack ? "col g8" : "rw g10"}>
              <form action={toggleDrop} style={{ display: "contents" }}>
                <input type="hidden" name="reward" value={r.id} />
                <button type="submit" className={"bt sec md" + (stack ? " full" : "")}>
                  <Ic d="M7 4v16M17 4v16" />
                  {paused ? "Open the drop again" : "Pause the drop"}
                </button>
              </form>
              <form action={askRestock} style={{ display: "contents" }}>
                <input type="hidden" name="reward" value={r.id} />
                <button type="submit" className={"bt line md" + (stack ? " full" : "")}>
                  <Ic d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
                  {asked ? `Restock asked at ${hhmm(asked)}` : "Ask for a restock"}
                </button>
              </form>
            </div>
          </div>
        );
      })}
    </>
  );
}

/** Scans by hour as the designed bar chart: the busiest hour in lime. */
export function HourChart({ byHour }: { byHour: StandData["byHour"] }) {
  if (!byHour.length) return <p className="mut f13">No scans yet today.</p>;
  const max = Math.max(...byHour.map((h) => h.n), 1);
  const slot = 420 / byHour.length;
  const w = Math.min(45.5, slot * 0.65);
  return (
    <svg role="img" aria-label="Scans by hour" viewBox="0 0 420 150" style={{ width: "100%", height: "auto" }}>
      {byHour.map((h, i) => {
        const bh = Math.max(4, (h.n / max) * 122);
        const cx = slot * i + slot / 2;
        return (
          <g key={h.hour}>
            <rect x={cx - w / 2} y={128 - bh} width={w} height={bh} rx={6} fill={h.n === max ? "#d4ff3a" : "#8c6bff"} />
            <text x={cx} y={145} textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">
              {h.hour}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** The small trend line under "Scans today" (scans per hour). */
export function Spark({ byHour }: { byHour: StandData["byHour"] }) {
  if (byHour.length < 2) return null;
  const max = Math.max(...byHour.map((h) => h.n), 1);
  const line = byHour.map((h, i) => `${i ? "L" : "M"}${((i / (byHour.length - 1)) * 120).toFixed(1)} ${(26 - (h.n / max) * 22).toFixed(1)}`).join(" ");
  return (
    <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
      <path d={`${line} L120 30 L0 30 Z`} fill="#d4ff3a" opacity="0.14" />
      <path d={line} fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export const DENSITY_LABEL: Record<string, string> = { free: "No queue", busy: "Busy", full: "Full" };
