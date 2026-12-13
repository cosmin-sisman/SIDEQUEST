import Link from "next/link";
import type { ReactNode } from "react";
import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { FanSidebar } from "@/components/shell/FanSidebar";
import { toggleSaved } from "@/features/quests/actions";
import type { FanBits, QuestView, StepView, WeekDay } from "@/features/quests/queries";

// Shared pieces of the quest zone screens. Markup and class names follow the design export (design-ref/Sq*.dc.html).

const ICONS: Record<string, ReactNode> = {
  back: <path d="M15 5l-7 7 7 7" />,
  chev: <path d="M9 5l7 7-7 7" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  pin: (<><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>),
  gift: <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />,
  flame: <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.200 3 7 7 7z" />,
  info: (<><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.500v.5" /></>),
  map: <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" />,
  bell: <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />,
  search: (<><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.500 4.500" /></>),
  lock: <path d="M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  snow: <path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9" />,
  users: <path d="M16 19v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />,
  share: <path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6" />,
  help: (<><circle cx="12" cy="12" r="9" /><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.4-1 1-1 1.700M12 17v.5" /></>),
  eye: (<><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>),
  star: <path d="M12 3l2.700 5.600 6.100.8-4.500 4.300 1.100 6.100L12 16.900 6.600 19.800l1.100-6.100L3.200 9.400l6.100-.8z" />,
  send: <path d="M4 12l16-8-6 16-3-6z" />,
};

export function Ic({ n, s = 20, c = "currentColor" }: { n: string; s?: number; c?: string }) {
  return (
    <svg aria-hidden="true" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[n] ?? null}
    </svg>
  );
}

/** Desktop frame: sidebar, top bar with the fan's streak and points, content. */
export function DShell({ title, back = "/quests", fan, children }: { title: string; back?: string; fan: FanBits; children: ReactNode }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Quests" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href={back} aria-label="Back">
              <Ic n="back" />
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">{title}</h1>
            </div>
            <Link className="dsearch" href="/search">
              <Ic n="search" s={18} />
              Search quests, places, friends
            </Link>
            <Link className="cp lg sur" href="/streak">
              <Ic n="flame" s={16} c="#d4ff3a" />
              {fan.streak}
            </Link>
            <Link className="cp lg sur mono" href="/shop">
              <span className="lime">{fmt(fan.points)}</span>
              {" pts"}
            </Link>
            <Link className="ib line" href="/inbox" aria-label="Inbox">
              <Ic n="bell" />
            </Link>
          </header>
          <div className="dcont">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function Bars({ done, total, h = 8 }: { done: number; total: number; h?: number }) {
  return (
    <div className="rw" style={{ gap: "5px" }}>
      {Array.from({ length: Math.max(1, total) }, (_, i) => (
        <i key={i} className="f1" style={{ height: `${h}px`, borderRadius: "99px", background: i < done ? "#d4ff3a" : "#262050" }} />
      ))}
    </div>
  );
}

export function H2({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <div className="rw jb" style={{ alignItems: "flex-end" }}>
      <div className="col g2">
        <h2 className="dsp f22">{children}</h2>
      </div>
      {note ? <span className="mut f13">{note}</span> : null}
    </div>
  );
}

export function QuestHead({ v, size = "f32" }: { v: QuestView; size?: string }) {
  return (
    <div className="col g8">
      <div className="rw g8" style={{ flexWrap: "wrap" }}>
        <span className="cp ">
          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: v.formColour, display: "block" }} />
          {v.formLabel}
        </span>
        {v.timeLabel ? (
          <span className="cp">
            <Ic n="clock" s={14} />
            {v.timeLabel}
          </span>
        ) : null}
        {v.quest.brand ? <span className="cp">by {v.quest.brand}</span> : null}
        {v.done ? (
          <span className="cp ok">
            <Ic n="check" s={14} />
            Done
          </span>
        ) : null}
      </div>
      <h1 className={`dsp ${size}`}>{v.quest.title}</h1>
      {v.quest.summary ? <p className="mut f16">{v.quest.summary}</p> : null}
      {v.place ? (
        <p className="mut f16 rw g6">
          <Ic n="pin" s={16} />
          {v.place}
        </p>
      ) : null}
    </div>
  );
}

function stepNote(s: StepView) {
  if (s.state === "passed") return <span className="f13 sb mut">{s.at ? `Done at ${s.at}` : "Done"}</span>;
  if (s.state === "review") return <span className="f13 sb sun">Waiting for review</span>;
  if (s.state === "next") return <span className="f13 sb lime">Next up{s.xp ? `, +${fmt(s.xp)} XP` : ""}</span>;
  if (s.state === "locked") return <span className="f13 sb mut">Locked until the step before is done</span>;
  return s.xp ? <span className="f13 sb mut">+{fmt(s.xp)} XP</span> : null;
}

/** Steps as rows in a card (daily, weekly). */
export function StepRows({ v }: { v: QuestView }) {
  if (!v.steps.length) return <div className="card" style={{ padding: "16px" }}><span className="mut f14">This quest has no steps yet.</span></div>;
  return (
    <div className="card">
      {v.steps.map((s) => {
        const inner = (
          <>
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: s.state === "passed" ? "#d4ff3a" : "#262050", color: s.state === "passed" ? "#100c24" : s.state === "next" ? "#d4ff3a" : "#f7f3ea" }}>
              {s.state === "passed" ? <Ic n="check" /> : s.state === "locked" ? <Ic n="lock" /> : s.state === "review" ? <Ic n="eye" /> : <span className="mono f14">{v.steps.indexOf(s) + 1}</span>}
            </span>
            <span className="col f1">
              <span className="b">{s.title}</span>
              <span className="mut f13">{[s.proofLabel, s.place].filter(Boolean).join(", ")}</span>
              {stepNote(s)}
            </span>
            {s.state === "next" || s.state === "open" ? <Ic n="chev" s={18} c="#a9a3c9" /> : null}
          </>
        );
        return s.state === "next" || s.state === "open" ? (
          <Link key={s.id} className="lr" href={s.href}>{inner}</Link>
        ) : (
          <div key={s.id} className="lr" style={s.state === "locked" ? { opacity: ".55" } : undefined}>{inner}</div>
        );
      })}
    </div>
  );
}

