import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { FanSidebar } from "@/components/shell/FanSidebar";
import { Ico } from "./icons";
import { toggleSavedSet } from "./actions";
import type { Chip, FanHead, FeedRow, Live, QuestCard, Show } from "./queries";

export const FORM_COLOUR: Record<string, string> = { daily: "#d4ff3a", weekly: "#4cd3ff", chain: "#8c6bff", collection: "#ffc83a", season: "#ff5b3a", team: "#3ddc84" };
export const M_STYLE: CSSProperties = { width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" };
const bare: CSSProperties = { background: "none", border: "0", padding: "0", color: "inherit", fontFamily: "inherit", outline: "none", minWidth: "0" };

/** XP chip text of a quest; a quest that gives no XP of its own (the season) shows its points or nothing, never "+0 XP". */
export function xpText(q: { xp: number; points?: number }): string {
  return q.xp > 0 ? `+${fmt(q.xp)} XP` : q.points ? `${fmt(q.points)} pts` : "";
}

export function Head({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <div className="rw jb" style={{ alignItems: "flex-end" }}>
      <div className="col g2">
        <h2 className="dsp f22">{title}</h2>
      </div>
      {right}
    </div>
  );
}

export function Empty({ title, text, href, cta }: { title: string; text: string; href?: string; cta?: string }) {
  return (
    <div className="card col ac g8" style={{ padding: "26px 18px" }}>
      <span className="b">{title}</span>
      <span className="mut f13 tc">{text}</span>
      {href ? (
        <Link className="sb f14 lime" href={href}>
          {cta}
        </Link>
      ) : null}
    </div>
  );
}

/** List card of a quest (design: card rw g12). `meta` adds the form / brand / xp / points line. */
export function RowCard({ q, meta }: { q: QuestCard; meta?: boolean }) {
  const multi = q.total > 1;
  return (
    <Link className="card rw g12" href={q.href} style={{ padding: "10px", borderRadius: "20px" }}>
      <img className="th" src={media(q.img)} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
      <span className="col f1 g6" style={{ minWidth: "0" }}>
        <span className="rw jb g8">
          <span className="b el">{q.title}</span>
          {q.complete ? (
            <Ico k="i2" s={17} c="#3ddc84" w={3} />
          ) : multi ? (
            <span className={"mono f14 " + (q.done ? "lime" : "mut")}>
              {q.done}/{q.total}
            </span>
          ) : (
            <span className="mono lime f14 nw">{xpText(q)}</span>
          )}
        </span>
        {multi ? (
          <div className="rw" style={{ gap: "5px" }}>
            {Array.from({ length: q.total }, (_, i) => (
              <i key={i} className="f1" style={{ height: "6px", borderRadius: "99px", background: i < q.done || q.complete ? "#d4ff3a" : "#262050" }} />
            ))}
          </div>
        ) : null}
        <span className="mut f13 el">{q.line}</span>
        {meta ? <span className="dim f12 el">{q.meta}</span> : null}
        {q.reward ? (
          <span className="mut f12 rw g4">
            <Ico k="i7" s={14} c="#ffc83a" />
            {q.reward.name}, {fmt(q.reward.left)} left
          </span>
        ) : null}
      </span>
    </Link>
  );
}

/** Photo card of a quest (design: ph with scrim). */
export function TileCard({ q, h = 172, size = "f20" }: { q: QuestCard; h?: number; size?: string }) {
  const pct = q.complete ? 100 : q.total ? Math.round((q.done / q.total) * 100) : 0;
  return (
    <Link className="ph" href={q.href} style={{ height: `${h}px`, borderRadius: "22px" }}>
      <img src={media(q.img)} alt="" style={{ objectPosition: "center" }} />
      <div className="scr" />
      <span style={{ position: "absolute", left: "12px", top: "12px" }}>
        <span className="cp glass">
          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: FORM_COLOUR[q.form] ?? "#4cd3ff", display: "block" }} />
          {q.formLabel}
        </span>
      </span>
      {xpText(q) ? (
        <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>
          {xpText(q)}
        </span>
      ) : null}
      <div className="col g4" style={{ position: "absolute", left: "14px", right: "14px", bottom: "13px" }}>
        <h3 className={"dsp " + size}>{q.title}</h3>
        <span className="f13" style={{ color: "#d9d4ee" }}>
          {q.line}
          {q.reward ? `. Prize: ${q.reward.name}, ${fmt(q.reward.left)} left` : ""}
        </span>
        {pct > 0 ? (
          <div style={{ marginTop: "2px" }}>
            <div className="pb" style={{ height: "5px", background: "rgba(247,243,234,.22)" }}>
              <i style={{ width: `${pct}%`, background: "#d4ff3a" }} />
            </div>
          </div>
        ) : null}
      </div>
    </Link>
  );
}

