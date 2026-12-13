import { fmt } from "@/lib/levels";
import { DShell, H2 } from "@/features/quests/parts";
import { SeasonAbout, SeasonChapters, SeasonBoard, SeasonHero, SeasonOthers, SeasonTiers } from "@/features/quests/views";
import type { SeasonView } from "@/features/quests/queries";

// Design: design-ref/SqSeasonD.dc.html (desktop, 1440). Content comes from features/quests/queries.ts loadSeason().
export default function SqSeasonD(v: SeasonView) {
  return (
    <DShell title="Your season" fan={v.fan}>
      <div className="dcols">
        <div className="col g16" style={{ minWidth: "0" }}>
          <SeasonHero v={v} />
          <SeasonAbout v={v} />
          {v.chapters.length ? <H2>Chapters</H2> : null}
        <SeasonChapters v={v} />
        <H2>Tiers and rewards</H2>
          <SeasonTiers v={v} />
        </div>
        <div className="col g16" style={{ minWidth: "0" }}>
          <H2 note={`You are number ${fmt(v.rank)}`}>Leaderboard</H2>
          <SeasonBoard v={v} />
          <H2>More to play</H2>
          <SeasonOthers v={v} />
        </div>
      </div>
    </DShell>
  );
}
