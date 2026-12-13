import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqAHomeD.dc.html (desktop, 1440)
export default function SqAHomeD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "900px" }}>
        <aside className="cside">
          <span style={{ padding: "6px 10px 16px", display: "block" }}>
            <span className="rw g10">
              <span className="it" style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#d4ff3a" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                </svg>
              </span>
              <span className="dsp" style={{ fontSize: "18px", color: "#f7f3ea" }}>
                sidequest
              </span>
            </span>
          </span>
          <span className="rw g10" style={{ padding: "8px 10px", borderRadius: "14px", background: "#1b1638", border: "1px solid #3a3368", marginBottom: "6px" }}>
            <img className="th" src={media("e01756abdc9db142b2eb2148fd27e6a7.jpg")} alt="" style={{ width: "34px", height: "34px", borderRadius: "10px", objectPosition: "center" }} />
            <span className="col f1">
              <span className="b f14">
                Luna Vale
              </span>
              <span className="mut f12">
                Small Stage, 21:30
              </span>
            </span>
          </span>
          <span className="cnavl">
            Luna Vale
          </span>
          <Link className="cnav on" href="/artist">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
            Tonight
            <span className="live" style={{ marginLeft: "auto" }} />
          </Link>
          <span className="f1" />
          <span className="rw g10" style={{ padding: "10px" }}>
            <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#ff5b3a", fontSize: "13px" }}>
              L
            </span>
            <span className="col f1">
              <span className="b f13">
                Luna Vale
              </span>
              <span className="mut f12">
                Artist
              </span>
            </span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10" />
            </svg>
          </span>
        </aside>
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">
                Tonight
              </h1>
              <span className="mut f13">
                Saturday at Aurora
              </span>
            </div>
          </header>
          <div className="ccont col g20">
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 400px", gap: "20px", alignItems: "start" }}>
              <div className="col g20">
                <div className="ph" style={{ height: "300px" }}>
                  <img src={media("e01756abdc9db142b2eb2148fd27e6a7.jpg")} alt="An artist with a guitar on a small stage" style={{ objectPosition: "center 30%" }} />
                  <div className="scr" />
                  <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
                    <span className="live red" />
                    On stage in 12 minutes
                  </span>
                  <div className="col g6" style={{ position: "absolute", left: "18px", right: "18px", bottom: "16px" }}>
                    <h1 className="dsp f64">
                      Luna Vale
                    </h1>
                    <span className="f15" style={{ color: "#d9d4ee" }}>
                      Small Stage, 21:30 to 22:15
                    </span>
                  </div>
                </div>
                <div className="gr c2" style={{ gap: "20px", alignItems: "start" }}>
                  <section className="card" style={{ padding: "18px" }}>
                    <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                      <div className="col g2">
                        <h2 className="b f16">
                          Last night
                        </h2>
                        <span className="mut f13">
                          Forest Stage, Friday
                        </span>
                      </div>
                    </div>
                    <div className="rw jb" style={{ padding: "10px 0" }}>
                      <span className="col">
                        <span className="b f14">
                          Caught the moment
                        </span>
                        <span className="mut f12">
                          Out of about 1,900 in the crowd
                        </span>
                      </span>
                      <span className="mono f22 lime">
                        1,204
                      </span>
                    </div>
                    <div className="rw jb" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                      <span className="col">
                        <span className="b f14">
                          Had not planned to see you
                        </span>
                        <span className="mut f12">
                          A quest sent them over
                        </span>
                      </span>
                      <span className="mono f22 lime">
                        57%
                      </span>
                    </div>
                    <div className="rw jb" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                      <span className="col">
                        <span className="b f14">
                          Saved you after the set
                        </span>
                        <span className="mut f12">
                          They get your next show first
                        </span>
                      </span>
                      <span className="mono f22 lime">
                        312
                      </span>
                    </div>
                  </section>
                  <section className="card" style={{ padding: "18px" }}>
                    <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                      <div className="col g2">
                        <h2 className="b f16">
                          Where your crowd came from
                        </h2>
                        <span className="mut f13">
                          The 30 minutes before your set
                        </span>
                      </div>
                    </div>
                    <div className="col g10">
                      <div className="rw g12 f13">
                        <span className="sb el" style={{ width: "96px", flexShrink: "0" }}>
                          Main Stage
                        </span>
                        <span className="f1">
                          <div className="pb" style={{ height: "10px", background: "#262050" }}>
                            <i style={{ width: "100.0%", background: "#ff5b3a" }} />
                          </div>
                        </span>
                        <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>
                          41%
                        </span>
                      </div>
                      <div className="rw g12 f13">
                        <span className="sb el" style={{ width: "96px", flexShrink: "0" }}>
                          Food court
                        </span>
                        <span className="f1">
                          <div className="pb" style={{ height: "10px", background: "#262050" }}>
                            <i style={{ width: "65.85365853658537%", background: "#ffc83a" }} />
                          </div>
                        </span>
                        <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>
                          27%
                        </span>
                      </div>
                      <div className="rw g12 f13">
                        <span className="sb el" style={{ width: "96px", flexShrink: "0" }}>
                          Lake Stage
                        </span>
                        <span className="f1">
                          <div className="pb" style={{ height: "10px", background: "#262050" }}>
                            <i style={{ width: "43.90243902439025%", background: "#4cd3ff" }} />
                          </div>
                        </span>
                        <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>
                          18%
                        </span>
                      </div>
                      <div className="rw g12 f13">
                        <span className="sb el" style={{ width: "96px", flexShrink: "0" }}>
                          Just arrived
                        </span>
                        <span className="f1">
                          <div className="pb" style={{ height: "10px", background: "#262050" }}>
                            <i style={{ width: "34.146341463414636%", background: "#d4ff3a" }} />
                          </div>
                        </span>
                        <span className="mono f12" style={{ width: "56px", textAlign: "right" }}>
                          14%
                        </span>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
              <div className="col g20">
                <div className="card lime col g12" style={{ padding: "22px" }}>
                  <span className="f13 sb rw g6">
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                    </svg>
                    Your live moment
                  </span>
                  <span className="dsp f32">
                    Catch the new song
                  </span>
                  <span className="f14 sb">
                    Press it when you start the song. Fans in the crowd have 90 seconds to catch it with their phone. It pays double XP.
                  </span>
                  <button type="button" className="bt dark full">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 4l13 8-13 8z" />
                    </svg>
                    Start the moment
                  </button>
                  <span className="f12 sb tc" style={{ opacity: ".7" }}>
                    Works once per set. The sound desk can press it too.
                  </span>
                </div>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">
                        After the set
                      </h2>
                    </div>
                  </div>
                  <div className="col g10">
                    <div className="rw g12">
                      <span className="it" style={{ width: "36px", height: "36px", borderRadius: "11px", background: "#4cd3ff", color: "#100c24" }}>
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 5h16v11H9l-5 4z" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b f14">
                          Say thanks to everyone who caught it
                        </span>
                        <span className="mut f12">
                          One message, sent by the organizer
                        </span>
                      </span>
                      <span className="tg on" role="switch" aria-checked="true">
                        <i />
                      </span>
                    </div>
                    <div className="rw g12">
                      <span className="it" style={{ width: "36px", height: "36px", borderRadius: "11px", background: "#ffc83a", color: "#100c24" }}>
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b f14">
                          Drop 10 signed setlists
                        </span>
                        <span className="mut f12">
                          First ten at the merch table
                        </span>
                      </span>
                      <span className="tg" role="switch" aria-checked="false">
                        <i />
                      </span>
                    </div>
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
