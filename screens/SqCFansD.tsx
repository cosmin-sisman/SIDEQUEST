import { ConsoleSidebar } from "@/components/shell/ConsoleSidebar";

// Design: design-ref/SqCFansD.dc.html (desktop, 1440)
export default function SqCFansD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "949px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "900px" }}>
        <ConsoleSidebar active="Fans" />
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">
                Fans
              </h1>
              <span className="mut f13">
                16,480 fans this season, 4,812 here now
              </span>
            </div>
            <div className="fld">
              <div className="inp md pill">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="M16 16l4.5 4.5" />
                </svg>
                <span className="f1 dim">
                  Search by first name
                </span>
              </div>
            </div>
            <button type="button" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Save as a segment
            </button>
          </header>
          <div className="ccont col g20">
            <div className="rw g8 wr">
              <span className="cp lg sur">
                Everyone
                <span className="mono f12" style={{ opacity: ".6" }}>
                  16,480
                </span>
              </span>
              <span className="cp lg on">
                At Aurora now
                <span className="mono f12" style={{ opacity: ".6" }}>
                  4,812
                </span>
              </span>
              <span className="cp lg sur">
                Came with friends
                <span className="mono f12" style={{ opacity: ".6" }}>
                  61%
                </span>
              </span>
              <span className="cp lg sur">
                New this season
                <span className="mono f12" style={{ opacity: ".6" }}>
                  5,930
                </span>
              </span>
              <span className="cp lg sur">
                Gold and up
                <span className="mono f12" style={{ opacity: ".6" }}>
                  1,417
                </span>
              </span>
              <span className="cp lg sur">
                Quiet for 14 days
                <span className="mono f12" style={{ opacity: ".6" }}>
                  2,210
                </span>
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 360px", gap: "20px", alignItems: "start" }}>
              <div className="card" style={{ padding: "6px 8px" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th className="">
                        Fan
                      </th>
                      <th className="">
                        Level
                      </th>
                      <th className="">
                        Season
                      </th>
                      <th className="num">
                        Quests
                      </th>
                      <th className="">
                        Last seen
                      </th>
                      <th className="">
                        Came with
                      </th>
                      <th className="">
                        Flags
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#4cd3ff", fontSize: "13px" }}>
                            I
                          </span>
                          <span className="col">
                            <span className="b">
                              Ioana P.
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Gold
                      </td>
                      <td className="">
                        Tier 3
                      </td>
                      <td className="num">
                        48
                      </td>
                      <td className="">
                        Now, Small Stage
                      </td>
                      <td className="">
                        3 friends
                      </td>
                      <td className="">
                        <span className="mut">
                          none
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#d4ff3a", fontSize: "13px" }}>
                            A
                          </span>
                          <span className="col">
                            <span className="b">
                              Ana I.
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Silver
                      </td>
                      <td className="">
                        Tier 2
                      </td>
                      <td className="num">
                        63
                      </td>
                      <td className="">
                        Now, Food court
                      </td>
                      <td className="">
                        3 friends
                      </td>
                      <td className="">
                        <span className="mut">
                          none
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#ffc83a", fontSize: "13px" }}>
                            V
                          </span>
                          <span className="col">
                            <span className="b">
                              Vlad M.
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Silver
                      </td>
                      <td className="">
                        Tier 2
                      </td>
                      <td className="num">
                        41
                      </td>
                      <td className="">
                        5 min ago
                      </td>
                      <td className="">
                        3 friends
                      </td>
                      <td className="">
                        <span className="mut">
                          none
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#ff5b3a", fontSize: "13px" }}>
                            M
                          </span>
                          <span className="col">
                            <span className="b">
                              Matei D.
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Gold
                      </td>
                      <td className="">
                        Tier 3
                      </td>
                      <td className="num">
                        57
                      </td>
                      <td className="">
                        On the way
                      </td>
                      <td className="">
                        3 friends
                      </td>
                      <td className="">
                        <span className="mut">
                          none
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#d4ff3a", fontSize: "13px" }}>
                            R
                          </span>
                          <span className="col">
                            <span className="b">
                              Ruxi T.
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Silver
                      </td>
                      <td className="">
                        Tier 2
                      </td>
                      <td className="num">
                        30
                      </td>
                      <td className="">
                        Now, Lumen
                      </td>
                      <td className="">
                        Alone
                      </td>
                      <td className="">
                        <span className="mut">
                          none
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#8c6bff", fontSize: "13px" }}>
                            D
                          </span>
                          <span className="col">
                            <span className="b">
                              Dan S.
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Bronze
                      </td>
                      <td className="">
                        Tier 1
                      </td>
                      <td className="num">
                        9
                      </td>
                      <td className="">
                        Yesterday
                      </td>
                      <td className="">
                        1 friend
                      </td>
                      <td className="">
                        <span className="mut">
                          none
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="">
                        <span className="rw g10">
                          <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#ff5b3a", fontSize: "13px" }}>
                            A
                          </span>
                          <span className="col">
                            <span className="b">
                              Andrei C.
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Bronze
                      </td>
                      <td className="">
                        Tier 1
                      </td>
                      <td className="num">
                        12
                      </td>
                      <td className="">
                        21:14
                      </td>
                      <td className="">
                        Alone
                      </td>
                      <td className="">
                        <span className="cp sm ">
                          On hold
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="card col g14" style={{ padding: "18px" }}>
                <div className="rw g12">
                  <span className="av" aria-hidden="true" style={{ width: "48px", height: "48px", background: "#d4ff3a", fontSize: "20px" }}>
                    A
                  </span>
                  <span className="col f1">
                    <span className="dsp f22">
                      Ana I.
                    </span>
                    <span className="mut f13">
                      Playing since March, Bucharest
                    </span>
                  </span>
                  <span className="cp sm">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="15" r="5" />
                      <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                    </svg>
                    Silver
                  </span>
                </div>
                <div className="gr c3" style={{ gap: "8px" }}>
                  <div className="card rai col ac" style={{ padding: "10px 4px", borderRadius: "14px" }}>
                    <span className="mono f17">
                      63
                    </span>
                    <span className="mut f11">
                      quests
                    </span>
                  </div>
                  <div className="card rai col ac" style={{ padding: "10px 4px", borderRadius: "14px" }}>
                    <span className="mono f17">
                      2,180
                    </span>
                    <span className="mut f11">
                      XP
                    </span>
                  </div>
                  <div className="card rai col ac" style={{ padding: "10px 4px", borderRadius: "14px" }}>
                    <span className="mono f17">
                      3
                    </span>
                    <span className="mut f11">
                      prizes held
                    </span>
                  </div>
                </div>
                <div className="col">
                  <span className="lab" style={{ marginBottom: "6px" }}>
                    Tonight
                  </span>
                  <div className="rw g10 as" style={{ padding: "9px 0" }}>
                    <span className="it" style={{ width: "28px", height: "28px", borderRadius: "9px", background: "#262050", color: "#d4ff3a" }}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                        <circle cx="12" cy="13" r="3.5" />
                      </svg>
                    </span>
                    <span className="f1 f13">
                      Photo approved, City murals
                    </span>
                    <span className="mono f12 mut nw">
                      21:40
                    </span>
                  </div>
                  <div className="rw g10 as" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it" style={{ width: "28px", height: "28px", borderRadius: "9px", background: "#262050", color: "#ffc83a" }}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                      </svg>
                    </span>
                    <span className="f1 f13">
                      Claimed a Brisa can
                    </span>
                    <span className="mono f12 mut nw">
                      21:12
                    </span>
                  </div>
                  <div className="rw g10 as" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it" style={{ width: "28px", height: "28px", borderRadius: "9px", background: "#262050", color: "#4cd3ff" }}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 8.500a6 6 0 0 1 0 7M10 6a10 10 0 0 1 0 12M14 4a14 14 0 0 1 0 16" />
                      </svg>
                    </span>
                    <span className="f1 f13">
                      Tapped in at the Small Stage
                    </span>
                    <span className="mono f12 mut nw">
                      20:58
                    </span>
                  </div>
                </div>
                <div className="col g6">
                  <span className="lab">
                    What she agreed to
                  </span>
                  <div className="rw jb f13">
                    <span>
                      Location while a quest is open
                    </span>
                    <span className="sb ok">
                      Yes
                    </span>
                  </div>
                  <div className="rw jb f13">
                    <span>
                      Quests picked for her
                    </span>
                    <span className="sb ok">
                      Yes
                    </span>
                  </div>
                  <div className="rw jb f13">
                    <span>
                      Partners seeing her activity
                    </span>
                    <span className="sb mut">
                      No
                    </span>
                  </div>
                </div>
                <div className="rw g8 wr">
                  <button type="button" className="bt sm sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 5h16v11H9l-5 4z" />
                    </svg>
                    Send a message
                  </button>
                  <button type="button" className="bt sm sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    Add points
                  </button>
                  <button type="button" className="bt sm dline">
                    Put on hold
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
