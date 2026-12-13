import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqSearchD.dc.html (desktop, 1440)
export default function SqSearchD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Quests" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href="/quests" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">
                Search
              </h1>
              <span className="mut f14">
                5 results for mural
              </span>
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
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
                <div style={{ maxWidth: "560px" }}>
                  <div className="inp pill on rw">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="6.5" />
                      <path d="M16 16l4.5 4.5" />
                    </svg>
                    <span className="f1">
                      mural
                    </span>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </div>
                </div>
                <div className="col g10">
                  <span className="lab">
                    Quests
                  </span>
                  <div className="card">
                    <div className="lr">
                      <img className="th" src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectPosition: "center" }} />
                      <span className="col f1">
                        <span className="b">
                          City murals
                        </span>
                        <span className="mut f13">
                          Collection, 3 of 8
                        </span>
                      </span>
                      <span className="mono lime f13">
                        +320 XP
                      </span>
                    </div>
                    <div className="lr">
                      <img className="th" src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectPosition: "left" }} />
                      <span className="col f1">
                        <span className="b">
                          Something new on your way
                        </span>
                        <span className="mut f13">
                          Daily, ends tonight
                        </span>
                      </span>
                      <span className="mono lime f13">
                        +50 XP
                      </span>
                    </div>
                  </div>
                </div>
                <div className="gr c2" style={{ gap: "24px" }}>
                  <div className="col g10">
                    <span className="lab">
                      Places
                    </span>
                    <div className="card">
                      <div className="lr">
                        <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                        </span>
                        <span className="col f1">
                          <span className="b">
                            The Blue Heron mural
                          </span>
                          <span className="mut f13">
                            Strada Lirei, 8 min walk
                          </span>
                        </span>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                      <div className="lr">
                        <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                        </span>
                        <span className="col f1">
                          <span className="b">
                            Paper Boats mural
                          </span>
                          <span className="mut f13">
                            Cotroceni, 21 min walk
                          </span>
                        </span>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="col g10">
                    <span className="lab">
                      People
                    </span>
                    <div className="card">
                      <div className="lr">
                        <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#ff5b3a", fontSize: "16px" }}>
                          M
                        </span>
                        <span className="col f1">
                          <span className="b">
                            Matei
                          </span>
                          <span className="mut f13">
                            Gold. Finished City murals
                          </span>
                        </span>
                        <button type="button" className="bt xs sec">
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card" style={{ padding: "18px" }}>
                  <span className="b f16">
                    Filters
                  </span>
                  <div className="col g16" style={{ marginTop: "14px" }}>
                    <div className="col g8">
                      <span className="lab">
                        Form
                      </span>
                      <div className="rw g6 wr">
                        <span className="cp on">
                          Daily
                        </span>
                        <span className="cp sur">
                          Weekly
                        </span>
                        <span className="cp sur">
                          Chain
                        </span>
                        <span className="cp on">
                          Collection
                        </span>
                        <span className="cp sur">
                          Season
                        </span>
                      </div>
                    </div>
                    <div className="col g8">
                      <span className="lab">
                        Proof
                      </span>
                      <div className="rw g6 wr">
                        <span className="cp on">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                            <circle cx="12" cy="13" r="3.5" />
                          </svg>
                          Photo
                        </span>
                        <span className="cp sur">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                          Place
                        </span>
                        <span className="cp sur">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
                          </svg>
                          Scan
                        </span>
                        <span className="cp sur">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z" />
                          </svg>
                          Listening
                        </span>
                        <span className="cp sur">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 5h16v11H9l-5 4z" />
                            <path d="M10 9a2 2 0 1 1 2.800 1.800c-.500.300-.800.700-.800 1.200M12 14v.3" />
                          </svg>
                          Quiz
                        </span>
                      </div>
                    </div>
                    <div className="col g8">
                      <span className="lab">
                        Distance
                      </span>
                      <div className="pb" style={{ height: "8px", background: "#262050" }}>
                        <i style={{ width: "40%", background: "#d4ff3a" }} />
                      </div>
                      <div className="rw jb f12 mut">
                        <span>
                          Here
                        </span>
                        <span className="txt sb">
                          Up to 2 km
                        </span>
                        <span>
                          Anywhere
                        </span>
                      </div>
                    </div>
                    <div className="rw jb">
                      <span className="f14">
                        Only quests with a prize
                      </span>
                      <span className="tg" role="switch" aria-checked="false">
                        <i />
                      </span>
                    </div>
                  </div>
                </div>
                <div className="card" style={{ padding: "18px" }}>
                  <span className="lab">
                    Recent
                  </span>
                  <div style={{ marginTop: "10px" }}>
                    <div className="rw g8 wr">
                      <span className="cp sur">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 12a8 8 0 1 0 2.500-5.800L4 8M4 4v4h4M12 8v4l3 2" />
                        </svg>
                        coffee
                      </span>
                      <span className="cp sur">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 12a8 8 0 1 0 2.500-5.800L4 8M4 4v4h4M12 8v4l3 2" />
                        </svg>
                        Small Stage
                      </span>
                      <span className="cp sur">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 12a8 8 0 1 0 2.500-5.800L4 8M4 4v4h4M12 8v4l3 2" />
                        </svg>
                        Nord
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
