import Link from "next/link";
import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { FanTabBar } from "@/components/shell/FanTabBar";
import { Ico } from "@/features/home/icons";
import { Empty, FeedList, Head, Hero, LiveBanner, M_STYLE, RowCard, StreakCard, TileCard } from "@/features/home/ui";
import type { TodayData } from "@/features/home/queries";

// Design: design-ref/SqTodayM.dc.html (phone, 390)
export default function SqTodayM({ fan, weekday, week, doneToday, featured, daily, resetIn, weekly, keep, live, now, next, feed, event }: TodayData) {
  const stage = now[0] ?? next[0];
  return (
    <div className="sqa sqm" style={M_STYLE}>
      <div className="mhd">
        <Link className="rw g10" href="/profile">
          <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: fan.colour, fontSize: "16px" }}>
            {fan.initial}
          </span>
          <span className="col">
            <span className="b f17">Hi, {fan.first}</span>
            <span className="mut f12">
              {weekday}
              {fan.city ? ` in ${fan.city}` : ""}
            </span>
          </span>
        </Link>
        <span className="rw g8">
          <Link className="cp sur mono" href="/shop">
            <span className="lime">{fmt(fan.points)}</span>
            {" pts"}
          </Link>
          <Link className="ib sm" href="/inbox" aria-label={fan.unread ? `Inbox, ${fan.unread} unread` : "Inbox"} style={{ position: "relative" }}>
            <Ico k="i0" s={18} />
            {fan.unread ? <span style={{ position: "absolute", right: "6px", top: "6px", width: "9px", height: "9px", borderRadius: "9px", background: "#d4ff3a" }} /> : null}
          </Link>
        </span>
      </div>
      <div className="px col g12" style={{ paddingTop: "14px" }}>
        <StreakCard streak={fan.streak} week={week} doneToday={doneToday} />
        {live ? <LiveBanner live={live} /> : null}
        {featured ? <Hero q={featured} h={312} /> : <Empty title="No quests are live yet" text="New quests show up here as soon as the organisers publish them." />}
      </div>
      <div className="px col g10" style={{ paddingTop: "26px" }}>
        <Head title="Today" right={<span className="mut f13">resets in {resetIn}</span>} />
        {daily.length ? daily.map((q) => <RowCard key={q.id} q={q} />) : <Empty title="No daily quests today" text="Check the weekly quests and the chains below." href="/quests" cta="All quests" />}
      </div>
      {weekly.length ? (
        <div className="px col g12" style={{ paddingTop: "26px" }}>
          <Head
            title="This week"
            right={
              <Link className="sb f14 lime rw g4" href="/quests">
                All quests
                <Ico k="i6" s={14} />
              </Link>
            }
          />
          <div className="hs">
            {weekly.map((q) => (
              <div key={q.id} style={{ width: "236px", flexShrink: "0" }}>
                <TileCard q={q} />
              </div>
            ))}
          </div>
        </div>
      ) : null}
      <div className="px col g10" style={{ paddingTop: "26px" }}>
        <Head title="Keep going" />
        {keep.map((q) => (
          <RowCard key={q.id} q={q} />
        ))}
        <Link className="card rw g12" href="/event" style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src={media(event.img)} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center 80%" }} />
          <span className="col f1">
            <span className="mut f12">{stage ? `${stage.status === "now" ? "On now" : "Next"}: ${stage.artist}, ${stage.stage} ${stage.time}` : "Your event"}</span>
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
      </div>
      <div className="px col g10" style={{ paddingTop: "26px" }}>
        <Head
          title="Happening"
          right={
            <Link className="sb f14 lime rw g4" href="/friends">
              Leaderboard
              <Ico k="i6" s={14} />
            </Link>
          }
        />
        <div className="card" style={{ padding: "6px 18px" }}>
          <FeedList feed={feed} />
        </div>
      </div>
      <FanTabBar active="Today" />
    </div>
  );
}
