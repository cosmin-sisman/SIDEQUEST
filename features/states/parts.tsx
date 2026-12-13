import Link from "next/link";
import { db } from "@/lib/supabase/admin";
import { getFan, currentEvent } from "@/lib/session";
import { today } from "@/lib/engine";
import { LEVELS, levelFor, fmt } from "@/lib/levels";
import { media } from "@/lib/media";
import { DTopTools } from "@/features/friends/parts";

const S = { fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Right side of the desktop top bar on the system states: the fan's own numbers, or a way in when signed out. */
export async function StateTop() {
  const fan = await getFan();
  if (!fan) {
    return (
      <Link className="bt sm sec" href="/welcome">
        Sign in
      </Link>
    );
  }
  return <DTopTools top={{ streak: fan.streak, points: fan.points }} />;
}

const Head = ({ children }: { children: React.ReactNode }) => (
  <div className="rw jb" style={{ alignItems: "flex-end" }}>
    <div className="col g2">
      <h2 className="dsp f22">{children}</h2>
    </div>
  </div>
);

/** Offline, "Still works": the fan's held ticket and the proofs that still wait for an answer. */
export async function OfflineStill({ desktop = false }: { desktop?: boolean }) {
  const fan = await getFan();
  const [ticket, waiting] = fan
    ? await Promise.all([
        db().from("tickets").select("id, reward_id").eq("fan_id", fan.id).eq("status", "held").order("expires_at", { ascending: true }).limit(1).maybeSingle(),
        db().from("completions").select("id", { count: "exact", head: true }).eq("fan_id", fan.id).eq("status", "review"),
      ])
    : [null, null];
  const reward = ticket?.data ? (await db().from("rewards").select("name, img").eq("id", ticket.data.reward_id).maybeSingle()).data : null;
  const n = waiting?.count ?? 0;
  const cards = (
    <>
      <Link className="card rw g12" href={ticket?.data ? `/rewards/ticket?id=${ticket.data.id}` : "/rewards"} style={{ padding: "12px", borderRadius: "20px" }}>
        {reward ? <img className="th" src={media(reward.img)} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} /> : null}
        <span className="col f1">
          <span className="b">{reward ? reward.name : "Your prize tickets"}</span>
          <span className="ok f13 sb rw g4">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" {...S}>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            Opens without signal
          </span>
        </span>
        <span className="it" style={{ width: "40px", height: "40px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" {...S}>
            <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z" />
          </svg>
        </span>
      </Link>
      <div className="card" style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <div className="rw g12">
          <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#ffc83a", color: "#100c24" }}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" {...S}>
              <path d="M12 16V5M7 10l5-5 5 5M5 19h14" />
            </svg>
          </span>
          <span className="col f1">
            <span className="b">{n === 0 ? "No proof waiting to send" : `${n} ${n === 1 ? "proof" : "proofs"} waiting for an answer`}</span>
            <span className="mut f13">{n === 0 ? "A proof you take offline sends itself when you are back." : "The answer arrives as soon as you are back."}</span>
          </span>
        </div>
        <div className="pb" style={{ height: "6px", background: "#262050" }}>
          <i style={{ width: "0%", background: "#ffc83a" }} />
        </div>
      </div>
    </>
  );
  if (desktop) {
    return (
      <div className="col g12">
        <Head>Still works</Head>
        <div className="gr c2">{cards}</div>
      </div>
    );
  }
  return (
    <>
      <Head>Still works</Head>
      {cards}
    </>
  );
}

/** Offline, "Waiting for signal": live quests of the event, which need a connection to start. */
export async function OfflineWaiting({ desktop = false }: { desktop?: boolean }) {
  const event = await currentEvent();
  const { data } = await db().from("quests").select("id, title, img").eq("event_id", event.id).eq("status", "live").order("sort").limit(desktop ? 4 : 2);
  const quests = data ?? [];
  if (!quests.length) return null;
  const cards = quests.map((q) => (
    <div key={q.id} className="card rw g12" style={{ padding: "10px", borderRadius: "20px", opacity: ".5" }}>
      <img className="th" src={media(q.img)} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
      <span className="col f1">
        <span className="b">{q.title}</span>
        <span className="mut f13">Needs a connection to start</span>
      </span>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" stroke="#6f6a94" {...S}>
        <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
      </svg>
    </div>
  ));
  if (desktop) {
    return (
      <div className="col g12">
        <Head>Waiting for signal</Head>
        <div className="gr c2">{cards}</div>
      </div>
    );
  }
  return (
    <>
      <Head>Waiting for signal</Head>
      {cards}
    </>
  );
}

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

/** Offline, desktop right column: the streak week and the level card, from the fan's own row. */
export async function OfflineSide() {
  const fan = await getFan();
  if (!fan) return null;
  const doneToday = fan.last_quest_day === today();
  const idx = (new Date().getDay() + 6) % 7;
  const lvl = levelFor(fan.xp);
  return (
    <>
      <div className="card" style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <div className="rw jb">
          <span className="b rw g6">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="#d4ff3a" {...S}>
              <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
            </svg>
            {fan.streak} {fan.streak === 1 ? "day" : "days"} in a row
          </span>
          <Link className="mut f13" href="/streak">
            {doneToday ? "today is done" : `today makes ${fan.streak + 1}`}
          </Link>
        </div>
        <div className="rw jb">
          {DAYS.map((d, i) => {
            const back = idx - i;
            const done = back >= 0 && (doneToday ? back < fan.streak : back >= 1 && back <= fan.streak);
            const style = done ? { background: "#d4ff3a" } : back === 0 ? { border: "2px dashed #d4ff3a" } : { background: "#262050" };
            return (
              <span key={i} className="col ac g4">
                <span className="wd" style={style}>
                  {done ? (
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" stroke="#100c24" {...S}>
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  ) : null}
                </span>
                <span className="f12 sb" style={{ color: "#f7f3ea" }}>
                  {d}
                </span>
              </span>
            );
          })}
        </div>
      </div>
      <Link className="card vio col g12" href="/levels" style={{ padding: "18px", position: "relative", overflow: "hidden" }}>
        <span className="it" style={{ position: "absolute", right: "16px", top: "16px", width: "52px", height: "52px", borderRadius: "99px", background: "#100c24" }}>
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" stroke="#d4ff3a" {...S}>
            <circle cx="12" cy="15" r="5" />
            <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
          </svg>
        </span>
        <span className="f13 sb">Your level</span>
        <span className="dsp f40">{lvl.name}</span>
        <div className="rw g4">
          {LEVELS.map((l) => (
            <span key={l.name} className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: l.name === lvl.name ? "#100c24" : "rgba(16,12,36,.14)", color: l.name === lvl.name ? "#f7f3ea" : "#100c24" }}>
              {l.name}
            </span>
          ))}
        </div>
        <div className="rw jb f13 sb">
          <span>{lvl.next ? `To ${lvl.next}` : "Top level"}</span>
          <span className="mono">{lvl.next ? `${fmt(lvl.toNext)} XP` : `${fmt(fan.xp)} XP`}</span>
        </div>
      </Link>
    </>
  );
}

/** Subtitle under the desktop title: the weekday at the current event, or its place. */
export async function StateSub({ near = false }: { near?: boolean }) {
  const event = await currentEvent();
  if (near) return <>Near {event.venue || event.city || event.name}</>;
  const day = new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "Europe/Bucharest" }).format(new Date());
  return (
    <>
      {day} at {event.name}
    </>
  );
}
