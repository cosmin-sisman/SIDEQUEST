import { DShell, H2 } from "@/features/quests/parts";
import { StreakFreezes, StreakHero, StreakMilestones, StreakPick, StreakMonth } from "@/features/quests/views";
import type { StreakView } from "@/features/quests/queries";

// Design: design-ref/SqStreakD.dc.html (desktop, 1440). Content comes from features/quests/queries.ts loadStreak().
export default function SqStreakD(v: StreakView) {
  return (
    <DShell title="Streak" back="/season" fan={v.fan}>
      <div className="dcols">
        <div className="col g16" style={{ minWidth: "0" }}>
          <StreakHero v={v} />
          <H2 note="one quest a day">{v.monthName}</H2>
          <div style={{ maxWidth: "560px" }}>
            <StreakMonth v={v} />
          </div>
          <H2>Milestones</H2>
          <StreakMilestones v={v} />
        </div>
        <div className="col g16" style={{ minWidth: "0" }}>
          <StreakPick v={v} />
          <StreakFreezes v={v} />
        </div>
      </div>
    </DShell>
  );
}
