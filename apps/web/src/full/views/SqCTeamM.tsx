// Team and roles (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqCTeamM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "1611px" } as CSSProperties}>
      <div className="cmtop">
        <img className="th" src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="" style={{ width: "36px", height: "36px", borderRadius: "11px", objectPosition: "center 80%" }} />
        <div className="col f1">
          <span className="dsp f20 el">{"Team"}</span>
          <span className="mut f12 el">{"6 people, 1 invited"}</span>
        </div>
        <button type="button" className="ib sm line" aria-label="Alerts">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
          </svg>
        </button>
      </div>
      <div className="col g16" style={{ padding: "16px" }}>
        <div className="card col g12" style={{ padding: "18px" }}>
          <span className="b f16">{"Invite someone"}</span>
          <div className="fld">
            <div className="inp md">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
              </svg>
              <input className="f1 sq-field" placeholder={"name@company.example"} type="email" autoComplete="off" />
            </div>
          </div>
          <div className="rw g10">
            <span className="cp lg sur f1" style={{ justifyContent: "space-between" }}>
              {"Quest editor"}
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 9l7 7 7-7" />
              </svg>
            </span>
            <button type="button" className="bt sm">{"Send invite"}</button>
          </div>
          <span className="mut f12">{"They get a link that works for 7 days. Everyone signs in with two steps."}</span>
        </div>
        <div className="col g10">
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#4cd3ff", fontSize: "14px" }}>{"R"}</span>
                <span className="col">
                  <span className="b">{"Radu Pop"}</span>
                  <span className="mut f12">{"radu@northlight.example"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Role"}</span>
              <span className="sb">
                <span className="cp sm sur">
                  {"Owner"}
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 9l7 7 7-7" />
                  </svg>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Can work on"}</span>
              <span className="sb">{"Everything"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Last active"}</span>
              <span className="sb">{"Now"}</span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#d4ff3a", fontSize: "14px" }}>{"I"}</span>
                <span className="col">
                  <span className="b">{"Ilinca Dobre"}</span>
                  <span className="mut f12">{"ilinca@northlight.example"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Role"}</span>
              <span className="sb">
                <span className="cp sm sur">
                  {"Admin"}
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 9l7 7 7-7" />
                  </svg>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Can work on"}</span>
              <span className="sb">{"Everything but billing"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Last active"}</span>
              <span className="sb">{"12 min ago"}</span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#8c6bff", fontSize: "14px" }}>{"M"}</span>
                <span className="col">
                  <span className="b">{"Mara Stan"}</span>
                  <span className="mut f12">{"mara@northlight.example"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Role"}</span>
              <span className="sb">
                <span className="cp sm sur">
                  {"Quest editor"}
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 9l7 7 7-7" />
                  </svg>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Can work on"}</span>
              <span className="sb">{"Aurora Summer"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Last active"}</span>
              <span className="sb">{"1 h ago"}</span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ffc83a", fontSize: "14px" }}>{"T"}</span>
                <span className="col">
                  <span className="b">{"Tibi Rusu"}</span>
                  <span className="mut f12">{"tibi@northlight.example"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Role"}</span>
              <span className="sb">
                <span className="cp sm sur">
                  {"Moderator"}
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 9l7 7 7-7" />
                  </svg>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Can work on"}</span>
              <span className="sb">{"Proofs and fair play"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Last active"}</span>
              <span className="sb">{"Now"}</span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ff5b3a", fontSize: "14px" }}>{"P"}</span>
                <span className="col">
                  <span className="b">{"Paul Enache"}</span>
                  <span className="mut f12">{"paul@northlight.example"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Role"}</span>
              <span className="sb">
                <span className="cp sm sur">
                  {"Crew lead"}
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 9l7 7 7-7" />
                  </svg>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Can work on"}</span>
              <span className="sb">{"Brisa stand"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Last active"}</span>
              <span className="sb">{"Now"}</span>
            </div>
          </div>
        </div>
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">{"Roles"}</h2>
            </div>
          </div>
          <div className="rw jb f14" style={{ padding: "9px 0" }}>
            <span className="sb">{"Owner"}</span>
            <span className="mut f13">{"Everything"}</span>
          </div>
          <div className="rw jb f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="sb">{"Admin"}</span>
            <span className="mut f13">{"Everything but billing"}</span>
          </div>
          <div className="rw jb f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="sb">{"Quest editor"}</span>
            <span className="mut f13">{"Builds, cannot publish"}</span>
          </div>
          <div className="rw jb f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="sb">{"Moderator"}</span>
            <span className="mut f13">{"Proofs and fair play"}</span>
          </div>
          <div className="rw jb f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="sb">{"Crew lead"}</span>
            <span className="mut f13">{"Scans and stock"}</span>
          </div>
          <div className="rw jb f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="sb">{"Brand partner"}</span>
            <span className="mut f13">{"Own quests, totals only"}</span>
          </div>
          <div className="rw jb f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="sb">{"Artist"}</span>
            <span className="mut f13">{"Live moments"}</span>
          </div>
        </section>
      </div>
      <nav className="tabbar" aria-label="Main">
        <A to="SqCOverviewM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
          </svg>
          <span>{"Overview"}</span>
        </A>
        <A to="SqCLiveM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12h4l3-7 4 14 3-7h6" />
          </svg>
          <span>{"Live"}</span>
        </A>
        <A to="SqCQuestsM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M15.500 8.500l-2 5-5 2 2-5z" />
          </svg>
          <span>{"Quests"}</span>
        </A>
        <A to="SqCModerationM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span>{"Review"}</span>
        </A>
        <A to="SqCTeamM" className="tab on">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <span>{"More"}</span>
        </A>
      </nav>
    </div>
  )
}
