import Link from "next/link";

// Generated from the design (tabbar). `active` is the label of the current nav item.
export function BrandTabBar({ active }: { active?: string }) {
  return (
    <nav className="tabbar" aria-label="Main">
      <Link href="/brand" className={"tab" + (active === "Home" ? " on" : "")}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
        </svg>
        <span>
          Home
        </span>
      </Link>
      <Link href="/brand/new" className={"tab" + (active === "Quests" ? " on" : "")}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M15.500 8.500l-2 5-5 2 2-5z" />
        </svg>
        <span>
          Quests
        </span>
      </Link>
      <Link href="/brand/report" className={"tab" + (active === "Report" ? " on" : "")}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3" />
        </svg>
        <span>
          Report
        </span>
      </Link>
    </nav>
  );
}
