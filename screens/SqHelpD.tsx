import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";

import type { Account } from "@/features/auth/queries";
// Design: design-ref/SqHelpD.dc.html (desktop, 1440)
export default function SqHelpD({ a }: { a: Account }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "990px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href="/profile" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">
                Settings
              </h1>
            </div>
            <Link className="cp lg sur" href="/streak">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
              </svg>
              {a.streak}
            </Link>
            <Link className="cp lg sur mono" href="/shop">
              <span className="lime">
                {a.pointsText}
              </span>
              {" pts"}
            </Link>
            <Link className="ib line" href="/inbox" aria-label="Inbox">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
              </svg>
            </Link>
          </header>
          <div className="dcont">
            <div style={{ display: "grid", gridTemplateColumns: "264px minmax(0,680px)", gap: "32px", alignItems: "start" }}>
              <div className="card col g2" style={{ padding: "10px" }}>
                <Link className="dnav" href="/settings">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" />
                  </svg>
                  General
                </Link>
                <Link className="dnav" href="/settings/profile">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6" />
                  </svg>
                  Edit profile
                </Link>
                <Link className="dnav" href="/settings/notifications">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
                  </svg>
                  Notifications
                </Link>
                <Link className="dnav" href="/settings/accounts">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1" />
                  </svg>
                  Connected accounts
                </Link>
                <Link className="dnav" href="/settings/privacy">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z" />
                  </svg>
                  Privacy and data
                </Link>
                <Link className="dnav on" href="/help">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 1-1 1.700M12 17v.5" />
                  </svg>
                  Help
                </Link>
                <div className="hr" style={{ margin: "10px 0" }} />
                <Link className="dnav" href="/logout">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10" />
                  </svg>
                  Log out
                </Link>
                <Link className="dnav" href="/settings/delete" style={{ color: "#ff5a5a" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
                  </svg>
                  Delete account
                </Link>
              </div>
              <div className="col g20">
                <div className="col g8">
                  <h1 className="dsp f44">
                    How can we help?
                  </h1>
                </div>
                <div className="fld">
                  <div className="inp pill">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="6.5" />
                      <path d="M16 16l4.5 4.5" />
                    </svg>
                    <span className="f1 dim">
                      Search help
                    </span>
                  </div>
                </div>
                <div className="gr c3" style={{ gap: "10px" }}>
                  <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                    <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                        <circle cx="12" cy="13" r="3.5" />
                      </svg>
                    </span>
                    <span className="b f15">
                      My proof was not accepted
                    </span>
                    <span className="mut f13">
                      6 articles
                    </span>
                  </div>
                  <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                    <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#ffc83a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                      </svg>
                    </span>
                    <span className="b f15">
                      Prizes and pick-up
                    </span>
                    <span className="mut f13">
                      8 articles
                    </span>
                  </div>
                  <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                    <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#8c6bff", color: "#100c24" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z" />
                      </svg>
                    </span>
                    <span className="b f15">
                      Points, XP and levels
                    </span>
                    <span className="mut f13">
                      5 articles
                    </span>
                  </div>
                  <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                    <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#4cd3ff", color: "#100c24" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="8" cy="15" r="4" />
                        <path d="M11 12l9-9M16 7l3 3M14 9l2 2" />
                      </svg>
                    </span>
                    <span className="b f15">
                      Sign-in and account
                    </span>
                    <span className="mut f13">
                      7 articles
                    </span>
                  </div>
                  <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                    <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#ff5b3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 18h18M5 18V9l7-4 7 4v9M9 18v-5h6v5" />
                      </svg>
                    </span>
                    <span className="b f15">
                      At the event
                    </span>
                    <span className="mut f13">
                      9 articles
                    </span>
                  </div>
                  <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                    <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#3ddc84", color: "#100c24" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z" />
                      </svg>
                    </span>
                    <span className="b f15">
                      Privacy and fair play
                    </span>
                    <span className="mut f13">
                      4 articles
                    </span>
                  </div>
                </div>
                <div className="col g8">
                  <span className="lab">
                    People ask
                  </span>
                  <div className="card">
                    <div className="lr">
                      <span className="b f1">
                        Why was my photo sent to review?
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div className="lr">
                      <span className="b f1">
                        I was there but the check-in failed
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div className="lr">
                      <span className="b f1">
                        My prize ran out while I was in the queue
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div className="lr">
                      <span className="b f1">
                        How do season tiers reset?
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="card" style={{ padding: "16px" }}>
                  <div className="rw g12">
                    <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 5h16v11H9l-5 4z" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b">
                        Chat with the crew
                      </span>
                      <span className="mut f13">
                        Replies in about 5 minutes during events
                      </span>
                    </span>
                    <Link className="bt sm" href="/states/feedback">
                      Start a chat
                    </Link>
                  </div>
                  <div className="hr" style={{ margin: "14px 0" }} />
                  <div className="rw g12">
                    <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#262050", color: "#f7f3ea" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 21V4M5 4h12l-2 4 2 4H5" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b">
                        Report a problem
                      </span>
                      <span className="mut f13">
                        A broken quest, a wrong place, someone cheating
                      </span>
                    </span>
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
