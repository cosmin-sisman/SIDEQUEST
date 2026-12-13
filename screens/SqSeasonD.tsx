import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqSeasonD.dc.html (desktop, 1440)
export default function SqSeasonD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Season" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <div className="col f1">
              <h1 className="dsp f32">
                Your season
              </h1>
              <span className="mut f14">
                Season XP resets every three months. Your level never does.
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
                <div className="gr c2" style={{ gap: "16px" }}>
                  <Link className="card vio col g12" href="/levels" style={{ padding: "18px", position: "relative", overflow: "hidden" }}>
                    <span className="f13 sb">
                      Aurora Summer, June to August
                    </span>
                    <div className="rw jb ae">
                      <span className="dsp f56">
                        Tier 2
                      </span>
                      <span className="mono f20">
                        1,340 XP
                      </span>
                    </div>
                    <div className="pb" style={{ height: "10px", background: "rgba(16,12,36,.16)" }}>
                      <i style={{ width: "14%", background: "#100c24" }} />
                    </div>
                    <div className="rw jb f13 sb">
                      <span>
                        Tier 3 at 2,200
                      </span>
                      <span>
                        47 days left
                      </span>
                    </div>
                  </Link>
                  <div className="col g12">
                    <div className="card" style={{ padding: "14px 16px" }}>
                      <div className="rw g12">
                        <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3" />
                          </svg>
                        </span>
                        <span className="col f1">
                          <span className="b">
                            This season: live moments
                          </span>
                          <span className="mut f13">
                            Match the song at a stage and that quest pays double season XP.
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="card" style={{ padding: "14px 16px" }}>
                      <div className="rw g12">
                        <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#d4ff3a", fontSize: "16px" }}>
                          A
                        </span>
                        <span className="col f1">
                          <span className="b">
                            You are 212th of 12,480
                          </span>
                          <span className="mut f13">
                            Top 2% this season. Ioana is 198th.
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">
                        Chapters
                      </h2>
                      <span className="mut f13">
                        Each chapter is a place. The festival is one of them.
                      </span>
                    </div>
                  </div>
                  <div className="gr c3" style={{ gap: "10px" }}>
                    <div className="ph" style={{ height: "170px", borderRadius: "18px" }}>
                      <img src={media("e9575a3c5d443b1db0065f1e03603cd6.jpg")} alt="A flat white handed over the counter of a neighbourhood cafe" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span className="cp sm lime" style={{ position: "absolute", left: "8px", top: "8px" }}>
                        Recap ready
                      </span>
                      <span className="col" style={{ position: "absolute", left: "10px", right: "8px", bottom: "8px" }}>
                        <span className="f11" style={{ color: "#d9d4ee" }}>
                          June
                        </span>
                        <span className="dsp f17">
                          Warm-up
                        </span>
                      </span>
                    </div>
                    <div className="ph" style={{ height: "170px", borderRadius: "18px", boxShadow: "0 0 0 2px #d4ff3a" }}>
                      <img src={media("efc9028b23b228ad7b7f5589abdc6095.jpg")} alt="A festival on the lake shore in the evening" style={{ objectPosition: "center 75%" }} />
                      <div className="scr" />
                      <span className="cp sm cream" style={{ position: "absolute", left: "8px", top: "8px" }}>
                        Now
                      </span>
                      <span className="col" style={{ position: "absolute", left: "10px", right: "8px", bottom: "8px" }}>
                        <span className="f11" style={{ color: "#d9d4ee" }}>
                          July
                        </span>
                        <span className="dsp f17">
                          Aurora
                        </span>
                      </span>
                    </div>
                    <div className="ph" style={{ height: "170px", borderRadius: "18px" }}>
                      <img src={media("e41a2f1003915d09d5e4fbff5794078d.jpg")} alt="Confetti and fireworks above the main stage" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                        </svg>
                        August
                      </span>
                      <span className="col" style={{ position: "absolute", left: "10px", right: "8px", bottom: "8px" }}>
                        <span className="f11" style={{ color: "#d9d4ee" }}>
                          August
                        </span>
                        <span className="dsp f17">
                          Afterglow
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">
                        Other seasons
                      </h2>
                    </div>
                  </div>
                  <div className="gr c2">
                    <Link className="card rw g12" href="/quests/team" style={{ padding: "10px", borderRadius: "20px" }}>
                      <img className="th" src={media("35a5529041035d0d7150d3ef3da71a12.jpg")} alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
                      <span className="col f1">
                        <span className="b">
                          Floralia Spring
                        </span>
                        <span className="mut f13">
                          Ended in May. You reached tier 3.
                        </span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                    <Link className="card rw g12" href="/streak" style={{ padding: "10px", borderRadius: "20px" }}>
                      <img className="th" src={media("3b1a27174a2569dfe126f11d11e296b3.jpg")} alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
                      <span className="col f1">
                        <span className="b">
                          Polar Winter
                        </span>
                        <span className="mut f13">
                          Opens on 1 December.
                        </span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="col g10">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">
                        Tiers and rewards
                      </h2>
                    </div>
                  </div>
                  <div className="card">
                    <div className="lr">
                      <span className="it mono f14" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#d4ff3a", color: "#100c24" }}>
                        1
                      </span>
                      <span className="col f1">
                        <span className="b">
                          100 points
                        </span>
                        <span className="mut f13">
                          Tier 1, at 500 season XP
                        </span>
                      </span>
                      <span className="cp sm ok">
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        Claimed
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it mono f14" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#d4ff3a", color: "#100c24" }}>
                        2
                      </span>
                      <span className="col f1">
                        <span className="b">
                          A Brisa collectible can
                        </span>
                        <span className="mut f13">
                          Tier 2, at 1,200 season XP
                        </span>
                      </span>
                      <span className="cp sm ok">
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        Claimed
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it mono f14" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#8c6bff", color: "#100c24" }}>
                        3
                      </span>
                      <span className="col f1">
                        <span className="b">
                          A Nord t-shirt
                        </span>
                        <span className="mut f13">
                          Tier 3, at 2,200 season XP
                        </span>
                      </span>
                      <span className="mono f13 lime">
                        860 XP to go
                      </span>
                    </div>
                    <div className="lr" style={{ opacity: ".6" }}>
                      <span className="it mono f14" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#262050", color: "#a9a3c9" }}>
                        4
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Front-of-stage access
                        </span>
                        <span className="mut f13">
                          Tier 4, at 3,500 season XP
                        </span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                      </svg>
                    </div>
                    <div className="lr" style={{ opacity: ".6" }}>
                      <span className="it mono f14" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#262050", color: "#a9a3c9" }}>
                        5
                      </span>
                      <span className="col f1">
                        <span className="b">
                          {"20% off next year's ticket"}
                        </span>
                        <span className="mut f13">
                          Tier 5, at 5,500 season XP
                        </span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                      </svg>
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
