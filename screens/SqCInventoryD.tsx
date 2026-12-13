import Link from "next/link";
import { media } from "@/lib/media";
import { ConsoleSidebar } from "@/components/shell/ConsoleSidebar";

// Design: design-ref/SqCInventoryD.dc.html (desktop, 1440)
export default function SqCInventoryD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "949px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "900px" }}>
        <ConsoleSidebar active="Rewards" />
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">
                Rewards and stock
              </h1>
              <span className="mut f13">
                9 prizes in play, 1 running low
              </span>
            </div>
            <button type="button" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
              </svg>
              Shop items
            </button>
            <Link className="bt md" href="/console/quests/new/rewards">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add a prize
            </Link>
          </header>
          <div className="ccont col g20">
            <div className="gr c4">
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">
                    Prizes in play
                  </span>
                </span>
                <span className="dsp f30">
                  9
                </span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">
                    Handed out today
                  </span>
                  <span className="f12 sb ok rw g2">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                    22%
                  </span>
                </span>
                <span className="dsp f30">
                  1,284
                </span>
                <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
                  <path d="M0.0 26.0 L20.0 23.7 L40.0 20.7 L60.0 16.9 L80.0 12.3 L100.0 7.8 L120.0 4.0 L120 30 L0 30 Z" fill="#ffc83a" opacity="0.14" />
                  <path d="M0.0 26.0 L20.0 23.7 L40.0 20.7 L60.0 16.9 L80.0 12.3 L100.0 7.8 L120.0 4.0" fill="none" stroke="#ffc83a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">
                    Held for fans right now
                  </span>
                </span>
                <span className="dsp f30">
                  41
                </span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">
                    Points spent in the shop
                  </span>
                  <span className="f12 sb ok rw g2">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                    9%
                  </span>
                </span>
                <span className="dsp f30">
                  86,400
                </span>
                <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
                  <path d="M0.0 26.0 L20.0 21.9 L40.0 23.2 L60.0 17.8 L80.0 12.2 L100.0 8.1 L120.0 4.0 L120 30 L0 30 Z" fill="#8c6bff" opacity="0.14" />
                  <path d="M0.0 26.0 L20.0 21.9 L40.0 23.2 L60.0 17.8 L80.0 12.2 L100.0 8.1 L120.0 4.0" fill="none" stroke="#8c6bff" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 340px", gap: "20px", alignItems: "start" }}>
              <div className="card" style={{ padding: "6px 8px" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th className="">
                        Prize
                      </th>
                      <th className="">
                        From
                      </th>
                      <th className="">
                        Stock left
                      </th>
                      <th className="num">
                        Held
                      </th>
                      <th className="">
                        When it runs out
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
                          <img className="th" src={media("2fbc80903338b6710bf74943e92a5fc0.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                          <span className="col">
                            <span className="b">
                              Brisa collectible can
                            </span>
                            <span className="mut f12">
                              {"Brisa's secret recipe"}
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Brisa
                      </td>
                      <td className="">
                        <span className="col g4" style={{ width: "120px" }}>
                          <span className="mono f12">
                            <span className="txt">
                              212
                            </span>
                            {" "}
                            <span className="mut">
                              of 300
                            </span>
                          </span>
                          <div className="pb" style={{ height: "6px", background: "#262050" }}>
                            <i style={{ width: "70.66666666666667%", background: "#d4ff3a" }} />
                          </div>
                        </span>
                      </td>
                      <td className="num">
                        6
                      </td>
                      <td className="">
                        150 points
                      </td>
                      <td className="">
                        <span className="cp sm ok">
                          Open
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
                          <img className="th" src={media("8894da374aa0da72cec886a908c3efe9.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                          <span className="col">
                            <span className="b">
                              Backstage tour
                            </span>
                            <span className="mut f12">
                              The light behind the stage
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Lumen
                      </td>
                      <td className="">
                        <span className="col g4" style={{ width: "120px" }}>
                          <span className="mono f12">
                            <span className="txt">
                              14
                            </span>
                            {" "}
                            <span className="mut">
                              of 20
                            </span>
                          </span>
                          <div className="pb" style={{ height: "6px", background: "#262050" }}>
                            <i style={{ width: "70.0%", background: "#d4ff3a" }} />
                          </div>
                        </span>
                      </td>
                      <td className="num">
                        2
                      </td>
                      <td className="">
                        300 points and a poster
                      </td>
                      <td className="">
                        <span className="cp sm ok">
                          Open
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
                          <img className="th" src={media("e41a2f1003915d09d5e4fbff5794078d.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                          <span className="col">
                            <span className="b">
                              Front-of-stage access
                            </span>
                            <span className="mut f12">
                              Road to Aurora
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Organizer
                      </td>
                      <td className="">
                        <span className="col g4" style={{ width: "120px" }}>
                          <span className="mono f12">
                            <span className="txt">
                              188
                            </span>
                            {" "}
                            <span className="mut">
                              of 500
                            </span>
                          </span>
                          <div className="pb" style={{ height: "6px", background: "#262050" }}>
                            <i style={{ width: "37.6%", background: "#d4ff3a" }} />
                          </div>
                        </span>
                      </td>
                      <td className="num">
                        12
                      </td>
                      <td className="">
                        200 points
                      </td>
                      <td className="">
                        <span className="cp sm ok">
                          Open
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
                          <img className="th" src={media("5c18b59d7037565d226a890512a7f3ce.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                          <span className="col">
                            <span className="b">
                              Front-of-stage, one set
                            </span>
                            <span className="mut f12">
                              Shop, 1,500 points
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Organizer
                      </td>
                      <td className="">
                        <span className="col g4" style={{ width: "120px" }}>
                          <span className="mono f12">
                            <span className="bad">
                              3
                            </span>
                            {" "}
                            <span className="mut">
                              of 20
                            </span>
                          </span>
                          <div className="pb" style={{ height: "6px", background: "#262050" }}>
                            <i style={{ width: "15.0%", background: "#ff5a5a" }} />
                          </div>
                        </span>
                      </td>
                      <td className="num">
                        0
                      </td>
                      <td className="">
                        Back tomorrow at 18:00
                      </td>
                      <td className="">
                        <span className="cp sm bad">
                          Low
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
                          <img className="th" src={media("738bb30b300657fb58335e4b67117671.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                          <span className="col">
                            <span className="b">
                              15% off at Nord
                            </span>
                            <span className="mut f12">
                              10 km with Nord
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Nord
                      </td>
                      <td className="">
                        <span className="col g4" style={{ width: "120px" }}>
                          <span className="mono f12">
                            <span className="txt">
                              640
                            </span>
                            {" "}
                            <span className="mut">
                              of 1,000
                            </span>
                          </span>
                          <div className="pb" style={{ height: "6px", background: "#262050" }}>
                            <i style={{ width: "64.0%", background: "#d4ff3a" }} />
                          </div>
                        </span>
                      </td>
                      <td className="num">
                        0
                      </td>
                      <td className="">
                        80 points
                      </td>
                      <td className="">
                        <span className="cp sm ok">
                          Open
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
                          <img className="th" src={media("390a11df8269f13f352fd0c001be112d.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                          <span className="col">
                            <span className="b">
                              Nord tote bag
                            </span>
                            <span className="mut f12">
                              Shop, 400 points
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Nord
                      </td>
                      <td className="">
                        <span className="col g4" style={{ width: "120px" }}>
                          <span className="mono f12">
                            <span className="txt">
                              38
                            </span>
                            {" "}
                            <span className="mut">
                              of 120
                            </span>
                          </span>
                          <div className="pb" style={{ height: "6px", background: "#262050" }}>
                            <i style={{ width: "31.666666666666668%", background: "#d4ff3a" }} />
                          </div>
                        </span>
                      </td>
                      <td className="num">
                        1
                      </td>
                      <td className="">
                        Points go back to the fan
                      </td>
                      <td className="">
                        <span className="cp sm ok">
                          Open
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
                          <img className="th" src={media("e9575a3c5d443b1db0065f1e03603cd6.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                          <span className="col">
                            <span className="b">
                              A free espresso
                            </span>
                            <span className="mut f12">
                              Every 5th receipt code
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="">
                        Măr Café
                      </td>
                      <td className="">
                        <span className="col g4" style={{ width: "120px" }}>
                          <span className="mono f12">
                            <span className="txt">
                              412
                            </span>
                            {" "}
                            <span className="mut">
                              of 600
                            </span>
                          </span>
                          <div className="pb" style={{ height: "6px", background: "#262050" }}>
                            <i style={{ width: "68.66666666666667%", background: "#d4ff3a" }} />
                          </div>
                        </span>
                      </td>
                      <td className="num">
                        0
                      </td>
                      <td className="">
                        No fallback needed
                      </td>
                      <td className="">
                        <span className="cp sm ok">
                          Open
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
              <div className="col g20">
                <div className="card col g12" style={{ padding: "18px", borderColor: "rgba(255,90,90,.5)" }}>
                  <div className="rw g8 f13 sb bad">
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
                    </svg>
                    Running low
                  </div>
                  <span className="b f16">
                    Front-of-stage, one set
                  </span>
                  <span className="mut f13">
                    3 of 20 left for tonight. 9 fans have it in their basket.
                  </span>
                  <div className="rw g10">
                    <div className="fld">
                      <div className="inp md">
                        <span className="f1">
                          10
                        </span>
                      </div>
                    </div>
                    <button type="button" className="bt sm">
                      Add to stock
                    </button>
                  </div>
                </div>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">
                        How stock stays honest
                      </h2>
                    </div>
                  </div>
                  <div className="rw g12 as" style={{ padding: "9px 0" }}>
                    <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b f14">
                        Reserved in one step
                      </span>
                      <span className="mut f13">
                        Two fans can never win the last one.
                      </span>
                    </span>
                  </div>
                  <div className="rw g12 as" style={{ padding: "9px 0" }}>
                    <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#ffc83a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b f14">
                        Held, then returned
                      </span>
                      <span className="mut f13">
                        An unclaimed prize goes back to the pool after its hold time.
                      </span>
                    </span>
                  </div>
                  <div className="rw g12 as" style={{ padding: "9px 0" }}>
                    <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#4cd3ff", color: "#100c24" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b f14">
                        A fallback when it is gone
                      </span>
                      <span className="mut f13">
                        The fan still gets something, and is told before they start.
                      </span>
                    </span>
                  </div>
                  <div className="rw g12 as" style={{ padding: "9px 0" }}>
                    <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#8c6bff", color: "#100c24" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b f14">
                        Counted at the scan
                      </span>
                      <span className="mut f13">
                        Stock drops when crew scan the ticket, not before.
                      </span>
                    </span>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
