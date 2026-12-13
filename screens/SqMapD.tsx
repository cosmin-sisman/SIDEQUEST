import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqMapD.dc.html (desktop, 1440)
export default function SqMapD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Map" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <div className="col f1">
              <h1 className="dsp f32">
                Map
              </h1>
              <span className="mut f14">
                Cotroceni, Bucharest
              </span>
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
                <div className="rel">
                  <div className="rel hid" style={{ height: "640px", borderRadius: "26px" }}>
                    <svg aria-hidden="true" viewBox="0 0 760 640" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
                      <rect width="760" height="640" fill="#151031" />
                      <path d="M471 0 C532 115 745 102 760 218 L760 0 Z" fill="#1a2552" />
                      <path d="M-10 192 C228 166 380 320 770 294" stroke="#221c47" strokeWidth="23" fill="none" />
                      <path d="M274 -10 C304 256 228 448 319 650" stroke="#221c47" strokeWidth="18" fill="none" />
                      <path d="M-10 499 C304 448 532 576 770 474" stroke="#1d1840" strokeWidth="12" fill="none" />
                      <path d="M562 192 C532 352 608 512 547 650" stroke="#1d1840" strokeWidth="11" fill="none" />
                      <ellipse cx="152.0" cy="140.8" rx="152.0" ry="57.599999999999994" fill="#ff5b3a" fillOpacity="0.16" stroke="#ff5b3a" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(-12 152.0 140.8)" />
                      <ellipse cx="471.2" cy="384.0" rx="129.20000000000002" ry="64.0" fill="#3ddc84" fillOpacity="0.16" stroke="#3ddc84" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(10 471.2 384.0)" />
                      <ellipse cx="152.0" cy="512.0" rx="129.20000000000002" ry="44.800000000000004" fill="#ffb020" fillOpacity="0.16" stroke="#ffb020" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(6 152.0 512.0)" />
                    </svg>
                    <span style={{ position: "absolute", left: "62%", top: "57%", width: "56px", height: "56px", margin: "-28px 0 0 -28px" }}>
                      <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="" style={{ width: "56px", height: "56px", borderRadius: "99px", objectFit: "cover", border: "3px solid #d4ff3a", boxSizing: "border-box" }} />
                      <span className="cp lime mono sm" style={{ position: "absolute", left: "50%", bottom: "-12px", transform: "translateX(-50%)" }}>
                        +50
                      </span>
                    </span>
                    <span style={{ position: "absolute", left: "24%", top: "77%", width: "46px", height: "46px", margin: "-23px 0 0 -23px" }}>
                      <img src={media("e9575a3c5d443b1db0065f1e03603cd6.jpg")} alt="" style={{ width: "46px", height: "46px", borderRadius: "99px", objectFit: "cover", border: "3px solid #ff5b3a", boxSizing: "border-box" }} />
                      <span className="cp lime mono sm" style={{ position: "absolute", left: "50%", bottom: "-12px", transform: "translateX(-50%)" }}>
                        +30
                      </span>
                    </span>
                    <span style={{ position: "absolute", left: "78%", top: "24%", width: "46px", height: "46px", margin: "-23px 0 0 -23px" }}>
                      <img src={media("3f207a4573c13206b694f21cd8385e95.jpg")} alt="" style={{ width: "46px", height: "46px", borderRadius: "99px", objectFit: "cover", border: "3px solid #8c6bff", boxSizing: "border-box" }} />
                      <span className="cp lime mono sm" style={{ position: "absolute", left: "50%", bottom: "-12px", transform: "translateX(-50%)" }}>
                        +100
                      </span>
                    </span>
                    <span style={{ position: "absolute", left: "18%", top: "30%", width: "46px", height: "46px", margin: "-23px 0 0 -23px" }}>
                      <img src={media("0a249733c62124dc2cb38eea6ecbf6ef.jpg")} alt="" style={{ width: "46px", height: "46px", borderRadius: "99px", objectFit: "cover", border: "3px solid #4cd3ff", boxSizing: "border-box" }} />
                      <span className="cp lime mono sm" style={{ position: "absolute", left: "50%", bottom: "-12px", transform: "translateX(-50%)" }}>
                        +120
                      </span>
                    </span>
                    <span aria-hidden="true" style={{ position: "absolute", left: "44%", top: "66%", width: "14px", height: "14px", margin: "-7px 0 0 -7px", borderRadius: "99px", background: "#4cd3ff", boxShadow: "0 0 0 5px rgba(76,211,255,.22), 0 0 0 3px #100c24" }} />
                    <span style={{ position: "absolute", left: "36%", top: "52%" }}>
                      <span className="rw">
                        <span style={{  }}>
                          <span className="av" aria-hidden="true" style={{ width: "26px", height: "26px", background: "#4cd3ff", fontSize: "10px", boxShadow: "0 0 0 3px #100c24" }}>
                            I
                          </span>
                        </span>
                        <span style={{ marginLeft: "-7px" }}>
                          <span className="av" aria-hidden="true" style={{ width: "26px", height: "26px", background: "#ffc83a", fontSize: "10px", boxShadow: "0 0 0 3px #100c24" }}>
                            V
                          </span>
                        </span>
                      </span>
                    </span>
                  </div>
                  <div className="rw g8" style={{ position: "absolute", left: "16px", top: "16px" }}>
                    <span className="cp lg lime">
                      Quests
                    </span>
                    <span className="cp lg glass">
                      Friends
                    </span>
                    <span className="cp lg glass">
                      Prizes
                    </span>
                  </div>
                  <div style={{ position: "absolute", right: "16px", top: "16px" }} className="col g8">
                    <button type="button" className="ib glass" aria-label="Zoom in">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                    <button type="button" className="ib glass" aria-label="Zoom out">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                      </svg>
                    </button>
                    <button type="button" className="ib glass" aria-label="Centre on me">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="8" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card" style={{ overflow: "hidden", borderRadius: "26px" }}>
                  <div className="ph" style={{ height: "120px", borderRadius: "0" }}>
                    <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
                    <div className="scr" />
                    <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                      </svg>
                      Picked for you
                    </span>
                    <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>
                      +50 XP
                    </span>
                  </div>
                  <div className="col g12" style={{ padding: "14px 16px 16px" }}>
                    <div className="rw jb">
                      <h2 className="dsp f24">
                        The Blue Heron mural
                      </h2>
                      <span className="mut f13 nw">
                        8 min walk
                      </span>
                    </div>
                    <Link className="bt full" href="/proof/gps">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="13" cy="4" r="2" />
                        <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                      </svg>
                      Take me there
                    </Link>
                  </div>
                </div>
                <div className="col g10">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">
                        Near you
                      </h2>
                    </div>
                  </div>
                  <Link className="card rw g12" href="/proof/adaptive" style={{ padding: "10px", borderRadius: "20px" }}>
                    <img className="th" src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                    <span className="col f1 g6">
                      <span className="rw jb g8">
                        <span className="b el">
                          Something new on your way
                        </span>
                        <span className="mono lime f14 nw">
                          +50 XP
                        </span>
                      </span>
                      <span className="mut f13 el">
                        8 min walk, photo check
                      </span>
                    </span>
                  </Link>
                  <Link className="card rw g12" href="/quests/daily" style={{ padding: "10px", borderRadius: "20px" }}>
                    <img className="th" src={media("e9575a3c5d443b1db0065f1e03603cd6.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                    <span className="col f1 g6">
                      <span className="rw jb g8">
                        <span className="b el">
                          The code on the receipt
                        </span>
                        <span className="mono lime f14 nw">
                          +30 XP
                        </span>
                      </span>
                      <span className="mut f13 el">
                        12 min walk, Măr Café
                      </span>
                    </span>
                  </Link>
                  <Link className="card rw g12" href="/quests/weekly" style={{ padding: "10px", borderRadius: "20px" }}>
                    <img className="th" src={media("0a249733c62124dc2cb38eea6ecbf6ef.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                    <span className="col f1 g6">
                      <span className="rw jb g8">
                        <span className="b el">
                          10 km with Nord
                        </span>
                        <span className="mono lime f14 nw">
                          +120 XP
                        </span>
                      </span>
                      <span className="mut f13 el">
                        Lakeside loop starts 600 m away
                      </span>
                    </span>
                  </Link>
                  <Link className="card rw g12" href="/proof/listen" style={{ padding: "10px", borderRadius: "20px" }}>
                    <img className="th" src={media("3f207a4573c13206b694f21cd8385e95.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                    <span className="col f1 g6">
                      <span className="rw jb g8">
                        <span className="b el">
                          Aurora playlist of the week
                        </span>
                        <span className="mono lime f14 nw">
                          +100 XP
                        </span>
                      </span>
                      <span className="mut f13 el">
                        Anywhere, with your music account
                      </span>
                    </span>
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
