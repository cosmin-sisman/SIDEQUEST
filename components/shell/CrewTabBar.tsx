import Link from "next/link";

// Generated from the design (tabbar). `active` is the label of the current nav item.
export function CrewTabBar({ active }: { active?: string }) {
  return (
    <nav className="tabbar" aria-label="Main">
      <Link href="/crew/scan" className={"tab" + (active === "Scan" ? " on" : "")}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
        </svg>
        <span>
          Scan
        </span>
      </Link>
      <Link href="/crew/station" className={"tab" + (active === "Stand" ? " on" : "")}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
        </svg>
        <span>
          Stand
        </span>
      </Link>
      <Link href="/crew" className={"tab" + (active === "Shift" ? " on" : "")}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6" />
        </svg>
        <span>
          Shift
        </span>
      </Link>
    </nav>
  );
}