/** The featured quest (design: big ph on Today). */
export function Hero({ q, h }: { q: QuestCard; h: number }) {
  return (
    <Link className="ph" href={q.href} style={{ height: `${h}px` }}>
      <img src={media(q.img)} alt="" style={{ objectPosition: "center" }} />
      <div className="scr" />
      <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
        <Ico k="i3" s={14} c="#d4ff3a" />
        Picked for you
      </span>
      {xpText(q) ? (
        <span className="cp lime mono" style={{ position: "absolute", right: "14px", top: "14px", fontSize: "15px" }}>
          {xpText(q)}
        </span>
      ) : null}
      <div className="col g10" style={{ position: "absolute", left: "18px", right: "18px", bottom: "16px" }}>
        <h2 className="dsp f30" style={{ maxWidth: "520px" }}>
          {q.title}
        </h2>
        <div className="rw g8 wr">
          <span className="cp glass">{q.formLabel}</span>
          {q.brand ? <span className="cp glass">{q.brand}</span> : null}
          {q.points ? <span className="cp glass">{fmt(q.points)} pts</span> : null}
          {q.reward ? (
            <span className="cp glass">
              <Ico k="i7" s={14} />
              {fmt(q.reward.left)} left
            </span>
          ) : null}
        </div>
        <span className="f14" style={{ color: "#d9d4ee" }}>
          {q.state === "new" ? q.summary : q.line}
        </span>
      </div>
    </Link>
  );
}

export function LiveBanner({ live }: { live: Live }) {
  return (
    <Link className="card vio rw g12" href={live.href} style={{ padding: "14px 16px" }}>
      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#100c24", color: "#d4ff3a", flexShrink: "0" }}>
        <Ico k="i24" s={22} />
      </span>
      <span className="col f1" style={{ minWidth: "0" }}>
        <span className="b f16 nw">Live moment now</span>
        <span className="f13 sb">
          {live.title}
          {live.artist ? `, ${live.artist}` : ""}
        </span>
      </span>
      <span className="mono f16 nw" style={{ flexShrink: "0" }}>{live.endsIn && live.endsIn.length <= 9 ? live.endsIn : `to ${live.endsAt}`}</span>
    </Link>
  );
}