/** Steps as an ordered path (chain). */
export function StepPath({ v }: { v: QuestView }) {
  if (!v.steps.length) return <div className="card" style={{ padding: "16px" }}><span className="mut f14">This quest has no steps yet.</span></div>;
  return (
    <div>
      {v.steps.map((s, i) => {
        const body = (
          <>
            <span className="col f1 g2">
              <span className="b">{s.title}</span>
              <span className="mut f13 rw g6">{[s.proofLabel, s.place].filter(Boolean).join(", ")}</span>
              {stepNote(s)}
            </span>
            <Ic n={s.state === "locked" ? "lock" : "chev"} s={18} c="#a9a3c9" />
          </>
        );
        const style = { padding: "12px 14px", borderRadius: "18px", ...(s.state === "locked" ? { opacity: ".55" } : {}) };
        return (
          <div key={s.id} className={"stp" + (s.state === "passed" ? " done" : "")}>
            {i < v.steps.length - 1 ? <span className="ln" /> : null}
            <span className={"stn" + (s.state === "passed" ? " done" : s.state === "next" ? " now" : "")}>
              {s.state === "passed" ? <Ic n="check" s={18} /> : s.state === "locked" ? <Ic n="lock" s={16} /> : i + 1}
            </span>
            {s.state === "next" || s.state === "open" ? (
              <Link className={"card f1 rw g12" + (s.state === "next" ? " sel" : "")} href={s.href} style={style}>{body}</Link>
            ) : (
              <div className="card f1 rw g12" style={style}>{body}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Steps as a grid of things to collect (collection). */
export function StepGrid({ v, cols = "c2" }: { v: QuestView; cols?: string }) {
  if (!v.steps.length) return <div className="card" style={{ padding: "16px" }}><span className="mut f14">Nothing to collect yet.</span></div>;
  return (
    <div className={`gr ${cols}`} style={{ gap: "10px" }}>
      {v.steps.map((s) =>
        s.state === "passed" || s.state === "review" ? (
          <div key={s.id} className="ph" style={{ height: "104px", borderRadius: "18px" }}>
            <img src={s.photo ?? media(s.img ?? v.quest.img)} alt="" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="it" style={{ position: "absolute", right: "8px", top: "8px", width: "24px", height: "24px", borderRadius: "99px", background: s.state === "passed" ? "#d4ff3a" : "#ffc83a", color: "#100c24" }}>
              <Ic n={s.state === "passed" ? "check" : "eye"} s={14} />
            </span>
            <span className="b f13" style={{ position: "absolute", left: "10px", right: "10px", bottom: "8px" }}>{s.title}</span>
          </div>
        ) : (
          <Link key={s.id} className="card dash col jb" href={s.href} style={{ height: "104px", borderRadius: "18px", padding: "10px" }}>
            <Ic n="plus" s={18} c="#a9a3c9" />
            <span className="col">
              <span className="b f13">{s.title}</span>
              <span className="mut f12">{s.place ?? s.proofLabel}</span>
            </span>
          </Link>
        ),
      )}
    </div>
  );
}

export function ProgressLine({ v }: { v: QuestView }) {
  return (
    <div className="rw g12">
      <div className="f1">
        <Bars done={v.done ? v.need : Math.min(v.passed, v.need)} total={v.need} />
      </div>
      <span className="mono lime">
        {v.done ? v.need : Math.min(v.passed, v.need)}/{v.need}
      </span>
    </div>
  );
}

/** XP, points and the prize with the stock that is left. */
export function Earn({ v }: { v: QuestView }) {
  const r = v.reward;
  return (
    <div className="card" style={{ padding: "12px", display: "flex", flexDirection: "column", gap: "12px" }}>
      <div className="rw g10">
        <div className="f1 col g2" style={{ padding: "14px 16px", borderRadius: "16px", background: "#262050" }}>
          <span className="mono lime f24">+{fmt(v.quest.xp)}</span>
          <span className="mut f12">XP, for your level</span>
        </div>
        <div className="f1 col g2" style={{ padding: "14px 16px", borderRadius: "16px", background: "#262050" }}>
          <span className="mono sun f24">+{fmt(v.quest.points)}</span>
          <span className="mut f12">points, for the shop</span>
        </div>
      </div>
      {r ? (
        <div className="col g8" style={{ padding: "4px 6px 6px" }}>
          <div className="rw g12">
            <img className="th" src={media(r.img)} alt="" style={{ width: "52px", height: "52px", borderRadius: "14px", objectPosition: "center" }} />
            <span className="col f1">
              <span className="b rw g8">
                <Ic n="gift" s={16} c="#ffc83a" />
                {r.name}
              </span>
              <span className="mut f13">{r.pickup ? `Pick up at ${r.pickup}` : r.description ?? "Collect it at the stand"}</span>
            </span>
            <span className="mono lime f14">
              {fmt(r.left)} of {fmt(r.total)} left
            </span>
          </div>
          <div className="pb" style={{ height: "6px", background: "#262050" }}>
            <i style={{ width: `${r.total ? Math.round((r.left / r.total) * 100) : 0}%`, background: "#ffc83a" }} />
          </div>
          {r.fallback > 0 ? <span className="mut f13">If the prize runs out you get {fmt(r.fallback)} points instead.</span> : null}
        </div>
      ) : null}
    </div>
  );
}

export function Notes({ v }: { v: QuestView }) {
  const lines = [
    v.quest.story,
    ...v.notes,
    v.quest.form === "daily" ? "Comes back every day at midnight, Bucharest time." : v.quest.form === "weekly" ? "Comes back every Monday." : null,
    v.quest.brand ? `Sponsored by ${v.quest.brand}. Prizes while stock lasts.` : null,
  ].filter((x): x is string => !!x);
  if (!lines.length) return null;
  return (
    <div className="col g8">
      {lines.map((t) => (
        <div key={t} className="rw g10 f13 mut as">
          <Ic n="info" s={15} />
          <span className="f1">{t}</span>
        </div>
      ))}
    </div>
  );
}

export function DoneCard({ v }: { v: QuestView }) {
  if (!v.done) return null;
  return (
    <Link className="card lime rw g12" href={v.cta.href} style={{ padding: "16px" }}>
      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#100c24", color: "#d4ff3a" }}>
        <Ic n="check" />
      </span>
      <span className="col f1">
        <span className="b f16">{v.quest.form === "daily" ? "Done for today" : v.quest.form === "weekly" ? "Done for this week" : "Quest complete"}</span>
        <span className="f13 sb">{v.ticketId ? "Your prize is held for you. Show the code at the stand." : "XP and points are on your account."}</span>
      </span>
      <Ic n="chev" s={18} />
    </Link>
  );
}

/** The form-specific middle of a quest screen. */
export function QuestBody({ v, wide = false }: { v: QuestView; wide?: boolean }) {
  const form = v.quest.form;
  return (
    <>
      <DoneCard v={v} />
      {form !== "daily" || v.need > 1 ? <ProgressLine v={v} /> : null}
      {form === "chain" ? <StepPath v={v} /> : form === "collection" ? <StepGrid v={v} cols={wide ? "c4" : "c2"} /> : <StepRows v={v} />}
      {v.tiers.length ? (
        <>
          <H2>Tiers</H2>
          <div className="card">
            {v.tiers.map((t) => (
              <div key={t.at} className="lr">
                <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: t.reached ? "#d4ff3a" : "#262050", color: t.reached ? "#100c24" : "#a9a3c9" }}>
                  <Ic n={t.reached ? "check" : "star"} />
                </span>
                <span className="col f1">
                  <span className="b">
                    {t.name}, at {t.at}
                  </span>
                  <span className="mut f13">{t.reward}</span>
                </span>
                {t.reached ? <span className="cp sm ok">Reached</span> : <span className="cp sm lime">{t.toGo} to go</span>}
              </div>
            ))}
          </div>
        </>
      ) : null}
    </>
  );
}

/** Phone frame of a quest screen. */
export function QuestM({ v, back = "/quests", foot, children }: { v: QuestView; back?: string; foot?: ReactNode; children: ReactNode }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="rel">
        <div className="ph" style={{ height: "372px", borderRadius: "0" }}>
          <img src={media(v.quest.img)} alt="" style={{ objectPosition: "center" }} />
        </div>
        <div className="abs" style={{ left: "0", right: "0", top: "0" }}>
          <div className="mhd" style={{}}>
            <Link className="ib glass" href={back} aria-label="Back">
              <Ic n="back" />
            </Link>
            <span className="cp lime mono" style={{ fontSize: "16px", padding: "9px 14px" }}>
              +{fmt(v.quest.xp)} XP
            </span>
          </div>
        </div>
      </div>
      <div className="rel col g16" style={{ marginTop: "-44px", background: "#100c24", borderRadius: "30px 30px 0 0", padding: "24px 24px 0" }}>
        <QuestHead v={v} />
        {children}
      </div>
      <div className="mfoot">
        <Link className="ib lg" href="/map" aria-label="Show on the map">
          <Ic n="map" />
        </Link>
        {foot ?? (
          <Link className="bt grow" href={v.cta.href}>
            {v.cta.label}
            <Ic n="chev" s={18} />
          </Link>
        )}
      </div>
    </div>
  );
}

/** Desktop frame of a quest screen. */
export function QuestD({ v, aside, children }: { v: QuestView; aside?: ReactNode; children: ReactNode }) {
  return (
    <DShell title={`${v.formLabel} quest`} fan={v.fan}>
      <div className="dcols">
        <div className="col g24" style={{ minWidth: "0" }}>
          <div className="ph" style={{ height: "340px" }}>
            <img src={media(v.quest.img)} alt="" style={{ objectPosition: "center" }} />
            <div className="scr full" />
            <div className="abs" style={{ left: "28px", right: "28px", bottom: "24px" }}>
              <QuestHead v={v} size="f48" />
            </div>
            <span className="cp lime mono" style={{ position: "absolute", right: "20px", top: "20px", fontSize: "16px", padding: "9px 14px" }}>
              +{fmt(v.quest.xp)} XP
            </span>
          </div>
          {children}
        </div>
        <div className="col g16" style={{ minWidth: "0" }}>
          {aside ?? (
            <div className="col g10">
              <Link className="bt full" href={v.cta.href}>
                {v.cta.label}
                <Ic n="chev" s={18} />
              </Link>
              <SaveButton v={v} />
              <Link className="bt full sec" href="/map">
                <Ic n="map" s={18} />
                Show on the map
              </Link>
            </div>
          )}
          <H2>What you get</H2>
          <Earn v={v} />
          {v.place ? (
            <div className="card" style={{ padding: "16px" }}>
              <div className="rw g12">
                <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#ffc83a", color: "#100c24" }}>
                  <Ic n="pin" />
                </span>
                <span className="col f1">
                  <span className="b">{v.place}</span>
                  <span className="mut f13">{v.quest.brand ? `With ${v.quest.brand}` : "On the festival map"}</span>
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </DShell>
  );
}

/** Seven day dots (streak). `dark` for the lime success screen. */
export function WeekDots({ week, dark = false }: { week: WeekDay[]; dark?: boolean }) {
  const on = dark ? "#100c24" : "#d4ff3a";
  const off = dark ? "rgba(16,12,36,.14)" : "#262050";
  return (
    <div className="rw jb">
      {week.map((d) => (
        <span key={d.key} className="col ac g4">
          <span className="wd" style={{ background: d.done ? on : off, color: dark ? "#d4ff3a" : "#100c24", boxShadow: d.isToday && !d.done ? `inset 0 0 0 2px ${on}` : "none" }}>
            {d.done ? <Ic n="check" s={16} /> : null}
          </span>
          <span className="f12 sb" style={dark ? { color: "#100c24" } : undefined}>{d.letter}</span>
        </span>
      ))}
    </div>
  );
}

/** Weekly: the progress ring, driven by steps done / steps needed. */
export function WeekRing({ v }: { v: QuestView }) {
  const got = v.done ? v.need : Math.min(v.passed, v.need);
  const left = Math.max(0, v.need - got);
  const circ = 2 * Math.PI * 50;
  return (
    <div className="card" style={{ padding: "16px" }}>
      <div className="rw g16">
        <span className="rel" style={{ width: "112px", height: "112px", display: "block", flexShrink: "0" }}>
          <svg aria-hidden="true" width="112" height="112">
            <circle cx="56" cy="56" r="50" fill="none" stroke="#262050" strokeWidth="12" />
            {got > 0 ? (
              <circle cx="56" cy="56" r="50" fill="none" stroke="#d4ff3a" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${((circ * got) / v.need).toFixed(1)} ${circ.toFixed(1)}`} transform="rotate(-90 56 56)" />
            ) : null}
          </svg>
          <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <span className="mono f24">{got}</span>
            <span className="mut f12">
              of {v.need} step{v.need === 1 ? "" : "s"}
            </span>
          </span>
        </span>
        <div className="col f1 g6">
          <span className="b f16">{v.done ? "Done for this week" : `${left} step${left === 1 ? "" : "s"} to go`}</span>
          <span className="mut f13">{v.next ? `Next: ${v.next.title}` : v.waiting ? "A proof is waiting for review." : v.done ? "It comes back on Monday." : ""}</span>
          {v.done ? (
            <span className="cp ok" style={{ alignSelf: "flex-start" }}>
              <Ic n="check" s={14} />
              Complete
            </span>
          ) : v.timeLabel ? (
            <span className="cp" style={{ alignSelf: "flex-start" }}>
              <Ic n="clock" s={14} />
              {v.timeLabel}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** Weekly: the fan and the friends who have progress on this quest. */
export function FriendsOn({ v }: { v: QuestView }) {
  return (
    <div className="card" style={{ padding: "16px" }}>
      <span className="b f16">Friends on this quest</span>
      {v.friendsOn.map((f) => (
        <div key={f.id} className="rw g12" style={{ paddingTop: "12px" }}>
          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: f.colour, fontSize: "14px" }}>
            {f.initial}
          </span>
          <span className="col f1 g4">
            <span className="rw jb f14">
              <span className="sb">{f.name}</span>
              <span className={"mono f13 " + (f.done ? "lime" : "mut")}>
                {f.passed} of {v.need}
                {f.done ? ", done" : ""}
              </span>
            </span>
            <div className="pb" style={{ height: "6px", background: "#262050" }}>
              <i style={{ width: `${Math.round((f.passed / Math.max(1, v.need)) * 100)}%`, background: f.done ? "#d4ff3a" : "#8c6bff" }} />
            </div>
          </span>
        </div>
      ))}
      {v.friendsOn.length <= 1 ? (
        <span className="mut f13" style={{ display: "block", paddingTop: "12px" }}>
          None of your friends have started this quest yet.
        </span>
      ) : null}
    </div>
  );
}

/** Save for later: stored in fans.settings.saved_quests. */
export function SaveButton({ v, className = "bt full sec" }: { v: QuestView; className?: string }) {
  return (
    <form action={toggleSaved}>
      <input type="hidden" name="questId" value={v.quest.id} />
      <button type="submit" className={className} aria-pressed={v.saved}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill={v.saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
        </svg>
        {v.saved ? "Saved for later" : "Save for later"}
      </button>
    </form>
  );
}
