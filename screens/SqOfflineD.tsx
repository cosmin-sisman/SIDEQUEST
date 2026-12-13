import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqOfflineD.dc.html (desktop, 1440)
export default function SqOfflineD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Today" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <div className="col f1">
              <h1 className="dsp f32">
                Today
              </h1>
              <span className="mut f14">
                Saturday at Aurora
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
                <div className="card rw g12" style={{ padding: "12px 14px", background: "rgba(255,176,32,.1)", borderColor: "rgba(255,176,32,.45)" }}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffb020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 3l18 18M5 12.500a10 10 0 0 1 3.500-2.300M19 12.500a10 10 0 0 0-5-2.900M8.500 16a5 5 0 0 1 7 0M12 19.500v.5" />
                  </svg>
                  <span className="col f1">
                    <span className="b">
                      You are offline
                    </span>
                    <span className="mut f13">
                      Showing what we saved at 21:04
                    </span>
                  </span>
                  <button type="button" className="bt xs sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 11a8 8 0 0 0-14.500-4.500L4 8M4 4v4h4M4 13a8 8 0 0 0 14.500 4.500L20 16M20 20v-4h-4" />
                    </svg>
                    Retry
                  </button>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">
                        Still works
                      </h2>
                    </div>
                  </div>
                  <div className="gr c2">
                    <Link className="card rw g12" href="/rewards/ticket" style={{ padding: "12px", borderRadius: "20px" }}>
                      <img className="th" src={media("956a62b6bd3f14b4d1e88fe73083564d.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                      <span className="col f1">
                        <span className="b">
                          A collectible Brisa can
                        </span>
                        <span className="ok f13 sb rw g4">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          Opens without signal
                        </span>
                      </span>
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
                        </svg>
                      </span>
                    </Link>
                    <div className="card" style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div className="rw g12">
                        <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#ffc83a", color: "#100c24" }}>
                          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 16V4M7 9l5-5 5 5M5 20h14" />
                          </svg>
                        </span>
                        <span className="col f1">
                          <span className="b">
                            1 proof waiting to send
                          </span>
                          <span className="mut f13">
                            Mural photo, City murals. It sends itself when you are back.
                          </span>
                        </span>
                      </div>
                      <div className="pb" style={{ height: "6px", background: "#262050" }}>
                        <i style={{ width: "0%", background: "#ffc83a" }} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">
                        Waiting for signal
                      </h2>
                    </div>
                  </div>
                  <div className="gr c2">
                    <div className="card rw g12" style={{ padding: "10px", borderRadius: "20px", opacity: ".5" }}>
                      <img className="th" src={media("6bb9691d570bf979febfff993d731286.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                      <span className="col f1">
                        <span className="b">
                          Aurora stages
                        </span>
                        <span className="mut f13">
                          Needs a connection to start
                        </span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                      </svg>
                    </div>
                    <div className="card rw g12" style={{ padding: "10px", borderRadius: "20px", opacity: ".5" }}>
                      <img className="th" src={media("956a62b6bd3f14b4d1e88fe73083564d.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                      <span className="col f1">
                        <span className="b">
                          {"Brisa's secret recipe"}
                        </span>
                        <span className="mut f13">
                          Needs a connection to start
                        </span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card" style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div className="rw jb">
                    <span className="b rw g6">
                      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                      </svg>
                      6 days in a row
                    </span>
                    <Link className="mut f13" href="/streak">
                      today makes 7
                    </Link>
                  </div>
                  <div className="rw jb">
                    <span className="col ac g4">
                      <span className="wd" style={{ background: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <span className="f12 sb" style={{ color: "#f7f3ea" }}>
                        M
                      </span>
                    </span>
                    <span className="col ac g4">
                      <span className="wd" style={{ background: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <span className="f12 sb" style={{ color: "#f7f3ea" }}>
                        T
                      </span>
                    </span>
                    <span className="col ac g4">
                      <span className="wd" style={{ background: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <span className="f12 sb" style={{ color: "#f7f3ea" }}>
                        W
                      </span>
                    </span>
                    <span className="col ac g4">
                      <span className="wd" style={{ background: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <span className="f12 sb" style={{ color: "#f7f3ea" }}>
                        T
                      </span>
                    </span>
                    <span className="col ac g4">
                      <span className="wd" style={{ background: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <span className="f12 sb" style={{ color: "#f7f3ea" }}>
                        F
                      </span>
                    </span>
                    <span className="col ac g4">
                      <span className="wd" style={{ background: "#d4ff3a" }}>
                        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <span className="f12 sb" style={{ color: "#f7f3ea" }}>
                        S
                      </span>
                    </span>
                    <span className="col ac g4">
                      <span className="wd" style={{ border: "2px dashed #d4ff3a" }}>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                        </svg>
                      </span>
                      <span className="f12 sb" style={{ color: "#f7f3ea" }}>
                        S
                      </span>
                    </span>
                  </div>
                </div>
                <Link className="card vio col g12" href="/levels" style={{ padding: "18px", position: "relative", overflow: "hidden" }}>
                  <span className="it" style={{ position: "absolute", right: "16px", top: "16px", width: "52px", height: "52px", borderRadius: "99px", background: "#100c24" }}>
                    <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z" />
                    </svg>
                  </span>
                  <span className="f13 sb">
                    Your level
                  </span>
                  <span className="dsp f40">
                    Silver
                  </span>
                  <div className="rw g4">
                    <span className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: "rgba(16,12,36,.14)", color: "#100c24" }}>
                      Bronze
                    </span>
                    <span className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: "#100c24", color: "#f7f3ea" }}>
                      Silver
                    </span>
                    <span className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: "rgba(16,12,36,.14)", color: "#100c24" }}>
                      Gold
                    </span>
                    <span className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: "rgba(16,12,36,.14)", color: "#100c24" }}>
                      Platinum
                    </span>
                  </div>
                  <div className="rw jb f13 sb">
                    <span>
                      To Gold
                    </span>
                    <span className="mono">
                      820 XP
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
