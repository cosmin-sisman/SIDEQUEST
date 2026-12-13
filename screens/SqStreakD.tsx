import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqStreakD.dc.html (desktop, 1440)
export default function SqStreakD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Season" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href="/season" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">
                Polar Winter
              </h1>
              <span className="mut f14">
                December to February. The streak is the season.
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
                  <div className="card lime rw g16" style={{ padding: "18px" }}>
                    <span className="rel" style={{ width: "92px", height: "92px", display: "block", flexShrink: "0" }}>
                      <svg aria-hidden="true" width="92" height="92">
                        <circle cx="46.0" cy="46.0" r="41.0" fill="none" stroke="rgba(16,12,36,.16)" strokeWidth="10" />
                        <circle cx="46.0" cy="46.0" r="41.0" fill="none" stroke="#100c24" strokeWidth="10" strokeLinecap="round" strokeDasharray="128.8 257.6" transform="rotate(-90 46.0 46.0)" />
                      </svg>
                      <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                        <span className="mono f28">
                          12
                        </span>
                      </span>
                    </span>
                    <div className="col f1 g4">
                      <span className="dsp f26">
                        12 days in a row
                      </span>
                      <span className="f14 sb">
                        Open door 13 before midnight to keep it.
                      </span>
                    </div>
                  </div>
                  <div className="card" style={{ padding: "14px 16px" }}>
                    <div className="rw g12">
                      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#4cd3ff", color: "#100c24" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2v20M4 7l16 10M20 7L4 17M9 4l3 2 3-2M9 20l3-2 3 2" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          2 freezes left
                        </span>
                        <span className="mut f13">
                          A freeze covers one missed day. You used one on 5 December.
                        </span>
                      </span>
                      <Link className="bt xs sec" href="/shop">
                        Get one
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">
                        December
                      </h2>
                      <span className="mut f13">
                        One door a day. Each door is a small quest at the Polar Market or on your way.
                      </span>
                    </div>
                  </div>
                  <div className="gr c8" style={{ gap: "8px" }}>
                    <span className="door done">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span className="f11">
                        1
                      </span>
                    </span>
                    <span className="door done">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span className="f11">
                        2
                      </span>
                    </span>
                    <span className="door done">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span className="f11">
                        3
                      </span>
                    </span>
                    <span className="door done">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span className="f11">
                        4
                      </span>
                    </span>
                    <span className="door frz">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2v20M4 7l16 10M20 7L4 17M9 4l3 2 3-2M9 20l3-2 3 2" />
                      </svg>
                      <span className="f11">
                        5
                      </span>
                    </span>
                    <span className="door done">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span className="f11">
                        6
                      </span>
                    </span>
                    <span className="door done">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span className="f11">
                        7
                      </span>
                    </span>
                    <span className="door done">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span className="f11">
                        8
                      </span>
                    </span>
                    <span className="door done">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span className="f11">
                        9
                      </span>
                    </span>
                    <span className="door done">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span className="f11">
                        10
                      </span>
                    </span>
                    <span className="door done">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span className="f11">
                        11
                      </span>
                    </span>
                    <span className="door done">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span className="f11">
                        12
                      </span>
                    </span>
                    <span className="door now">
                      <span className="mono f18">
                        13
                      </span>
                      <span className="f11">
                        today
                      </span>
                    </span>
                    <span className="door lock">
                      <span className="mono f16">
                        14
                      </span>
                    </span>
                    <span className="door lock">
                      <span className="mono f16">
                        15
                      </span>
                    </span>
                    <span className="door lock">
                      <span className="mono f16">
                        16
                      </span>
                    </span>
                    <span className="door lock">
                      <span className="mono f16">
                        17
                      </span>
                    </span>
                    <span className="door lock">
                      <span className="mono f16">
                        18
                      </span>
                    </span>
                    <span className="door lock">
                      <span className="mono f16">
                        19
                      </span>
                    </span>
                    <span className="door lock">
                      <span className="mono f16">
                        20
                      </span>
                    </span>
                    <span className="door lock">
                      <span className="mono f16">
                        21
                      </span>
                    </span>
                    <span className="door lock">
                      <span className="mono f16">
                        22
                      </span>
                    </span>
                    <span className="door lock">
                      <span className="mono f16">
                        23
                      </span>
                    </span>
                    <span className="door lock">
                      <span className="mono f16">
                        24
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card hid">
                  <div className="ph" style={{ height: "150px", borderRadius: "0" }}>
                    <img src={media("3b1a27174a2569dfe126f11d11e296b3.jpg")} alt="A winter night market with string lights and snow" style={{ objectPosition: "center" }} />
                    <div className="scr" />
                    <span className="cp lime" style={{ position: "absolute", left: "12px", top: "12px" }}>
                      Door 13
                    </span>
                    <span className="cp glass mono" style={{ position: "absolute", right: "12px", top: "12px" }}>
                      +40 XP
                    </span>
                    <span className="dsp f24" style={{ position: "absolute", left: "14px", right: "14px", bottom: "12px" }}>
                      Warm your hands at stall 7
                    </span>
                  </div>
                  <div className="rw g10" style={{ padding: "12px 14px" }}>
                    <span className="cp">
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
                      </svg>
                      Crew scan
                    </span>
                    <span className="cp">
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                      Polar Market
                    </span>
                    <span className="f1" />
                    <Link className="bt sm" href="/proof/crew">
                      Open
                    </Link>
                  </div>
                </div>
                <div className="col g10">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">
                        Milestones
                      </h2>
                    </div>
                  </div>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          7 days
                        </span>
                        <span className="mut f13">
                          +100 XP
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
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          14 days
                        </span>
                        <span className="mut f13">
                          +200 XP and a freeze
                        </span>
                      </span>
                      <span className="mono f13 lime">
                        2 days to go
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#a9a3c9" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          24 days
                        </span>
                        <span className="mut f13">
                          The Polar Winter badge and a mulled drink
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
