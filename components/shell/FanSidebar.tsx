import Link from "next/link";
import { media } from "@/lib/media";

// Generated from the design (dside). `active` is the label of the current nav item.
export function FanSidebar({ active }: { active?: string }) {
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
      <Link href="/today" className={"dnav" + (active === "Today" ? " on" : "")}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        Today
      </Link>
      <Link href="/quests" className={"dnav" + (active === "Quests" ? " on" : "")}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M15.500 8.500l-2 5-5 2 2-5z" />
        </svg>
        Quests
      </Link>
      <Link href="/map" className={"dnav" + (active === "Map" ? " on" : "")}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        Map
      </Link>
      <Link href="/rewards" className={"dnav" + (active === "Rewards" ? " on" : "")}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
        </svg>
        Rewards
      </Link>
      <Link href="/friends" className={"dnav" + (active === "Friends" ? " on" : "")}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
        </svg>
        Friends
      </Link>
      <Link href="/season" className={"dnav" + (active === "Season" ? " on" : "")}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
        </svg>
        Season
      </Link>
      <span className="dnavl">
        Happening soon
      </span>
      <Link href="/event" className={"dnav" + (active === "Aurora" ? " on" : "")}>
        <img className="th" src={media("efc9028b23b228ad7b7f5589abdc6095.jpg")} alt="" style={{ width: "26px", height: "26px", borderRadius: "8px", objectPosition: "center 80%" }} />
        Aurora
        <span className="cp sm vio" style={{ marginLeft: "auto" }}>
          5 days
        </span>
      </Link>
      <span className="f1" />
      <Link className="card col g10" href="/levels" style={{ padding: "14px", borderRadius: "18px", marginBottom: "8px" }}>
        <span className="rw jb">
          <span className="b f14">
            Silver
          </span>
          <span className="mono f12 lime">
            2,180 XP
          </span>
        </span>
        <div className="pb" style={{ height: "8px", background: "#262050" }}>
          <i style={{ width: "39%", background: "#d4ff3a" }} />
        </div>
        <span className="mut f12">
          820 XP to Gold
        </span>
      </Link>
      <Link className="rw g10" href="/profile" style={{ padding: "8px 10px" }}>
        <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#d4ff3a", fontSize: "15px" }}>
          A
        </span>
        <span className="col f1">
          <span className="b f14">
            Ana Ionescu
          </span>
          <span className="mut f12">
            Bucharest
          </span>
        </span>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" />
        </svg>
      </Link>
    </aside>
  );
}
