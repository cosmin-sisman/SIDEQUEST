import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqNotifsD.dc.html (desktop, 1440)
export default function SqNotifsD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1139px" }}>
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
              6
            </Link>
            <Link className="cp lg sur mono" href="/shop">
              <span className="lime">
                640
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
                <Link className="dnav on" href="/settings/notifications">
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
                <div className="card" style={{ padding: "14px 16px" }}>
                  <div className="rw jb">
                    <span className="col">
                      <span className="b">
                        Quiet hours
                      </span>
                      <span className="mut f13">
                        Nothing between 23:00 and 08:00, except live moments you opted into.
                      </span>
                    </span>
                    <span className="tg on" role="switch" aria-checked="true">
                      <i />
                    </span>
                  </div>
                </div>
                <div className="col g8">
                  <span className="lab">
                    Quests
                  </span>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M15.500 8.500l-2 5-5 2 2-5z" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          A new quest near you
                        </span>
                        <span className="mut f13">
                          At most two a day
                        </span>
                      </span>
                      <span className="tg on" role="switch" aria-checked="true">
                        <i />
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7v5l3 2" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Daily quest reminder
                        </span>
                        <span className="mut f13">
                          At 18:00 if you have not played
                        </span>
                      </span>
                      <span className="tg on" role="switch" aria-checked="true">
                        <i />
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5b3a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Your streak is about to end
                        </span>
                        <span className="mut f13">
                          Two hours before midnight
                        </span>
                      </span>
                      <span className="tg on" role="switch" aria-checked="true">
                        <i />
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col g8">
                  <span className="lab">
                    At events
                  </span>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Live moments
                        </span>
                        <span className="mut f13">
                          They last a few minutes, so we ping right away
                        </span>
                      </span>
                      <span className="tg on" role="switch" aria-checked="true">
                        <i />
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Limited drops
                        </span>
                        <span className="mut f13">
                          When a drop opens and when stock runs low
                        </span>
                      </span>
                      <span className="tg on" role="switch" aria-checked="true">
                        <i />
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Schedule changes
                        </span>
                        <span className="mut f13">
                          Only for artists you saved
                        </span>
                      </span>
                      <span className="tg on" role="switch" aria-checked="true">
                        <i />
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col g8">
                  <span className="lab">
                    Friends and partners
                  </span>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="9" cy="8" r="3.5" />
                          <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Friend challenges and invites
                        </span>
                      </span>
                      <span className="tg on" role="switch" aria-checked="true">
                        <i />
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#8c6bff" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          A friend arrived at the event
                        </span>
                      </span>
                      <span className="tg" role="switch" aria-checked="false">
                        <i />
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5b3a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Offers from partners you follow
                        </span>
                        <span className="mut f13">
                          Brisa, Nord
                        </span>
                      </span>
                      <span className="tg" role="switch" aria-checked="false">
                        <i />
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col g8">
                  <span className="lab">
                    By email
                  </span>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          A weekly summary
                        </span>
                        <span className="mut f13">
                          Sent on Mondays
                        </span>
                      </span>
                      <span className="tg on" role="switch" aria-checked="true">
                        <i />
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Prize receipts
                        </span>
                        <span className="mut f13">
                          One email for every prize you claim
                        </span>
                      </span>
                      <span className="tg on" role="switch" aria-checked="true">
                        <i />
                      </span>
                    </div>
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
