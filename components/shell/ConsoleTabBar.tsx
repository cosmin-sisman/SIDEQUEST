import Link from "next/link";

// Generated from the design (tabbar). `active` is the label of the current nav item.
export function ConsoleTabBar({ active }: { active?: string }) {
  return (
    <nav className="tabbar" aria-label="Main">
      <Link href="/console" className={"tab" + (active === "Overview" ? " on" : "")}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
        </svg>
        <span>
          Overview
        </span>
      </Link>
      <Link href="/console/live" className={"tab" + (active === "Live" ? " on" : "")}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12h4l3-7 4 14 3-7h6" />
        </svg>
        <span>
          Live
        </span>
      </Link>
      <Link href="/console/quests" className={"tab" + (active === "Quests" ? " on" : "")}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M15.500 8.500l-2 5-5 2 2-5z" />
        </svg>
        <span>
          Quests
        </span>
      </Link>
      <Link href="/console/moderation" className={"tab" + (active === "Review" ? " on" : "")}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <span>
          Review
        </span>
      </Link>
      <Link href="/console/events" className={"tab" + (active === "More" ? " on" : "")}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <span>
          More
        </span>
      </Link>
    </nav>
  );
}
