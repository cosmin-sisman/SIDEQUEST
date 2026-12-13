import Link from "next/link";
import { media } from "@/lib/media";
import { initials } from "@/lib/levels";
import { shellData, fmtRange } from "@/features/console/queries";
import { signOut } from "@/features/console/actions";

const ROLE: Record<string, string> = { owner: "Owner", organizer: "Organizer", moderator: "Moderator", brand: "Brand partner", artist: "Artist", crew_lead: "Crew lead", crew: "Crew" };
const Badge = ({ n }: { n: number }) =>
  n > 0 ? (
    <span className="cp sm" style={{ marginLeft: "auto", background: "#262050" }}>
      {n}
    </span>
  ) : null;

// Generated from the design (cside). `active` is the label of the current nav item.
export async function ConsoleSidebar({ active }: { active?: string }) {
  const { staff, event, pending, review, flags } = await shellData();
  const [first, last] = (staff?.name ?? "").split(" ");
  return (
    <aside className="cside" style={{ position: "sticky", top: 0, height: "100dvh", overflowY: "auto", alignSelf: "start" }}>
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
      <Link className="rw g10" href="/console/events" style={{ padding: "8px 10px", borderRadius: "14px", background: "#1b1638", border: "1px solid #3a3368", marginBottom: "6px" }}>
        <img className="th" src={media(event?.img)} alt="" style={{ width: "34px", height: "34px", borderRadius: "10px", objectPosition: "center 80%", background: "#262050" }} />
        <span className="col f1">
          <span className="b f14 el">
            {event?.name ?? "No event yet"}
          </span>
          <span className="mut f12">
            {event ? fmtRange(event.starts_at, event.ends_at) : "Create your first event"}
          </span>
        </span>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 9l7 7 7-7" />
        </svg>
      </Link>
      <span className="cnavl">
        Run
      </span>
      <Link href="/console" className={"cnav" + (active === "Overview" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
        </svg>
        Overview
      </Link>
      <Link href="/console/live" className={"cnav" + (active === "Live ops" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12h4l3-7 4 14 3-7h6" />
        </svg>
        Live ops
        <span className="live" style={{ marginLeft: "auto" }} />
      </Link>
      <span className="cnavl">
        Build
      </span>
      <Link href="/console/quests" className={"cnav" + (active === "Quests" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M15.500 8.500l-2 5-5 2 2-5z" />
        </svg>
        Quests
        <Badge n={pending} />
      </Link>
      <Link href="/console/season" className={"cnav" + (active === "Seasons" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
        </svg>
        Seasons
      </Link>
      <Link href="/console/places" className={"cnav" + (active === "Places" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        Places
      </Link>
      <Link href="/console/rewards" className={"cnav" + (active === "Rewards" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
        </svg>
        Rewards
      </Link>
      <span className="cnavl">
        Review
      </span>
      <Link href="/console/moderation" className={"cnav" + (active === "Moderation" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        Moderation
        <Badge n={review} />
      </Link>
      <Link href="/console/fraud" className={"cnav" + (active === "Fraud" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z" />
        </svg>
        Fraud
        <Badge n={flags} />
      </Link>
      <Link href="/console/partners" className={"cnav" + (active === "Partners" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
        </svg>
        Partners
        <Badge n={pending} />
      </Link>
      <span className="cnavl">
        Grow
      </span>
      <Link href="/console/analytics" className={"cnav" + (active === "Analytics" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3" />
        </svg>
        Analytics
      </Link>
      <Link href="/console/fans" className={"cnav" + (active === "Fans" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
        </svg>
        Fans
      </Link>
      <Link href="/console/push" className={"cnav" + (active === "Push" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 10v4l3 .500v-5zM7 9.500L19 5v14L7 14.500M9 15v4h3v-3" />
        </svg>
        Push
      </Link>
      <span className="cnavl">
        Settings
      </span>
      <Link href="/console/team" className={"cnav" + (active === "Team" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="8" cy="9" r="3" />
          <circle cx="16" cy="9" r="3" />
          <path d="M2.500 19c.600-3 2.800-4.500 5.500-4.500s4.900 1.500 5.500 4.500M13 14.800c.900-.200 1.900-.300 3-.300 2.700 0 4.900 1.500 5.500 4.500" />
        </svg>
        Team
      </Link>
      <Link href="/console/integrations" className={"cnav" + (active === "Integrations" ? " on" : "")}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
        </svg>
        Integrations
      </Link>
      <span className="f1" style={{ minHeight: "8px" }} />
      <span className="rw g10" style={{ padding: "10px" }}>
        <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#4cd3ff", fontSize: "13px" }}>
          {initials(first, last)}
        </span>
        <span className="col f1">
          <span className="b f13 el">
            {staff?.name ?? "Not signed in"}
          </span>
          <span className="mut f12 el">
            {staff ? [ROLE[staff.role] ?? staff.role, staff.org].filter(Boolean).join(", ") : "Sign in to continue"}
          </span>
        </span>
        <form action={signOut}>
          <button type="submit" aria-label="Sign out" title="Sign out" style={{ background: "transparent", border: 0, padding: "4px", display: "flex", color: "#a9a3c9" }}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10" />
            </svg>
          </button>
        </form>
      </span>
    </aside>
  );
}
