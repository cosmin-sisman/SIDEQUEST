import Link from "next/link";

// Generated from the design (cside). `active` is the label of the current nav item.
export function BrandSidebar({ active }: { active?: string }) {
  return (
    <aside className="cside">
      <span style={{ padding: "6px 10px 16px", display: "block" }}>
        <span className="rw g10">
          <span className="it" style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#d4ff3a" }}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
            </svg>
          </span>
          <span className="dsp" style={{ fontSize: "18px", color: "#f7f3ea" }}>
            sidequest
          </span>
        </span>
      </span>
      <span className="rw g10" style={{ padding: "8px 10px", borderRadius: "14px", background: "#1b1638", border: "1px solid #3a3368", marginBottom: "6px" }}>
        <span className="it dsp f16" style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#ff5b3a", color: "#100c24" }}>
          b
        </span>
        <span className="col f1">
          <span className="b f14">
            Brisa
          </span>
          <span className="mut f12">
            Partner at Aurora
          </span>
        </span>
      </span>
      <span className="cnavl">
        Brisa
      </span>
      <Link href="/brand" className={"cnav" + (active === "Home" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
        </svg>
        Home
      </Link>
      <Link href="/brand/new" className={"cnav" + (active === "Quests" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M15.500 8.500l-2 5-5 2 2-5z" />
        </svg>
        Quests
      </Link>
      <Link href="/brand/report" className={"cnav" + (active === "Report" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3" />
        </svg>
        Report
      </Link>
      <span className="f1" />
      <span className="rw g10" style={{ padding: "10px" }}>
        <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#ffc83a", fontSize: "13px" }}>
          D
        </span>
        <span className="col f1">
          <span className="b f13">
            Dana Marin
          </span>
          <span className="mut f12">
            Brand manager
          </span>
        </span>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10" />
        </svg>
      </span>
    </aside>
  );
}
