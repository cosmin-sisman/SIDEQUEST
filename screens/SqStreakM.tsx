import Link from "next/link";
import { FanTabBar } from "@/components/shell/FanTabBar";
import { H2, Ic } from "@/features/quests/parts";
import { StreakFreezes, StreakHero, StreakMilestones, StreakPick, StreakMonth } from "@/features/quests/views";
import type { StreakView } from "@/features/quests/queries";

// Design: design-ref/SqStreakM.dc.html (phone, 390). Content comes from features/quests/queries.ts loadStreak().
export default function SqStreakM(v: StreakView) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="mhd" style={{}}>
        <Link className="ib" href="/season" aria-label="Back">
          <Ic n="back" />
        </Link>
        <span className="b f16">Streak</span>
        <Link className="ib" href="/help" aria-label="How it works">
          <Ic n="help" />
        </Link>
      </div>
      <div className="px col g14" style={{ paddingTop: "18px" }}>
        <StreakHero v={v} />
        <StreakPick v={v} />
        <H2 note="one quest a day">{v.monthName}</H2>
        <StreakMonth v={v} />
        <StreakFreezes v={v} />
        <H2>Milestones</H2>
        <StreakMilestones v={v} />
      </div>
      <FanTabBar active="Quests" />
    </div>
  );
}
