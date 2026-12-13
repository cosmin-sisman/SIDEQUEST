import Link from "next/link";
import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { FanSidebar } from "@/components/shell/FanSidebar";
import { DTop, LevelCard, LevelHero, LevelNote } from "@/features/rewards/parts";
import type { LevelsData } from "@/features/rewards/queries";

// Design: design-ref/SqLevelsD.dc.html (desktop, 1440)
export default function SqLevelsD(d: LevelsData) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "100vh" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Rewards" />
        <div style={{ minWidth: "0" }}>
          <DTop head={d} title="Levels and perks" back="/rewards" />
          <div className="dcont">
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
                <div className="gr c2" style={{ gap: "16px" }}>
                  {d.ladder.map((l) => (
                    <LevelCard key={l.name} l={l} />
                  ))}
                </div>
                <LevelNote />
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <LevelHero d={d} big />
                <div className="card" style={{ padding: "16px" }}>
                  <span className="b f16">{d.level.next ? `Fastest ways to ${d.level.next}` : "Biggest quests right now"}</span>
                  <div className="col g10" style={{ marginTop: "12px" }}>
                    {d.fastest.length ? (
                      d.fastest.map((q) => (
                        <Link key={q.key} className="card rw g12" href={q.href} style={{ padding: "10px", borderRadius: "20px" }}>
                          <img className="th" src={media(q.img)} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                          <span className="col f1 g6" style={{ minWidth: "0" }}>
                            <span className="rw jb g8">
                              <span className="b el">{q.title}</span>
                              <span className="mono lime f14 nw">+{fmt(q.xp)} XP</span>
                            </span>
                            <span className="mut f13 el">{q.sub}</span>
                          </span>
                        </Link>
                      ))
                    ) : (
                      <span className="mut f13">You finished every live quest. New ones land during the event.</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
