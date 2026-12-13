import { crewSignOut, setDensity } from "./actions";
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
