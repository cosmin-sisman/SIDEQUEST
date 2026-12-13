import Link from "next/link";
import { media } from "@/lib/media";
import { ConsoleSidebar } from "@/components/shell/ConsoleSidebar";

// Design: design-ref/SqCQuestsD.dc.html (desktop, 1440)
export default function SqCQuestsD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1006px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "900px" }}>
        <ConsoleSidebar active="Quests" />
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">
                Quests
              </h1>
              <span className="mut f13">
                24 quests, 12 live
              </span>
            </div>
            <Link className="bt md sec" href="/console/quests/new/proofs">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5" />
              </svg>
              Proof library
            </Link>
            <Link className="bt md" href="/console/quests/new">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              New quest
            </Link>
          </header>
          <div className="ctabs">
            <span className="ctab on">
              All 24
            </span>
            <span className="ctab">
              Live 12
            </span>
            <span className="ctab">
              Scheduled 4
            </span>
            <span className="ctab">
              In review 2
            </span>
            <span className="ctab">
              Drafts 3
            </span>
            <span className="ctab">
              Ended 3
            </span>
          </div>
          <div className="ccont col g20">
            <div className="rw g10 wr">
              <div className="fld">
                <div className="inp md pill">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="6.5" />
                    <path d="M16 16l4.5 4.5" />
                  </svg>
                  <span className="f1 dim">
                    Search quests
                  </span>
                </div>
              </div>
              <span className="cp lg sur">
                Form: all
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 9l7 7 7-7" />
                </svg>
              </span>
              <span className="cp lg sur">
                Built by: anyone
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 9l7 7 7-7" />
                </svg>
              </span>
              <span className="cp lg sur">
                Proof: any
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 9l7 7 7-7" />
                </svg>
              </span>
            </div>
            <div className="card" style={{ padding: "6px 8px" }}>
              <table className="tbl">
                <thead>
                  <tr>
                    <th className="">
                      Quest
                    </th>
                    <th className="">
                      Form
                    </th>
                    <th className="">
                      Built by
                    </th>
                    <th className="">
                      Status
                    </th>
                    <th className="num">
                      Started
                    </th>
                    <th className="num">
                      Finish rate
                    </th>
                    <th className="" />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="">
                      <span className="rw g10">
                        <img className="th" src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">
                            The light behind the stage
                          </span>
                          <span className="mut f12">
                            Photo clue, tap, live moment, video, post
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                        Chain
                      </span>
                    </td>
                    <td className="">
                      Lumen
                    </td>
                    <td className="">
                      <span className="cp sm ok">
                        Live
                      </span>
                    </td>
                    <td className="num">
                      3,120
                    </td>
                    <td className="num">
                      <span className="mono lime">
                        39%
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
                        <img className="th" src={media("956a62b6bd3f14b4d1e88fe73083564d.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">
                            {"Brisa's secret recipe"}
                          </span>
                          <span className="mut f12">
                            Scan, codes, quiz, drop
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                        Chain
                      </span>
                    </td>
                    <td className="">
                      Brisa
                    </td>
                    <td className="">
                      <span className="cp sm ok">
                        Live
                      </span>
                    </td>
                    <td className="num">
                      412
                    </td>
                    <td className="num">
                      <span className="mono lime">
                        23%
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
                        <img className="th" src={media("6bb9691d570bf979febfff993d731286.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">
                            Aurora stages
                          </span>
                          <span className="mut f12">
                            Tap in, 10 minutes
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#ffc83a", display: "block" }} />
                        Collection
                      </span>
                    </td>
                    <td className="">
                      Organizer
                    </td>
                    <td className="">
                      <span className="cp sm ok">
                        Live
                      </span>
                    </td>
                    <td className="num">
                      4,410
                    </td>
                    <td className="num">
                      <span className="mono lime">
                        44%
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
                        <img className="th" src={media("12661d3ba2c5607d8aea93b57a2a384c.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">
                            Road to Aurora
                          </span>
                          <span className="mut f12">
                            Ticket, zone, friend, tap
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                        Chain
                      </span>
                    </td>
                    <td className="">
                      Organizer
                    </td>
                    <td className="">
                      <span className="cp sm ok">
                        Live
                      </span>
                    </td>
                    <td className="num">
                      5,020
                    </td>
                    <td className="num">
                      <span className="mono lime">
                        66%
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
                        <img className="th" src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">
                            Something new on your way
                          </span>
                          <span className="mut f12">
                            Picked for the fan, zone, photo
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                        Daily
                      </span>
                    </td>
                    <td className="">
                      Organizer
                    </td>
                    <td className="">
                      <span className="cp sm ok">
                        Live
                      </span>
                    </td>
                    <td className="num">
                      1,880
                    </td>
                    <td className="num">
                      <span className="mono lime">
                        71%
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
                        <img className="th" src={media("9366d4934098a04cfc546417eabe9dd5.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">
                            Three questions on the tram
                          </span>
                          <span className="mut f12">
                            Timed quiz
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                        Daily
                      </span>
                    </td>
                    <td className="">
                      Organizer
                    </td>
                    <td className="">
                      <span className="cp sm ok">
                        Live
                      </span>
                    </td>
                    <td className="num">
                      2,410
                    </td>
                    <td className="num">
                      <span className="mono lime">
                        88%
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
                        <img className="th" src={media("0a249733c62124dc2cb38eea6ecbf6ef.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">
                            10 km with Nord
                          </span>
                          <span className="mut f12">
                            Movement
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#4cd3ff", display: "block" }} />
                        Weekly
                      </span>
                    </td>
                    <td className="">
                      Nord
                    </td>
                    <td className="">
                      <span className="cp sm ok">
                        Live
                      </span>
                    </td>
                    <td className="num">
                      1,120
                    </td>
                    <td className="num">
                      <span className="mono lime">
                        52%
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
                        <img className="th" src={media("3f207a4573c13206b694f21cd8385e95.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">
                            Aurora playlist of the week
                          </span>
                          <span className="mut f12">
                            Listening, or audio match
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#4cd3ff", display: "block" }} />
                        Weekly
                      </span>
                    </td>
                    <td className="">
                      Organizer
                    </td>
                    <td className="">
                      <span className="cp sm ok">
                        Live
                      </span>
                    </td>
                    <td className="num">
                      1,740
                    </td>
                    <td className="num">
                      <span className="mono lime">
                        63%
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
                        <img className="th" src={media("b64e5fd53015bf683f4a55f0914b254b.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">
                            Bring a friend for coffee
                          </span>
                          <span className="mut f12">
                            Friend challenge, meet
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#4cd3ff", display: "block" }} />
                        Weekly
                      </span>
                    </td>
                    <td className="">
                      Măr Café
                    </td>
                    <td className="">
                      <span className="cp sm sky">
                        Scheduled
                      </span>
                    </td>
                    <td className="num">
                      0
                    </td>
                    <td className="num">
                      <span className="mono mut">
                        n/a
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
                            Late show at the Lake Stage
                          </span>
                          <span className="mut f12">
                            Live moment
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                        Daily
                      </span>
                    </td>
                    <td className="">
                      Brisa
                    </td>
                    <td className="">
                      <span className="cp sm busy">
                        In review
                      </span>
                    </td>
                    <td className="num">
                      0
                    </td>
                    <td className="num">
                      <span className="mono mut">
                        n/a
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
                        <img className="th" src={media("3b1a27174a2569dfe126f11d11e296b3.jpg")} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px", objectPosition: "center" }} />
                        <span className="col">
                          <span className="b">
                            Polar Market passport
                          </span>
                          <span className="mut f12">
                            Crew scan
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      <span className="cp sm sur">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#ffc83a", display: "block" }} />
                        Collection
                      </span>
                    </td>
                    <td className="">
                      Polar Market
                    </td>
                    <td className="">
                      <span className="cp sm ">
                        Draft
                      </span>
                    </td>
                    <td className="num">
                      0
                    </td>
                    <td className="num">
                      <span className="mono mut">
                        n/a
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
          </div>
        </div>
      </div>
    </div>
  );
}
