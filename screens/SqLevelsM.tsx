import Link from "next/link";
import { Ico, LevelCard, LevelHero, LevelNote, P } from "@/features/rewards/parts";
import type { LevelsData } from "@/features/rewards/queries";

// Design: design-ref/SqLevelsM.dc.html (phone, 390)
export default function SqLevelsM(d: LevelsData) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "100dvh", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="mhd" style={{}}>
        <Link className="ib" href="/rewards" aria-label="Back">
          <Ico d={P.back} />
        </Link>
        <span className="b f16">Levels</span>
        <span style={{ width: "44px" }} />
      </div>
      <div className="px col g12" style={{ paddingTop: "18px" }}>
        <LevelHero d={d} />
        {d.ladder.map((l) => (
          <LevelCard key={l.name} l={l} />
        ))}
        <LevelNote />
      </div>
    </div>
  );
}
