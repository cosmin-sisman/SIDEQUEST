import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqQuestChainD.dc.html (desktop, 1440)
export default function SqQuestChainD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1035px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Aurora" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href="/event" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">
                Chain quest
              </h1>
            </div>
            <span className="dsearch">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4.5 4.5" />
              </svg>
              Search quests, places, friends
            </span>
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
                <div className="ph" style={{ height: "340px" }}>
                  <img src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="A tunnel of glowing light tubes at night" style={{ objectPosition: "center" }} />
                  <div className="scr full" />
                  <div className="abs" style={{ left: "28px", right: "28px", bottom: "24px" }}>
                    <div className="col g8">
                      <div className="rw g8">
                        <span className="cp ">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                          Chain
                        </span>
                        <span className="cp">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                          At Aurora
                        </span>
                        <span className="cp">
                          by Lumen
                        </span>
                      </div>
                      <h1 className="dsp f48">
                        The light behind the stage
                      </h1>
                      <p className="mut f16">
                        Five steps, in order. Finish before the festival closes.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">
                        Steps
                      </h2>
                    </div>
                    <span className="mono lime">
                      2/5
                    </span>
                  </div>
                  <div className="rw" style={{ gap: "5px" }}>
                    <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
                    <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
                    <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                    <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                    <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                  </div>
                  <div style={{ marginTop: "8px" }}>
                    <div>
                      <div className="stp done">
                        <span className="ln" />
                        <span className="stn done">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <Link className="card f1 rw g12" href="/proof/clue" style={{ padding: "12px 14px", borderRadius: "18px" }}>
                          <span className="col f1 g2">
                            <span className="b">
                              Find the place in the photo
                            </span>
                            <span className="mut f13 rw g6">
                              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6" />
                                <circle cx="8.500" cy="9.500" r="1.500" />
                              </svg>
                              Photo clue
                            </span>
                            <span className="f13 sb mut">
                              Found at 20:14
                            </span>
                          </span>
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                      <div className="stp done">
                        <span className="ln" />
                        <span className="stn done">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <Link className="card f1 rw g12" href="/proof/nfc" style={{ padding: "12px 14px", borderRadius: "18px" }}>
                          <span className="col f1 g2">
                            <span className="b">
                              Tap the post at Lumen
                            </span>
                            <span className="mut f13 rw g6">
                              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 8.500a6 6 0 0 1 0 7M10 6a10 10 0 0 1 0 12M14 4a14 14 0 0 1 0 16" />
                              </svg>
                              NFC tap
                            </span>
                            <span className="f13 sb mut">
                              Tapped at 20:31
                            </span>
                          </span>
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                      <div className="stp">
                        <span className="ln" />
                        <span className="stn now">
                          3
                        </span>
                        <Link className="card sel f1 rw g12" href="/proof/live" style={{ padding: "12px 14px", borderRadius: "18px" }}>
                          <span className="col f1 g2">
                            <span className="b">
                              Be there when Lumen goes dark
                            </span>
                            <span className="mut f13 rw g6">
                              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                              </svg>
                              Live moment, 23:00 sharp
                            </span>
                            <span className="f13 sb lime">
                              Starts in 01:16:22
                            </span>
                          </span>
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                      <div className="stp">
                        <span className="ln" />
                        <span className="stn">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                          </svg>
                        </span>
                        <Link className="card f1 rw g12" href="/proof/video" style={{ padding: "12px 14px", borderRadius: "18px", opacity: ".55" }}>
                          <span className="col f1 g2">
                            <span className="b">
                              Film ten seconds of the light
                            </span>
                            <span className="mut f13 rw g6">
                              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 6h13v12H3zM16 10l5-3v10l-5-3" />
                              </svg>
                              Video check by AI
                            </span>
                          </span>
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                      <div className="stp">
                        <span className="ln" />
                        <span className="stn">
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                          </svg>
                        </span>
                        <Link className="card f1 rw g12" href="/proof/post" style={{ padding: "12px 14px", borderRadius: "18px", opacity: ".55" }}>
                          <span className="col f1 g2">
                            <span className="b">
                              Post it with #LumenAurora
                            </span>
                            <span className="mut f13 rw g6">
                              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
                              </svg>
                              Public post
                            </span>
                          </span>
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <Link className="bt full" href="/proof/live">
                  Go to step 3
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
                <div className="card hid">
                  <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
                    <img src={media("8894da374aa0da72cec886a908c3efe9.jpg")} alt="Flight cases and a guitar in the wings of a stage" style={{ objectPosition: "center" }} />
                    <div className="scr" />
                    <span className="cp lime" style={{ position: "absolute", left: "12px", top: "12px" }}>
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                      </svg>
                      Final prize
                    </span>
                    <span className="cp glass mono" style={{ position: "absolute", right: "12px", top: "12px" }}>
                      14 of 20 left
                    </span>
                  </div>
                  <div className="col g10" style={{ padding: "14px 16px 16px" }}>
                    <div className="rw jb">
                      <span className="dsp f22">
                        A backstage tour
                      </span>
                      <span className="mono lime f14">
                        +300 XP
                      </span>
                    </div>
                    <span className="mut f13">
                      For the first 20 fans who finish. After that, 150 points instead.
                    </span>
                    <div className="pb" style={{ height: "6px", background: "#262050" }}>
                      <i style={{ width: "30%", background: "#ffc83a" }} />
                    </div>
                  </div>
                </div>
                <div className="card" style={{ padding: "16px" }}>
                  <span className="b f16">
                    If you miss a step
                  </span>
                  <div style={{ marginTop: "10px" }}>
                    <div className="col g8">
                      <div className="rw g10 f13 mut as">
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 11v6M12 7.500v.5" />
                        </svg>
                        <span className="f1">
                          The live moment happens once a night. Miss it and you can try again tomorrow at 23:00.
                        </span>
                      </div>
                      <div className="rw g10 f13 mut as">
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 11v6M12 7.500v.5" />
                        </svg>
                        <span className="f1">
                          Steps stay done when you leave the festival and come back.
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
    </div>
  );
}
