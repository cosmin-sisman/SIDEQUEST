import Link from "next/link";
import type { ReactNode } from "react";
import { media } from "@/lib/media";
import { currentEvent, getFan } from "@/lib/session";
import { fmt, initials, levelFor } from "@/lib/levels";
import type { EventRow } from "@/lib/types";

const NAV: [string, string, ReactNode][] = [
  ["Today", "/today", <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>],
  ["Quests", "/quests", <><circle cx="12" cy="12" r="9" /><path d="M15.500 8.500l-2 5-5 2 2-5z" /></>],
  ["Map", "/map", <><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>],
  ["Rewards", "/rewards", <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />],
  ["Friends", "/friends", <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" /></>],
  ["Season", "/season", <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />],
];

function when(ev: EventRow): string {
  const now = Date.now();
  const s = ev.starts_at ? new Date(ev.starts_at).getTime() : null;
  const e = ev.ends_at ? new Date(ev.ends_at).getTime() : null;
  if (s && now < s) {
    const d = Math.ceil((s - now) / 86400000);
    return d <= 1 ? "tomorrow" : `${d} days`;
  }
  if (e && now > e) return "ended";
  return "live";
}

// Design: dside. `active` is the label of the current nav item. Loads the fan and the event itself.
export async function FanSidebar({ active }: { active?: string }) {
  const fan = await getFan();
  let ev: EventRow | null = null;
  try {
    ev = await currentEvent();
  } catch {
    ev = null;
  }
  const lvl = levelFor(fan?.xp ?? 0);
  const name = [fan?.first_name, fan?.last_name].filter(Boolean).join(" ") || "Your profile";
  const eventOn = !!ev && (active === ev.name || active === "Aurora" || active === "Event");
  return (
    <aside className="dside">
      <Link href="/today" style={{ padding: "0 10px 24px", display: "block" }}>
        <span className="rw g10">
          <span className="it" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#d4ff3a" }}>
            <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
            </svg>
          </span>
          <span className="dsp" style={{ fontSize: "22px", color: "#f7f3ea" }}>
            sidequest
          </span>
        </span>
      </Link>
      {NAV.map(([label, href, icon]) => (
        <Link key={label} href={href} className={"dnav" + (active === label ? " on" : "")}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {icon}
          </svg>
          {label}
        </Link>
      ))}
      {ev ? (
        <>
          <span className="dnavl">{ev.status === "live" ? "Happening now" : "Happening soon"}</span>
          <Link href="/event" className={"dnav" + (eventOn ? " on" : "")}>
            <img className="th" src={media(ev.img)} alt="" style={{ width: "26px", height: "26px", borderRadius: "8px", objectPosition: "center 80%" }} />
            {ev.name}
            <span className="cp sm vio" style={{ marginLeft: "auto" }}>
              {when(ev)}
            </span>
          </Link>
        </>
      ) : null}
      <span className="f1" />
      <Link className="card col g10" href="/levels" style={{ padding: "14px", borderRadius: "18px", marginBottom: "8px" }}>
        <span className="rw jb">
          <span className="b f14">{lvl.name}</span>
          <span className="mono f12 lime">{fmt(fan?.xp)} XP</span>
        </span>
        <div className="pb" style={{ height: "8px", background: "#262050" }}>
          <i style={{ width: `${Math.round(lvl.progress * 100)}%`, background: "#d4ff3a" }} />
        </div>
        <span className="mut f12">{lvl.next ? `${fmt(lvl.toNext)} XP to ${lvl.next}` : "Top level"}</span>
      </Link>
      <Link className="rw g10" href="/profile" style={{ padding: "8px 10px" }}>
        <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: fan?.colour || "#d4ff3a", fontSize: "15px" }}>
          {initials(fan?.first_name)}
        </span>
        <span className="col f1">
          <span className="b f14">{name}</span>
          <span className="mut f12">{fan ? `${fmt(fan.points)} pts${fan.city ? `, ${fan.city}` : ""}` : ""}</span>
        </span>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" />
        </svg>
      </Link>
    </aside>
  );
}
