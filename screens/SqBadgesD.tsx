import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqBadgesD.dc.html (desktop, 1440)
export default function SqBadgesD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Rewards" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href="/rewards" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">
                Badges
              </h1>
              <span className="mut f14">
                4 of 9 earned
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
                <div className="gr c5" style={{ gap: "10px" }}>
                  <div className="card col ac g8 tc" style={{ padding: "20px 8px", borderRadius: "20px" }}>
                    <span className="it" style={{ width: "72px", height: "72px", borderRadius: "99px", background: "#d99a6c", color: "#100c24" }}>
                      <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="15" r="5" />
                        <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                      </svg>
                    </span>
                    <span className="b f14">
                      City murals
                    </span>
                    <span className="mut f12">
                      Bronze, 4 walls
                    </span>
                  </div>
                  <div className="card col ac g8 tc" style={{ padding: "20px 8px", borderRadius: "20px" }}>
                    <span className="it" style={{ width: "72px", height: "72px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                      </svg>
                    </span>
                    <span className="b f14">
                      One full week
                    </span>
                    <span className="mut f12">
                      7 days in a row
                    </span>
                  </div>
                  <div className="card col ac g8 tc" style={{ padding: "20px 8px", borderRadius: "20px", opacity: ".5" }}>
                    <span className="it" style={{ width: "72px", height: "72px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
                      <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="6" cy="18" r="2.500" />
                        <circle cx="18" cy="6" r="2.500" />
                        <path d="M8.500 18H14a3.500 3.500 0 0 0 0-7h-4a3.500 3.500 0 0 1 0-7h5.500" />
                      </svg>
                    </span>
                    <span className="b f14">
                      First chain
                    </span>
                    <span className="mut f12">
                      Road to Aurora
                    </span>
                  </div>
                  <div className="card col ac g8 tc" style={{ padding: "20px 8px", borderRadius: "20px" }}>
                    <span className="it" style={{ width: "72px", height: "72px", borderRadius: "99px", background: "#4cd3ff", color: "#100c24" }}>
                      <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18V5l11-2v13" />
                        <circle cx="6" cy="18" r="3" />
                        <circle cx="17" cy="16" r="3" />
                      </svg>
                    </span>
                    <span className="b f14">
                      Front row ears
                    </span>
                    <span className="mut f12">
                      5 audio matches
                    </span>
                  </div>
                  <div className="card col ac g8 tc" style={{ padding: "20px 8px", borderRadius: "20px" }}>
                    <span className="it" style={{ width: "72px", height: "72px", borderRadius: "99px", background: "#ff5b3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="8" r="3.5" />
                        <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
                      </svg>
                    </span>
                    <span className="b f14">
                      Good company
                    </span>
                    <span className="mut f12">
                      Brought 3 friends
                    </span>
                  </div>
                  <div className="card col ac g8 tc" style={{ padding: "20px 8px", borderRadius: "20px", opacity: ".5" }}>
                    <span className="it" style={{ width: "72px", height: "72px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
                      <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2v20M4 7l16 10M20 7L4 17M9 4l3 2 3-2M9 20l3-2 3 2" />
                      </svg>
                    </span>
                    <span className="b f14">
                      Polar Winter
                    </span>
                    <span className="mut f12">
                      24 doors
                    </span>
                  </div>
                  <div className="card col ac g8 tc" style={{ padding: "20px 8px", borderRadius: "20px", opacity: ".5" }}>
                    <span className="it" style={{ width: "72px", height: "72px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
                      <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c2-5 5-8 9-10" />
                      </svg>
                    </span>
                    <span className="b f14">
                      Herbarium
                    </span>
                    <span className="mut f12">
                      Floralia, 12 species
                    </span>
                  </div>
                  <div className="card col ac g8 tc" style={{ padding: "20px 8px", borderRadius: "20px", opacity: ".5" }}>
                    <span className="it" style={{ width: "72px", height: "72px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
                      <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 18h16l1-10-5 4-4-7-4 7-5-4z" />
                      </svg>
                    </span>
                    <span className="b f14">
                      Top 100
                    </span>
                    <span className="mut f12">
                      Season leaderboard
                    </span>
                  </div>
                  <div className="card col ac g8 tc" style={{ padding: "20px 8px", borderRadius: "20px", opacity: ".5" }}>
                    <span className="it" style={{ width: "72px", height: "72px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
                      <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 18h18M5 18V9l7-4 7 4v9M9 18v-5h6v5" />
                      </svg>
                    </span>
                    <span className="b f14">
                      All six stages
                    </span>
                    <span className="mut f12">
                      Aurora stages
                    </span>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card lime rw g14" style={{ padding: "16px" }}>
                  <span className="it" style={{ width: "56px", height: "56px", borderRadius: "99px", background: "#100c24", color: "#d99a6c" }}>
                    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="15" r="5" />
                      <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                    </svg>
                  </span>
                  <span className="col f1">
                    <span className="f13 sb">
                      New today
                    </span>
                    <span className="dsp f22">
                      City murals, Bronze
                    </span>
                    <span className="f13 sb">
                      4 of 8 walls. Silver at 6.
                    </span>
                  </span>
                </div>
                <div className="card" style={{ padding: "16px" }}>
                  <span className="b f16">
                    Next badge
                  </span>
                  <div className="col g10" style={{ marginTop: "12px" }}>
                    <Link className="card rw g12" href="/quests/chain" style={{ padding: "10px", borderRadius: "20px" }}>
                      <img className="th" src={media("12661d3ba2c5607d8aea93b57a2a384c.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                      <span className="col f1 g6">
                        <span className="rw jb g8">
                          <span className="b el">
                            Road to Aurora
                          </span>
                          <span className="mono lime f14">
                            2/4
                          </span>
                        </span>
                        <div className="rw" style={{ gap: "5px" }}>
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                        </div>
                        <span className="mut f13 el">
                          2 steps to First chain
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
    </div>
  );
}