export function StreakCard({ streak, week, doneToday }: { streak: number; week: { label: string; state: string }[]; doneToday: boolean }) {
  return (
    <div className="card" style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
      <div className="rw jb">
        <span className="b rw g6">
          <Ico k="i1" s={17} c="#d4ff3a" />
          {streak} {streak === 1 ? "day" : "days"} in a row
        </span>
        <Link className="mut f13" href="/streak">
          {doneToday ? "today is done" : `today makes ${streak + 1}`}
        </Link>
      </div>
      <div className="rw jb">
        {week.map((d, i) => (
          <span key={i} className="col ac g4">
            {d.state === "done" ? (
              <span className="wd" style={{ background: "#d4ff3a" }}>
                <Ico k="i2" s={17} c="#100c24" w={3} />
              </span>
            ) : d.state === "today" ? (
              <span className="wd" style={{ border: "2px dashed #d4ff3a" }}>
                <Ico k="i1" s={16} c="#d4ff3a" />
              </span>
            ) : (
              <span className="wd" style={{ background: "#262050" }} />
            )}
            <span className="f12 sb" style={{ color: "#f7f3ea" }}>
              {d.label}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function ShowRow({ s, first }: { s: Show; first?: boolean }) {
  return (
    <div className="rw g12" style={{ padding: "12px 0", borderTop: first ? "0" : "1px solid #3a3368" }}>
      <span className={"mono f14 " + (s.status === "now" ? "lime" : "mut")} style={{ width: "44px" }}>
        {s.time}
      </span>
      <img className="th" src={media(s.img)} alt="" style={{ width: "52px", height: "52px", borderRadius: "14px", objectPosition: "center" }} />
      <span className="col f1">
        <span className="b">{s.artist}</span>
        <span className="mut f13">{[s.stage, s.genre].filter(Boolean).join(", ")}</span>
      </span>
      <span className="col ae g4">
        {s.status === "now" ? <span className="cp sm lime">Now</span> : s.status === "next" ? <span className="cp sm vio">Next</span> : null}
        {s.end ? <span className="mono mut f12">to {s.end}</span> : null}
      </span>
      <form action={toggleSavedSet} style={{ margin: "0", display: "flex" }}>
        <input type="hidden" name="id" value={s.id} />
        <button type="submit" className="ib sm" aria-label={s.saved ? `Remove ${s.artist} from saved` : `Save ${s.artist}`} aria-pressed={s.saved ? "true" : "false"}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill={s.saved ? "#d4ff3a" : "none"} stroke={s.saved ? "#d4ff3a" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20s-7-4.600-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.400-7 10-7 10z" />
          </svg>
        </button>
      </form>
    </div>
  );
}

export function FeedList({ feed }: { feed: FeedRow[] }) {
  if (!feed.length) return <span className="mut f13" style={{ padding: "10px 0", display: "block" }}>Nothing yet. Finish a quest to show up here.</span>;
  return (
    <>
      {feed.map((f) => (
        <div key={f.id} className="rw g12" style={{ padding: "10px 0" }}>
          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: f.colour, fontSize: "14px" }}>
            {f.first.charAt(0).toUpperCase()}
          </span>
          <span className="col f1">
            <span className="f14">
              <span className="b">{f.first}</span>
              {" " + f.text}
            </span>
            <span className="mut f12">{f.ago}</span>
          </span>
        </div>
      ))}
    </>
  );
}

export function Chips({ chips, on = "on", off = "sur", size = "lg" }: { chips: Chip[]; on?: string; off?: string; size?: string }) {
  return (
    <>
      {chips.map((c) => (
        <Link key={c.label} className={`cp ${size} ${c.on ? on : off}`} href={c.href} aria-current={c.on ? "true" : undefined}>
          {c.label}
        </Link>
      ))}
    </>
  );
}

/** Real search field in the drawn `.inp` wrapper (GET /search?q=). */
export function SearchField({ q, className = "inp pill on rw", placeholder = "Search quests, places, artists, prizes", autoFocus }: { q?: string; className?: string; placeholder?: string; autoFocus?: boolean }) {
  return (
    <form action="/search" method="get" role="search" className={className} style={{ margin: "0" }}>
      <Ico k="i8" s={18} />
      <input className="f1" type="search" name="q" defaultValue={q ?? ""} placeholder={placeholder} aria-label="Search" autoFocus={autoFocus} style={{ ...bare, fontSize: "inherit" }} />
      {q ? (
        <Link href="/search" aria-label="Clear search" style={{ display: "flex" }}>
          <Ico k="i14" s={18} c="#a9a3c9" />
        </Link>
      ) : null}
    </form>
  );
}

/** Desktop frame shared by the fan home screens: sidebar + top bar + content. */
export function DShell({ active, title, sub, fan, q, children }: { active: string; title: string; sub?: string; fan: FanHead; q?: string; children: ReactNode }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active={active} />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <div className="col f1">
              <h1 className="dsp f32">{title}</h1>
              {sub ? <span className="mut f14">{sub}</span> : null}
            </div>
            <SearchField q={q} className="dsearch" />
            <Link className="cp lg sur" href="/streak">
              <Ico k="i1" s={16} c="#d4ff3a" />
              {fan.streak}
            </Link>
            <Link className="cp lg sur mono" href="/shop">
              <span className="lime">{fmt(fan.points)}</span>
              {" pts"}
            </Link>
            <Link className="ib line" href="/inbox" aria-label={fan.unread ? `Inbox, ${fan.unread} unread` : "Inbox"} style={{ position: "relative" }}>
              <Ico k="i0" s={20} />
              {fan.unread ? <span style={{ position: "absolute", right: "8px", top: "8px", width: "9px", height: "9px", borderRadius: "9px", background: "#d4ff3a" }} /> : null}
            </Link>
          </header>
          <div className="dcont">{children}</div>
        </div>
      </div>
    </div>
  );
}
