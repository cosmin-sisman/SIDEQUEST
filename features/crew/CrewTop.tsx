import Link from "next/link";
import type { StandData } from "./queries";
import { Ic, Logo, P } from "./ui";

/** Desktop top bar of the crew screens. */
export function CrewTop({ active, stand }: { active: "Scan" | "Stand" | "Shift"; stand: Pick<StandData, "crew" | "place"> }) {
  const tab = (label: "Scan" | "Stand" | "Shift", href: string, d: string) => (
    <Link className={"cp lg " + (active === label ? "on" : "sur")} href={href}>
      <Ic d={d} size={16} />
      {label}
    </Link>
  );
  return (
    <div className="ftop" style={{ flexShrink: 0 }}>
      <span className="rw g14">
        <Logo />
        {stand.place?.brand ? <span className="cp coral dsp f14">{stand.place.brand.toLowerCase()}</span> : null}
        <span className="col">
          <span className="b f14">{stand.place?.name ?? "Stand"}</span>
          <span className="mut f12 mono">{stand.crew.standCode}</span>
        </span>
      </span>
      <span className="rw g8">
        {tab("Scan", "/crew/scan", P.scan)}
        {tab("Stand", "/crew/station", P.stand)}
        {tab("Shift", "/crew?shift=1", P.person)}
      </span>
      <span className="rw g14">
        <span className="rw g8 f13 sb ok">
          <span className="live" />
          {stand.crew.name}
        </span>
        <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#ffc83a", fontSize: "15px" }}>
          {stand.crew.name.slice(0, 1).toUpperCase()}
        </span>
      </span>
    </div>
  );
}
