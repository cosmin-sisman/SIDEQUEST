import { ConsoleSidebar } from "@/components/shell/ConsoleSidebar";

// Design: design-ref/SqCTeamD.dc.html (desktop, 1440)
export default function SqCTeamD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1166px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "900px" }}>
        <ConsoleSidebar active="Team" />
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">
                Team and roles
              </h1>
              <span className="mut f13">
                6 people, 1 invited
              </span>
            </div>
            <button type="button" className="bt md">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Invite someone
            </button>
          </header>
          <div className="ctabs">
            <span className="ctab on">
              People 7
            </span>
            <span className="ctab">
              Roles 7
            </span>
            <span className="ctab">
              Sign-in log
            </span>
          </div>
          <div className="ccont col g20">
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 320px", gap: "20px", alignItems: "start" }}>
              <div className="card" style={{ padding: "6px 8px" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th className="">
                        Person
                      </th>
                      <th className="">
                        Role
                      </th>
                      <th className="">
                        Can work on
                      </th>
                      <th className="">
                        Last active
                      </th>
                      <th className="">
                        Status
                      </th>
                      <th className="" />
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#4cd3ff", fontSize: "14px" }}>
                            R
                          </span>
                          <span className="col">
                            <span className="b">
                              Radu Pop
                            </span>
                            <span className="mut f12">
                              radu@northlight.example
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          Owner
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">
                        Everything
                      </td>
                      <td className="">
                        Now
                      </td>
                      <td className="">
                        <span className="cp sm ok">
                          Active
                        </span>
                      </td>
                      <td className="">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="5" cy="12" r="1.500" />
                          <circle cx="12" cy="12" r="1.500" />
                          <circle cx="19" cy="12" r="1.500" />
                        </svg>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#d4ff3a", fontSize: "14px" }}>
                            I
                          </span>
                          <span className="col">
                            <span className="b">
                              Ilinca Dobre
                            </span>
                            <span className="mut f12">
                              ilinca@northlight.example
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          Admin
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">
                        Everything but billing
                      </td>
                      <td className="">
                        12 min ago
                      </td>
                      <td className="">
                        <span className="cp sm ok">
                          Active
                        </span>
                      </td>
                      <td className="">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="5" cy="12" r="1.500" />
                          <circle cx="12" cy="12" r="1.500" />
                          <circle cx="19" cy="12" r="1.500" />
                        </svg>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#8c6bff", fontSize: "14px" }}>
                            M
                          </span>
                          <span className="col">
                            <span className="b">
                              Mara Stan
                            </span>
                            <span className="mut f12">
                              mara@northlight.example
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          Quest editor
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">
                        Aurora Summer
                      </td>
                      <td className="">
                        1 h ago
                      </td>
                      <td className="">
                        <span className="cp sm ok">
                          Active
                        </span>
                      </td>
                      <td className="">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="5" cy="12" r="1.500" />
                          <circle cx="12" cy="12" r="1.500" />
                          <circle cx="19" cy="12" r="1.500" />
                        </svg>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ffc83a", fontSize: "14px" }}>
                            T
                          </span>
                          <span className="col">
                            <span className="b">
                              Tibi Rusu
                            </span>
                            <span className="mut f12">
                              tibi@northlight.example
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          Moderator
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">
                        Proofs and fair play
                      </td>
                      <td className="">
                        Now
                      </td>
                      <td className="">
                        <span className="cp sm ok">
                          Active
                        </span>
                      </td>
                      <td className="">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="5" cy="12" r="1.500" />
                          <circle cx="12" cy="12" r="1.500" />
                          <circle cx="19" cy="12" r="1.500" />
                        </svg>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ff5b3a", fontSize: "14px" }}>
                            P
                          </span>
                          <span className="col">
                            <span className="b">
                              Paul Enache
                            </span>
                            <span className="mut f12">
                              paul@northlight.example
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          Crew lead
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">
                        Brisa stand
                      </td>
                      <td className="">
                        Now
                      </td>
                      <td className="">
                        <span className="cp sm ok">
                          Active
                        </span>
                      </td>
                      <td className="">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="5" cy="12" r="1.500" />
                          <circle cx="12" cy="12" r="1.500" />
                          <circle cx="19" cy="12" r="1.500" />
                        </svg>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ffc83a", fontSize: "14px" }}>
                            D
                          </span>
                          <span className="col">
                            <span className="b">
                              Dana Marin
                            </span>
                            <span className="mut f12">
                              dana@brisa.example
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          Brand partner
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">
                        Brisa quests and report
                      </td>
                      <td className="">
                        20 min ago
                      </td>
                      <td className="">
                        <span className="cp sm ok">
                          Active
                        </span>
                      </td>
                      <td className="">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="5" cy="12" r="1.500" />
                          <circle cx="12" cy="12" r="1.500" />
                          <circle cx="19" cy="12" r="1.500" />
                        </svg>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#c9cbe0", fontSize: "14px" }}>
                            S
                          </span>
                          <span className="col">
                            <span className="b">
                              Sorin Vasile
                            </span>
                            <span className="mut f12">
                              sorin@northlight.example
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        <span className="cp sm sur">
                          Analyst
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </span>
                      </td>
                      <td className="">
                        Read only
                      </td>
                      <td className="">
                        Invited yesterday
                      </td>
                      <td className="">
                        <span className="cp sm sky">
                          Invited
                        </span>
                      </td>
                      <td className="">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="5" cy="12" r="1.500" />
                          <circle cx="12" cy="12" r="1.500" />
                          <circle cx="19" cy="12" r="1.500" />
                        </svg>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="card col g12" style={{ padding: "18px" }}>
                <span className="b f16">
                  Invite someone
                </span>
                <div className="fld">
                  <div className="inp md">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
                    </svg>
                    <span className="f1 dim">
                      name@company.example
                    </span>
                  </div>
                </div>
                <div className="rw g10">
                  <span className="cp lg sur f1" style={{ justifyContent: "space-between" }}>
                    Quest editor
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 9l7 7 7-7" />
                    </svg>
                  </span>
                  <button type="button" className="bt sm">
                    Send invite
                  </button>
                </div>
                <span className="mut f12">
                  They get a link that works for 7 days. Everyone signs in with two steps.
                </span>
              </div>
            </div>
            <section className="card" style={{ padding: "18px" }}>
              <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                <div className="col g2">
                  <h2 className="b f16">
                    What each role can do
                  </h2>
                  <span className="mut f13">
                    {"\"own\" means only their own quests, sent for approval"}
                  </span>
                </div>
              </div>
              <div className="rw g4 f12 mut sb" style={{ paddingBottom: "8px" }}>
                <span className="f1" />
                <span className="tc" style={{ width: "76px" }}>
                  Owner
                </span>
                <span className="tc" style={{ width: "76px" }}>
                  Admin
                </span>
                <span className="tc" style={{ width: "76px" }}>
                  Editor
                </span>
                <span className="tc" style={{ width: "76px" }}>
                  Moderator
                </span>
                <span className="tc" style={{ width: "76px" }}>
                  Crew lead
                </span>
                <span className="tc" style={{ width: "76px" }}>
                  Brand
                </span>
                <span className="tc" style={{ width: "76px" }}>
                  Artist
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">
                  Build and edit quests
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="f11 sb sun">
                    own
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">
                  Publish to fans
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">
                  Approve partner quests
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">
                  Review proofs
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">
                  Hold an account
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">
                  Scan and hand out prizes
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">
                  Start a live moment
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">
                  See fans by name
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
              <div className="rw g4 f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                <span className="f1 sb">
                  Billing
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span className="it" style={{ width: "20px", height: "20px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
                <span className="rw jc" style={{ width: "76px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                </span>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
