import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqQuestDailyD.dc.html (desktop, 1440)
export default function SqQuestDailyD() {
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
                Daily quest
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
                  <img src={media("e9575a3c5d443b1db0065f1e03603cd6.jpg")} alt="A flat white handed over the counter of a neighbourhood cafe" style={{ objectPosition: "center" }} />
                  <div className="scr full" />
                  <div className="abs" style={{ left: "28px", right: "28px", bottom: "24px" }}>
                    <div className="col g8">
                      <div className="rw g8">
                        <span className="cp ">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                          Daily
                        </span>
                        <span className="cp">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" />
                          </svg>
                          Ends at midnight
                        </span>
                      </div>
                      <h1 className="dsp f48">
                        The code on the receipt
                      </h1>
                      <p className="mut f16 rw g6">
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                        Măr Café, Cotroceni
                      </p>
                    </div>
                  </div>
                  <span className="cp lime mono" style={{ position: "absolute", right: "20px", top: "20px", fontSize: "16px", padding: "9px 14px" }}>
                    +30 XP
                  </span>
                </div>
                <div className="gr c2" style={{ gap: "24px" }}>
                  <div className="col g12">
                    <div className="rw jb" style={{ alignItems: "flex-end" }}>
                      <div className="col g2">
                        <h2 className="dsp f22">
                          How it works
                        </h2>
                      </div>
                    </div>
                    <div className="card">
                      <div className="lr">
                        <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 8h12v5a6 6 0 0 1-12 0zM17 9h2a2 2 0 0 1 0 4h-2M4 21h14" />
                          </svg>
                        </span>
                        <span className="col f1">
                          <span className="b">
                            Buy anything at Măr Café
                          </span>
                          <span className="mut f13">
                            Any drink or pastry counts
                          </span>
                        </span>
                      </div>
                      <div className="lr">
                        <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />
                          </svg>
                        </span>
                        <span className="col f1">
                          <span className="b">
                            Find the code on your receipt
                          </span>
                          <span className="mut f13">
                            Six characters, printed at the bottom
                          </span>
                        </span>
                      </div>
                      <div className="lr">
                        <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <span className="col f1">
                          <span className="b">
                            Type it in
                          </span>
                          <span className="mut f13">
                            We check it with the cafe in seconds
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col g12">
                    <div className="rw jb" style={{ alignItems: "flex-end" }}>
                      <div className="col g2">
                        <h2 className="dsp f22">
                          What you get
                        </h2>
                      </div>
                    </div>
                    <div className="card" style={{ padding: "12px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div className="rw g10">
                        <div className="f1 col g2" style={{ padding: "14px 16px", borderRadius: "16px", background: "#262050" }}>
                          <span className="mono lime f24">
                            +30
                          </span>
                          <span className="mut f12">
                            XP, for your level
                          </span>
                        </div>
                        <div className="f1 col g2" style={{ padding: "14px 16px", borderRadius: "16px", background: "#262050" }}>
                          <span className="mono sun f24">
                            +20
                          </span>
                          <span className="mut f12">
                            points, for the shop
                          </span>
                        </div>
                      </div>
                      <div className="col g8" style={{ padding: "4px 6px 6px" }}>
                        <div className="rw jb">
                          <span className="b rw g8">
                            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffc83a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                            </svg>
                            Every 5th receipt is a free espresso
                          </span>
                          <span className="mono lime f14">
                            3/5
                          </span>
                        </div>
                        <div className="rw" style={{ gap: "5px" }}>
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col g8">
                  <div className="rw g10 f13 mut as">
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 11v6M12 7.500v.5" />
                    </svg>
                    <span className="f1">
                      One receipt a day. Each code works once.
                    </span>
                  </div>
                  <div className="rw g10 f13 mut as">
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 11v6M12 7.500v.5" />
                    </svg>
                    <span className="f1">
                      Sponsored by Măr Café. Prizes while stock lasts.
                    </span>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="col g10">
                  <Link className="bt full" href="/proof/pay">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />
                    </svg>
                    Enter the code
                  </Link>
                  <button type="button" className="bt full sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                    Save for later
                  </button>
                </div>
                <div className="card hid">
                  <div className="rel" style={{ height: "140px" }}>
                    <svg aria-hidden="true" viewBox="0 0 372 140" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
                      <rect width="372" height="140" fill="#151031" />
                      <path d="M231 0 C260 25 365 22 372 48 L372 0 Z" fill="#1a2552" />
                      <path d="M-10 42 C112 36 186 70 382 64" stroke="#221c47" strokeWidth="11" fill="none" />
                      <path d="M134 -10 C149 56 112 98 156 150" stroke="#221c47" strokeWidth="9" fill="none" />
                      <path d="M-10 109 C149 98 260 126 382 104" stroke="#1d1840" strokeWidth="6" fill="none" />
                      <path d="M275 42 C260 77 298 112 268 150" stroke="#1d1840" strokeWidth="6" fill="none" />
                      <ellipse cx="120" cy="70" rx="70" ry="38" fill="#d4ff3a" fillOpacity="0.16" stroke="#d4ff3a" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(-8 120 70)" />
                    </svg>
                    <span style={{ position: "absolute", left: "32%", top: "50%", width: "46px", height: "46px", margin: "-23px 0 0 -23px" }}>
                      <img src={media("e9575a3c5d443b1db0065f1e03603cd6.jpg")} alt="" style={{ width: "46px", height: "46px", borderRadius: "99px", objectFit: "cover", border: "3px solid #d4ff3a", boxSizing: "border-box" }} />
                    </span>
                    <span aria-hidden="true" style={{ position: "absolute", left: "70%", top: "64%", width: "14px", height: "14px", margin: "-7px 0 0 -7px", borderRadius: "99px", background: "#4cd3ff", boxShadow: "0 0 0 5px rgba(76,211,255,.22), 0 0 0 3px #100c24" }} />
                  </div>
                  <div className="rw g12" style={{ padding: "14px 16px" }}>
                    <span className="col f1">
                      <span className="b">
                        Măr Café
                      </span>
                      <span className="mut f13">
                        Strada Lirei 14, Cotroceni
                      </span>
                    </span>
                    <span className="cp">
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="13" cy="4" r="2" />
                        <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                      </svg>
                      12 min
                    </span>
                  </div>
                </div>
                <div className="card" style={{ padding: "16px" }}>
                  <div className="rw g12">
                    <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#ffc83a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b">
                        Măr Café
                      </span>
                      <span className="mut f13">
                        Partner since March. 412 fans played this week.
                      </span>
                    </span>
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
