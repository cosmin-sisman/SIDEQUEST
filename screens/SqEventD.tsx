import Link from "next/link";
import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { Ico } from "@/features/home/icons";
import { DShell, Empty, Head, LiveBanner, RowCard, ShowRow, TileCard } from "@/features/home/ui";
import type { EventData } from "@/features/home/queries";

// Design: design-ref/SqEventD.dc.html (desktop, 1440)
export default function SqEventD({ fan, event, counts, featured, quests, live, now, next }: EventData) {
  const stage = [...now, ...next];
  const stats: [string, number][] = [["Quests live", counts.quests], ["Places", counts.places], ["Fans playing", counts.fans], ["Prizes left", counts.prizes]];
  return (
    <DShell active={event.name} title={event.name} sub={[event.dates, event.venue, event.city].filter(Boolean).join(", ")} fan={fan}>
      <div className="dcols">
        <div className="col g24" style={{ minWidth: "0" }}>
          <div className="ph" style={{ height: "340px" }}>
            <img src={media(event.img)} alt="" style={{ objectPosition: "center 70%" }} />
            <div className="scr" />
            <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
              {event.when}
            </span>
            <div className="col g10" style={{ position: "absolute", left: "18px", right: "18px", bottom: "16px" }}>
              <h2 className="dsp f56">{event.name}</h2>
              {event.description ? (
                <span className="f14" style={{ color: "#d9d4ee", maxWidth: "620px" }}>
                  {event.description}
                </span>
              ) : null}
            </div>
          </div>
          <div className="gr c4">
            {stats.map(([label, n]) => (
              <div key={label} className="card col g4" style={{ padding: "16px 18px" }}>
                <span className="mut f13">{label}</span>
                <span className="dsp f32 lime">{fmt(n)}</span>
              </div>
            ))}
          </div>
          <div className="col g12">
            <Head
              title="Quests here"
              right={
                <Link className="sb f14 lime rw g4" href="/quests">
                  All quests
                  <Ico k="i6" s={14} />
                </Link>
              }
            />
            {quests.length ? (
              <div className="gr c2">
                {quests.map((q) => (
                  <RowCard key={q.id} q={q} />
                ))}
              </div>
            ) : featured ? null : (
              <Empty title="No quests are live yet" text="Quests show up here when the organisers publish them." />
            )}
          </div>
        </div>
        <div className="col g16" style={{ minWidth: "0" }}>
          {live ? <LiveBanner live={live} /> : null}
          {featured ? <TileCard q={featured} h={220} size="f24" /> : null}
          <div className="card" style={{ padding: "16px 18px 8px" }}>
            <div className="rw jb" style={{ marginBottom: "4px" }}>
              <span className="b f16">On stage</span>
              <Link className="sb f14 lime rw g4" href="/schedule">
                Schedule
                <Ico k="i6" s={14} />
              </Link>
            </div>
            {stage.length ? stage.map((s, i) => <ShowRow key={s.id} s={s} first={i === 0} />) : <span className="mut f13" style={{ display: "block", padding: "10px 0" }}>Nothing on stage right now.</span>}
          </div>
          <Link className="card rw g12" href="/map" style={{ padding: "14px 16px" }}>
            <Ico k="i26" s={22} c="#d4ff3a" />
            <span className="col f1">
              <span className="b">Map</span>
              <span className="mut f13">{fmt(counts.places)} places, live crowd levels</span>
            </span>
            <Ico k="i6" s={18} c="#a9a3c9" />
          </Link>
        </div>
      </div>
    </DShell>
  );
}
