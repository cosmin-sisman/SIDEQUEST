// Edit profile (desktop). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import { A } from '../link'

export default function SqEditProfileD() {
  return (
    <div style={{ minWidth: "0" }}>
      <header className="dtop">
        <A to="SqProfileD" className="ib" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </A>
        <div className="col f1">
          <h1 className="dsp f32">{"Settings"}</h1>
        </div>
        <A to="SqStreakD" className="cp lg sur">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
          </svg>
          {"6"}
        </A>
        <A to="SqShopD" className="cp lg sur mono">
          <span className="lime">{"640"}</span>
          {" pts"}
        </A>
        <A to="SqInboxD" className="ib line" aria-label="Inbox">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
          </svg>
        </A>
      </header>
      <div className="dcont">
        <div style={{ display: "grid", gridTemplateColumns: "264px minmax(0,680px)", gap: "32px", alignItems: "start" }}>
          <div className="card col g2" style={{ padding: "10px" }}>
            <A to="SqSettingsD" className="dnav">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" />
              </svg>
              {"General"}
            </A>
            <A to="SqEditProfileD" className="dnav on">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6" />
              </svg>
              {"Edit profile"}
            </A>
            <A to="SqNotifsD" className="dnav">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
              </svg>
              {"Notifications"}
            </A>
            <A to="SqAccountsD" className="dnav">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1" />
              </svg>
              {"Connected accounts"}
            </A>
            <A to="SqPrivacyD" className="dnav">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z" />
              </svg>
              {"Privacy and data"}
            </A>
            <A to="SqHelpD" className="dnav">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 1-1 1.700M12 17v.5" />
              </svg>
              {"Help"}
            </A>
            <div className="hr" style={{ margin: "10px 0" }} />
            <A to="SqLogoutD" className="dnav">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10" />
              </svg>
              {"Log out"}
            </A>
            <A to="SqDelete1D" className="dnav" style={{ color: "#ff5a5a" }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
              </svg>
              {"Delete account"}
            </A>
          </div>
          <div className="col g20">
            <div className="rw g16">
              <span className="av" aria-hidden="true" style={{ width: "84px", height: "84px", background: "#d4ff3a", fontSize: "35px" }}>{"A"}</span>
              <div className="col g10">
                <span className="lab">{"Your colour"}</span>
                <div className="rw g8">
                  <span className="av ring" style={{ width: "44px", height: "44px", background: "#d4ff3a", fontSize: "16px" }}>{"A"}</span>
                  <span className="av" style={{ width: "44px", height: "44px", background: "#4cd3ff", fontSize: "16px" }} />
                  <span className="av" style={{ width: "44px", height: "44px", background: "#ffc83a", fontSize: "16px" }} />
                  <span className="av" style={{ width: "44px", height: "44px", background: "#ff5b3a", fontSize: "16px" }} />
                  <span className="av" style={{ width: "44px", height: "44px", background: "#8c6bff", fontSize: "16px" }} />
                </div>
              </div>
            </div>
            <div className="col g14">
              <div className="fld">
                <span className="lab">{"First name"}</span>
                <div className="inp">
                  <input className="f1 sq-field" aria-label={"First name"} defaultValue={"Ana"} type="text" autoComplete="off" />
                </div>
                <span className="f12 mut">{"Friends see this."}</span>
              </div>
              <div className="fld">
                <span className="lab">{"Last name"}</span>
                <div className="inp">
                  <input className="f1 sq-field" aria-label={"Last name"} defaultValue={"Ionescu"} type="text" autoComplete="off" />
                </div>
                <span className="f12 mut">{"Only you and prize pick-up desks see this."}</span>
              </div>
              <div className="gr c2">
                <div className="fld">
                  <span className="lab">{"Birthday"}</span>
                  <div className="inp">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                    </svg>
                    <input className="f1 sq-field" aria-label={"Birthday"} defaultValue={"14 March 2004"} type="text" autoComplete="off" />
                  </div>
                </div>
                <div className="fld">
                  <span className="lab">{"City"}</span>
                  <div className="inp">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                    <input className="f1 sq-field" aria-label={"City"} defaultValue={"Bucharest"} type="text" autoComplete="off" />
                  </div>
                </div>
              </div>
              <div className="fld">
                <span className="lab">{"Email"}</span>
                <div className="inp">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
                  </svg>
                  <input className="f1 sq-field" aria-label={"Email"} defaultValue={"ana@example.com"} type="email" autoComplete="off" />
                  <span className="cp ok sm">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    {"Verified"}
                  </span>
                </div>
              </div>
            </div>
            <div className="card" style={{ padding: "16px" }}>
              <span className="lab">{"What friends see"}</span>
              <div className="rw g12" style={{ marginTop: "10px" }}>
                <span className="av" aria-hidden="true" style={{ width: "44px", height: "44px", background: "#d4ff3a", fontSize: "18px" }}>{"A"}</span>
                <span className="col f1">
                  <span className="b">{"Ana"}</span>
                  <span className="mut f13">{"Silver, 4 badges"}</span>
                </span>
                <span className="cp sm">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="15" r="5" />
                    <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                  </svg>
                  {"Silver"}
                </span>
              </div>
            </div>
            <div className="rw g12">
              <A to="SqProfileD" className="bt md">{"Save changes"}</A>
              <A to="SqSettingsD" className="bt md sec">{"Cancel"}</A>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
