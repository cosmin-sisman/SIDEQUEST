import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqLevelsD.dc.html (desktop, 1440)
export default function SqLevelsD() {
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
                Levels and perks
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
                <div className="gr c2" style={{ gap: "16px" }}>
                  <div className="card col g12" style={{ padding: "16px" }}>
                    <div className="rw g12">
                      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#d99a6c", color: "#100c24" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="15" r="5" />
                          <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="dsp f22">
                          Bronze
                        </span>
                        <span className="mut f13">
                          from 0 XP
                        </span>
                      </span>
                      <span className="cp sm ok">
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        Reached
                      </span>
                    </div>
                    <div className="col g6">
                      <span className="rw g8 f14">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        Play every quest
                      </span>
                      <span className="rw g8 f14">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        Earn points and prizes
                      </span>
                    </div>
                  </div>
                  <div className="card sel col g12" style={{ padding: "16px" }}>
                    <div className="rw g12">
                      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#c9cbe0", color: "#100c24" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="15" r="5" />
                          <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="dsp f22">
                          Silver
                        </span>
                        <span className="mut f13">
                          from 1,000 XP
                        </span>
                      </span>
                      <span className="cp sm lime">
                        You are here
                      </span>
                    </div>
                    <div className="col g6">
                      <span className="rw g8 f14">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        Fast lane at partner bars
                      </span>
                      <span className="rw g8 f14">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        One bonus weekly quest
                      </span>
                    </div>
                  </div>
                  <div className="card col g12" style={{ padding: "16px" }}>
                    <div className="rw g12">
                      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#ffc83a", color: "#100c24" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="15" r="5" />
                          <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="dsp f22">
                          Gold
                        </span>
                        <span className="mut f13">
                          from 3,000 XP
                        </span>
                      </span>
                      <span className="mono f13 mut">
                        3,000 XP
                      </span>
                    </div>
                    <div className="col g6">
                      <span className="rw g8 f14 mut">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                        </svg>
                        VIP viewing deck at events
                      </span>
                      <span className="rw g8 f14 mut">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                        </svg>
                        Drops open 10 minutes early for you
                      </span>
                    </div>
                  </div>
                  <div className="card col g12" style={{ padding: "16px" }}>
                    <div className="rw g12">
                      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#4cd3ff", color: "#100c24" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="15" r="5" />
                          <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="dsp f22">
                          Platinum
                        </span>
                        <span className="mut f13">
                          from 7,000 XP
                        </span>
                      </span>
                      <span className="mono f13 mut">
                        7,000 XP
                      </span>
                    </div>
                    <div className="col g6">
                      <span className="rw g8 f14 mut">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                        </svg>
                        Backstage tours
                      </span>
                      <span className="rw g8 f14 mut">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                        </svg>
                        A meet and greet draw every season
                      </span>
                    </div>
                  </div>
                </div>
                <div className="rw g10 f13 mut as">
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 11v6M12 7.500v.5" />
                  </svg>
                  <span className="f1">
                    Total XP sets your level and never resets. Season XP is separate and starts from zero every three months.
                  </span>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card vio col g12" style={{ padding: "20px", position: "relative", overflow: "hidden" }}>
                  <span className="it" style={{ position: "absolute", right: "18px", top: "18px", width: "60px", height: "60px", borderRadius: "99px", background: "#100c24" }}>
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z" />
                    </svg>
                  </span>
                  <span className="f13 sb">
                    Your level
                  </span>
                  <span className="dsp f72">
                    Silver
                  </span>
                  <div className="rw jb f14 sb">
                    <span className="mono">
                      2,180 XP
                    </span>
                    <span>
                      820 XP to Gold
                    </span>
                  </div>
                  <div className="pb" style={{ height: "10px", background: "rgba(16,12,36,.16)" }}>
                    <i style={{ width: "59%", background: "#100c24" }} />
                  </div>
                </div>
                <div className="card" style={{ padding: "16px" }}>
                  <span className="b f16">
                    Fastest ways to Gold
                  </span>
                  <div className="col g10" style={{ marginTop: "12px" }}>
                    <Link className="card rw g12" href="/quests/chain" style={{ padding: "10px", borderRadius: "20px" }}>
                      <img className="th" src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                      <span className="col f1 g6">
                        <span className="rw jb g8">
                          <span className="b el">
                            The light behind the stage
                          </span>
                          <span className="mono lime f14 nw">
                            +300 XP
                          </span>
                        </span>
                        <span className="mut f13 el">
                          A chain pays the most
                        </span>
                      </span>
                    </Link>
                    <Link className="card rw g12" href="/quests/collection" style={{ padding: "10px", borderRadius: "20px" }}>
                      <img className="th" src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                      <span className="col f1 g6">
                        <span className="rw jb g8">
                          <span className="b el">
                            City murals
                          </span>
                          <span className="mono lime f14 nw">
                            +320 XP
                          </span>
                        </span>
                        <span className="mut f13 el">
                          5 murals to go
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
