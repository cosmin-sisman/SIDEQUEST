import { Countdown, LiveFeed } from "@/features/wall/Live";
import type { WallData } from "@/features/wall/queries";
import { Ic, Logo, P } from "@/features/crew/ui";
import { fmt } from "@/lib/levels";

export function MomentCard({ w, big }: { w: WallData; big?: boolean }) {
  const size = big ? "clamp(56px, 11vh, 96px)" : "56px";
  if (w.moment) {
    return (
      <div className="card lime col g8" style={{ padding: big ? "28px" : "18px", borderRadius: big ? "30px" : "22px" }}>
        <span className="rw g8 f14 sb">
          <Ic d={P.bolt} size={16} />
          {w.moment.artist ? `Live moment with ${w.moment.artist}` : "Live moment, now"}
        </span>
        <span className="mono" style={{ fontSize: size, lineHeight: "1" }}>
          <Countdown to={w.moment.endsAt} />
        </span>
        <span className={big ? "dsp f32" : "dsp f24"}>{w.moment.title}</span>
        <span className="sb f14">Be there, open the app, catch it before the timer ends.</span>
      </div>
    );
  }
  if (w.next) {
    return (
      <div className="card lime col g8" style={{ padding: big ? "28px" : "18px", borderRadius: big ? "30px" : "22px" }}>
        <span className="rw g8 f14 sb">
          <Ic d={P.clock} size={16} />
          Next on stage
        </span>
        <span className="mono" style={{ fontSize: size, lineHeight: "1" }}>
          <Countdown to={w.next.startsAt} />
        </span>
        <span className={big ? "dsp f32" : "dsp f24"}>{w.next.artist}</span>
        <span className="sb f14">{w.next.stage ? `${w.next.stage}. Live moments start during the set.` : "Live moments start during the set."}</span>
      </div>
    );
  }
  return (
    <div className="card lime col g8" style={{ padding: big ? "28px" : "18px", borderRadius: big ? "30px" : "22px" }}>
      <span className="rw g8 f14 sb">
        <Ic d={P.bolt} size={16} />
        Live moments
      </span>
      <span className={big ? "dsp f32" : "dsp f24"}>No live moment right now</span>
      <span className="sb f14">When an artist starts one, the timer shows up here.</span>
    </div>
  );
}

export function TopFans({ w, big }: { w: WallData; big?: boolean }) {
  if (!w.top.length) return <p className="mut f15" style={{ padding: "12px 0" }}>The leaderboard fills up as fans play.</p>;
  return (
    <>
      {w.top.map((f, i) => (
        <div key={i} className="rw g12" style={{ padding: big ? "min(12px, 1.3vh) 0" : "9px 0" }}>
          <span className={"mono " + (big ? "f20 " : "f15 ") + (i ? "mut" : "lime")} style={{ width: big ? "32px" : "22px" }}>
            {i + 1}
          </span>
          <span className={"f1 b el " + (big ? "f22" : "f15")}>{f.name}</span>
          <span className={"mono " + (big ? "f20" : "f15")}>{fmt(f.xp)}</span>
        </div>
      ))}
    </>
  );
}

// Design: design-ref/SqWallD.dc.html (desktop, 1440). A big screen: exactly one viewport tall, nothing scrolls.
export default function SqWallD(w: WallData) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div style={{ padding: "clamp(20px, 4vh, 40px) 56px", height: "100vh", boxSizing: "border-box", overflow: "hidden", display: "flex", flexDirection: "column", gap: "clamp(16px, 3vh, 32px)" }}>
        <div className="rw jb">
          <Logo box={44} font={28} />
          <span className="rw g12 f20 sb">
            <span className="live red" />
            {w.eventName ? `Live at ${w.eventName}, ${w.day}` : "Live wall"}
          </span>
          <div className="rw g40">
            <span className="col">
              <span className="mono f44">{fmt(w.counters.playing)}</span>
              <span className="mut f15">fans playing</span>
            </span>
            <span className="col">
              <span className="mono f44">{fmt(w.counters.questsToday)}</span>
              <span className="mut f15">quests today</span>
            </span>
            <span className="col">
              <span className="mono f44">{fmt(w.counters.prizes)}</span>
              <span className="mut f15">prizes collected</span>
            </span>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) minmax(0,1fr) minmax(0,.9fr)", gap: "28px", alignItems: "stretch", flex: "1", minHeight: 0 }}>
          <div className="col g20" style={{ minHeight: 0 }}>
            <MomentCard w={w} big />
            <div className="card cream rw g16" style={{ padding: "20px", borderRadius: "26px" }}>
              <img src={w.qr} alt="QR code to join" width={104} height={104} style={{ borderRadius: "12px", width: "clamp(72px, 12vh, 104px)", height: "auto" }} />
              <span className="col f1" style={{ minWidth: 0 }}>
                <span className="dsp f30">Scan to play</span>
                <span className="f14 sb el" style={{ opacity: ".7" }}>{w.joinUrl}</span>
              </span>
            </div>
          </div>
          <div className="card" style={{ padding: "14px 28px", overflow: "hidden", minHeight: 0 }}>
            <span className="b f18" style={{ display: "block", padding: "12px 0 4px" }}>Just now</span>
            <LiveFeed initial={w.items} eventId={w.eventId} big max={8} />
          </div>
          <div className="card" style={{ padding: "14px 28px", overflow: "hidden", minHeight: 0 }}>
            <span className="b f18" style={{ display: "block", padding: "12px 0 4px" }}>Top fans this season</span>
            <TopFans w={w} big />
          </div>
        </div>
      </div>
    </div>
  );
}
