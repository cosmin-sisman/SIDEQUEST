import Link from "next/link";
import { media } from "@/lib/media";
import { fmt, LEVELS } from "@/lib/levels";
import { Ico } from "@/features/home/icons";
import { DShell, Empty, FeedList, Head, Hero, LiveBanner, RowCard, ShowRow, StreakCard, TileCard } from "@/features/home/ui";
import type { TodayData } from "@/features/home/queries";

// Design: design-ref/SqTodayD.dc.html (desktop, 1440)
export default function SqTodayD({ fan, level, weekday, week, doneToday, featured, daily, resetIn, weekly, keep, live, now, next, feed, event }: TodayData) {
  const stage = [...now, ...next];
  return (
    <DShell active="Today" title={`Hi, ${fan.first}`} fan={fan} sub={`${weekday}${fan.city ? ` in ${fan.city}` : ""}. ${doneToday ? "Your streak is safe for today." : "One quest keeps your streak alive."}`}>
      <div className="dcols">
        <div className="col g24" style={{ minWidth: "0" }}>
          {live ? <LiveBanner live={live} /> : null}
          {featured ? <Hero q={featured} h={380} /> : <Empty title="No quests are live yet" text="New quests show up here as soon as the organisers publish them." />}
          <div className="col g12">
            <Head title="Today" right={<span className="mut f13">resets in {resetIn}</span>} />
            {daily.length ? (
              <div className="gr c2">
                {daily.map((q) => (
                  <RowCard key={q.id} q={q} />
                ))}
              </div>
            ) : (
              <Empty title="No daily quests today" text="Check the weekly quests and the chains below." href="/quests" cta="All quests" />
            )}
          </div>
          {weekly.length ? (
            <div className="col g12">
              <Head
                title="This week"
                right={
                  <Link className="sb f14 lime rw g4" href="/quests">
                    All quests
                    <Ico k="i6" s={14} />
                  </Link>
                }
              />
              <div className="gr c3">
                {weekly.map((q) => (
                  <TileCard key={q.id} q={q} h={200} />
                ))}
              </div>
            </div>
          ) : null}
          {keep.length ? (
            <div className="col g12">
              <Head title="Keep going" />
              <div className="gr c2">
                {keep.map((q) => (
                  <RowCard key={q.id} q={q} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
        <div className="col g16" style={{ minWidth: "0" }}>
          <StreakCard streak={fan.streak} week={week} doneToday={doneToday} />
          <Link className="card vio col g12" href="/levels" style={{ padding: "18px", position: "relative", overflow: "hidden" }}>
            <span className="it" style={{ position: "absolute", right: "16px", top: "16px", width: "52px", height: "52px", borderRadius: "99px", background: "#100c24" }}>
              <Ico k="i9" s={26} c="#d4ff3a" />
            </span>
            <span className="f13 sb">Your level</span>
            <span className="dsp f40">{level.name}</span>
            <div className="rw g4">
              {LEVELS.map((l) => (
                <span key={l.name} className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: l.name === level.name ? "#100c24" : "rgba(16,12,36,.14)", color: l.name === level.name ? "#f7f3ea" : "#100c24" }}>
                  {l.name}
                </span>
              ))}
            </div>
            <div className="rw jb f13 sb">
              <span>{level.next ? `To ${level.next}` : "Top level"}</span>
              <span className="mono">{level.next ? `${fmt(level.toNext)} XP` : `${fmt(fan.xp)} XP`}</span>
            </div>
          </Link>
          <Link className="card rw g12" href="/event" style={{ padding: "10px", borderRadius: "20px" }}>
            <img className="th" src={media(event.img)} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center 80%" }} />
            <span className="col f1">
              <span className="mut f12">Your event</span>
              <span className="dsp f20">
                {event.name}, {event.when}
              </span>
            </span>
            <span className="rw">
              {feed.slice(0, 3).map((f, i) => (
                <span key={f.id} style={i ? { marginLeft: "-9px" } : {}}>
                  <span className="av" aria-hidden="true" style={{ width: "30px", height: "30px", background: f.colour, fontSize: "12px", boxShadow: "0 0 0 3px #1b1638" }}>
                    {f.first.charAt(0).toUpperCase()}
                  </span>
                </span>
              ))}
            </span>
          </Link>
          {stage.length ? (
            <div className="card" style={{ padding: "16px 18px 8px" }}>
              <div className="rw jb" style={{ marginBottom: "4px" }}>
                <span className="b f16">On stage</span>
                <Link className="sb f14 lime rw g4" href="/schedule">
                  Schedule
                  <Ico k="i6" s={14} />
                </Link>
              </div>
              {stage.map((s, i) => (
                <ShowRow key={s.id} s={s} first={i === 0} />
              ))}
            </div>
          ) : null}
          <div className="card" style={{ padding: "16px 18px 8px" }}>
            <div className="rw jb" style={{ marginBottom: "4px" }}>
              <span className="b f16">Happening</span>
              <Link className="sb f14 lime rw g4" href="/friends">
                Leaderboard
                <Ico k="i6" s={14} />
              </Link>
            </div>
            <FeedList feed={feed} />
          </div>
        </div>
      </div>
    </DShell>
  );
}
