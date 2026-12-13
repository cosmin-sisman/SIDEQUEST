import { fmt } from "@/lib/levels";
import { FanTabBar } from "@/components/shell/FanTabBar";
import { H2 } from "@/features/quests/parts";
import { SeasonAbout, SeasonChapters, SeasonBoard, SeasonHero, SeasonOthers, SeasonTiers } from "@/features/quests/views";
import type { SeasonView } from "@/features/quests/queries";

// Design: design-ref/SqSeasonM.dc.html (phone, 390). Content comes from features/quests/queries.ts loadSeason().
export default function SqSeasonM(v: SeasonView) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f36">Your season</h1>
          <span className="mono lime f16">{fmt(v.fan.season_xp)}</span>
        </div>
      </div>
      <div className="px col g14" style={{ paddingTop: "16px" }}>
        <SeasonHero v={v} />
        <SeasonAbout v={v} />
        {v.chapters.length ? <H2>Chapters</H2> : null}
        <SeasonChapters v={v} />
        <H2>Tiers and rewards</H2>
        <SeasonTiers v={v} />
        <H2 note={`You are number ${fmt(v.rank)}`}>Leaderboard</H2>
        <SeasonBoard v={v} />
        <H2>More to play</H2>
        <SeasonOthers v={v} />
      </div>
      <FanTabBar active="Quests" />
    </div>
  );
}
