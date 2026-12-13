import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";

import type { Account } from "@/features/auth/queries";
import { SettingToggle } from "@/features/auth/ui";
// Design: design-ref/SqPrivacyD.dc.html (desktop, 1440)
export default function SqPrivacyD({ a }: { a: Account }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "938px" }}>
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
                <Link className="dnav on" href="/settings/privacy">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z" />
                  </svg>
                  Privacy and data
                </Link>
                <Link className="dnav" href="/help">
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
                  <span className="lab">
                    Location and camera
                  </span>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="8" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Location only while a quest is open
                        </span>
                        <span className="mut f13">
                          Never in the background
                        </span>
                      </span>
                      <SettingToggle path="privacy.location_quest_only" on={a.set("privacy.location_quest_only", true)} />
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                          <circle cx="12" cy="13" r="3.5" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Proof photos and videos
                        </span>
                        <span className="mut f13">
                          Checked, then deleted after 30 days
                        </span>
                      </span>
                      <span className="cp sm">
                        30 days
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#8c6bff" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Audio matches
                        </span>
                        <span className="mut f13">
                          Ten seconds, matched on the phone, never stored
                        </span>
                      </span>
                      <span className="cp sm ok">
                        Not stored
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col g8">
                  <span className="lab">
                    What others see
                  </span>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Show me on leaderboards
                        </span>
                        <span className="mut f13">
                          First name and colour only
                        </span>
                      </span>
                      <SettingToggle path="privacy.leaderboard" on={a.set("privacy.leaderboard", true)} />
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5b3a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Show friends when I am at an event
                        </span>
                        <span className="mut f13">
                          Only inside the event area
                        </span>
                      </span>
                      <SettingToggle path="privacy.friends_see_activity" on={a.set("privacy.friends_see_activity", true)} />
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 19L16 8M14 6l4 4M18 3v3M16.500 4.500h3M6 5v2M5 6h2M19 14v2M18 15h2" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Quests picked for me
                        </span>
                        <span className="mut f13">
                          Uses your tastes and the places you checked in
                        </span>
                      </span>
                      <SettingToggle path="privacy.personalised" on={a.set("privacy.personalised", true)} />
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Let partners see my activity
                        </span>
                        <span className="mut f13">
                          Off means they see totals only, never you
                        </span>
                      </span>
                      <SettingToggle path="privacy.partners" on={a.set("privacy.partners", false)} />
                    </div>
                  </div>
                </div>
                <div className="col g8">
                  <span className="lab">
                    Your data
                  </span>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Download my data
                        </span>
                        <span className="mut f13">
                          A file with everything we hold, ready in a few minutes
                        </span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#a9a3c9" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M5.600 5.600l12.800 12.800" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Blocked people
                        </span>
                        <span className="mut f13">
                          Nobody blocked
                        </span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <Link className="lr" href="/settings/delete">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5a5a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          <span className="bad">
                            Delete account
                          </span>
                        </span>
                        <span className="mut f13">
                          Erases everything after 30 days
                        </span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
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
