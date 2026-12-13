import Link from "next/link";
import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { FanTabBar } from "@/components/shell/FanTabBar";
import { Ico } from "@/features/home/icons";
import { Empty, Head, LiveBanner, M_STYLE, RowCard, ShowRow, TileCard } from "@/features/home/ui";
import type { EventData } from "@/features/home/queries";

const LINKS: [string, string, string][] = [["Schedule", "/schedule", "i25"], ["Map", "/map", "i26"], ["Wallet", "/rewards", "i27"], ["Friends", "/friends", "i28"]];

// Design: design-ref/SqEventM.dc.html (phone, 390)
export default function SqEventM({ fan, event, counts, featured, quests, live, now, next }: EventData) {
  const stage = [...now, ...next];
  const stats: [string, number][] = [["Quests live", counts.quests], ["Places", counts.places], ["Fans playing", counts.fans], ["Prizes left", counts.prizes]];
  return (
    <div className="sqa sqm" style={M_STYLE}>
      <div className="ph" style={{ height: "250px", borderRadius: "0" }}>
        <img src={media(event.img)} alt="" style={{ objectPosition: "center 70%" }} />
        <div className="scr fade" />
        <div className="rw jb" style={{ position: "absolute", left: "24px", right: "24px", top: "20px" }}>
          <span className="cp glass">{event.when}</span>
          <Link className="cp glass mono" href="/shop">
            <span className="lime">{fmt(fan.points)}</span>
            {" pts"}
          </Link>
        </div>
        <h1 className="dsp f56" style={{ position: "absolute", left: "24px", bottom: "8px" }}>
          {event.name}
        </h1>
      </div>
      <div className="px col g12" style={{ paddingTop: "6px" }}>
        <span className="mut f13">{[event.dates, event.venue, event.city].filter(Boolean).join(", ")}</span>
        {event.description ? <span className="f14">{event.description}</span> : null}
        <div className="gr c4" style={{ gap: "8px" }}>
          {stats.map(([label, n]) => (
            <div key={label} className="card col ac g4" style={{ padding: "12px 4px", borderRadius: "18px" }}>
              <span className="dsp f22 lime">{fmt(n)}</span>
              <span className="f12 mut tc">{label}</span>
            </div>
          ))}
        </div>
        {featured ? <TileCard q={featured} h={178} size="f24" /> : null}
        <div className="gr c4" style={{ gap: "8px" }}>
          {LINKS.map(([label, href, icon]) => (
            <Link key={label} className="card col ac g8" href={href} style={{ padding: "14px 6px", borderRadius: "18px" }}>
              <Ico k={icon} s={22} c="#d4ff3a" />
              <span className="f13 sb">{label}</span>
            </Link>
          ))}
        </div>
        {live ? <LiveBanner live={live} /> : null}
        {stage.length ? (
          <div className="card" style={{ padding: "4px 16px" }}>
            {stage.map((s, i) => (
              <ShowRow key={s.id} s={s} first={i === 0} />
            ))}
          </div>
        ) : null}
        <Head title="Quests here" />
        {quests.length || featured ? quests.map((q) => <RowCard key={q.id} q={q} />) : <Empty title="No quests are live yet" text="Quests show up here when the organisers publish them." />}
        <Link className="sb f14 lime rw g4" href="/quests">
          All quests
          <Ico k="i6" s={14} />
        </Link>
      </div>
      <FanTabBar active="Today" />
    </div>
  );
}
