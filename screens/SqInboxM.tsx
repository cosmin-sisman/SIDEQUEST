import Link from "next/link";
import { FanTabBar } from "@/components/shell/FanTabBar";

// Design: design-ref/SqInboxM.dc.html (phone, 390)
export default function SqInboxM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "856px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/today" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span className="b f16">
          Inbox
        </span>
        <Link className="ib" href="/settings/notifications" aria-label="Notification settings">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" />
          </svg>
        </Link>
      </div>
      <div className="px col g10" style={{ paddingTop: "20px" }}>
        <div className="rw jb">
          <span className="lab">
            New
          </span>
          <span className="sb f13 lime">
            Mark all as read
          </span>
        </div>
        <div className="card">
          <Link className="lr" href="/proof/live">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
              </svg>
            </span>
            <span className="col f1 g2">
              <span className="b">
                Live moment in 10 minutes
              </span>
              <span className="mut f13">
                Lumen goes dark at 23:00. You are 4 minutes away.
              </span>
              <span className="dim f12">
                now
              </span>
            </span>
            <span style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#d4ff3a", flexShrink: "0" }} />
          </Link>
          <Link className="lr" href="/outcome/success">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#3ddc84", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <span className="col f1 g2">
              <span className="b">
                Your photo was approved
              </span>
              <span className="mut f13">
                The Blue Heron mural counts. +50 XP, +30 points.
              </span>
              <span className="dim f12">
                18 min ago
              </span>
            </span>
            <span style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#d4ff3a", flexShrink: "0" }} />
          </Link>
          <Link className="lr" href="/quests/team">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#4cd3ff", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
              </svg>
            </span>
            <span className="col f1 g2">
              <span className="b">
                Vlad wants to team up
              </span>
              <span className="mut f13">
                Join his team for Floralia Spring.
              </span>
              <span className="dim f12">
                1 h ago
              </span>
            </span>
            <span style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#d4ff3a", flexShrink: "0" }} />
          </Link>
        </div>
        <span className="lab" style={{ marginTop: "10px" }}>
          Earlier
        </span>
        <div className="card">
          <Link className="lr" href="/rewards/ticket">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#ffc83a", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
              </svg>
            </span>
            <span className="col f1 g2">
              <span className="b">
                Your free espresso expires tomorrow
              </span>
              <span className="mut f13">
                Show the code at Măr Café before 20:00.
              </span>
              <span className="dim f12">
                3 h ago
              </span>
            </span>
          </Link>
          <Link className="lr" href="/season">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#8c6bff", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
              </svg>
            </span>
            <span className="col f1 g2">
              <span className="b">
                Season tier 2 unlocked
              </span>
              <span className="mut f13">
                Aurora Summer. Your reward is in the wallet.
              </span>
              <span className="dim f12">
                yesterday
              </span>
            </span>
          </Link>
          <Link className="lr" href="/quests">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#ff5b3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M15.500 8.500l-2 5-5 2 2-5z" />
              </svg>
            </span>
            <span className="col f1 g2">
              <span className="b">
                New weekly quests
              </span>
              <span className="mut f13">
                Three new quests, until Sunday.
              </span>
              <span className="dim f12">
                Monday
              </span>
            </span>
          </Link>
        </div>
      </div>
      <FanTabBar active="Today" />
    </div>
  );
}
