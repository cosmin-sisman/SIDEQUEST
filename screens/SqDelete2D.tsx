import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqDelete2D.dc.html (desktop, 1440)
export default function SqDelete2D() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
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
                <Link className="dnav on" href="/settings/delete" style={{ color: "#ff5a5a" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
                  </svg>
                  Delete account
                </Link>
              </div>
              <div className="col g20">
                <div className="col g10">
                  <span className="cp bad">
                    Step 2 of 2
                  </span>
                  <h1 className="dsp f44">
                    Confirm it is you
                  </h1>
                  <p className="mut f16">
                    One last check, then your account is scheduled for deletion.
                  </p>
                </div>
                <div className="col g8">
                  <span className="lab">
                    Why are you leaving? It helps us fix things.
                  </span>
                  <div className="card">
                    <div className="lr">
                      <span className="rad">
                        <i />
                      </span>
                      <span className="f1 ">
                        Too many notifications
                      </span>
                    </div>
                    <div className="lr">
                      <span className="rad on">
                        <i />
                      </span>
                      <span className="f1 b">
                        I do not go to events anymore
                      </span>
                    </div>
                    <div className="lr">
                      <span className="rad">
                        <i />
                      </span>
                      <span className="f1 ">
                        I am worried about my data
                      </span>
                    </div>
                    <div className="lr">
                      <span className="rad">
                        <i />
                      </span>
                      <span className="f1 ">
                        Something else
                      </span>
                    </div>
                  </div>
                </div>
                <div className="gr c2">
                  <div className="fld">
                    <span className="lab">
                      Type DELETE to continue
                    </span>
                    <div className="inp err">
                      <span className="f1">
                        DELETE
                      </span>
                    </div>
                  </div>
                  <div className="fld">
                    <span className="lab">
                      Code we sent to ana@example.com
                    </span>
                    <div className="inp">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
                      </svg>
                      <span className="f1">
                        4 8 2 1 9 3
                      </span>
                    </div>
                  </div>
                </div>
                <div className="card rw g12 as" style={{ padding: "14px 16px", background: "rgba(255,90,90,.08)", borderColor: "rgba(255,90,90,.4)" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff5a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
                  </svg>
                  <span className="f1 f14">
                    {"You are signed out everywhere today. We erase everything on "}
                    <span className="b">
                      9 August
                    </span>
                    . Sign in before then to stop it.
                  </span>
                </div>
                <div className="rw g12">
                  <Link className="bt md danger" href="/settings/deleted">
                    Delete my account
                  </Link>
                  <Link className="bt md sec" href="/profile">
                    Cancel
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
