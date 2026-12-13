import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqFriendD.dc.html (desktop, 1440)
export default function SqFriendD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Friends" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href="/friends" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">
                Ioana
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
                <div className="col g10">
                  <span className="lab">
                    You both did
                  </span>
                  <Link className="card rw g12" href="/quests/collection" style={{ padding: "10px", borderRadius: "20px" }}>
                    <img className="th" src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                    <span className="col f1 g6">
                      <span className="rw jb g8">
                        <span className="b el">
                          City murals
                        </span>
                      </span>
                      <span className="mut f13 el">
                        Ioana is at 4 of 8, you are at 3
                      </span>
                    </span>
                  </Link>
                  <Link className="card rw g12" href="/season" style={{ padding: "10px", borderRadius: "20px" }}>
                    <img className="th" src={media("efc9028b23b228ad7b7f5589abdc6095.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
                    <span className="col f1 g6">
                      <span className="rw jb g8">
                        <span className="b el">
                          Aurora Summer
                        </span>
                      </span>
                      <span className="mut f13 el">
                        Ioana is 198th, you are 212th
                      </span>
                    </span>
                  </Link>
                </div>
                <div className="col g10">
                  <span className="lab">
                    Badges
                  </span>
                  <div className="rw g10">
                    <span className="it" style={{ width: "52px", height: "52px", borderRadius: "99px", background: "#ffc83a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="15" r="5" />
                        <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                      </svg>
                    </span>
                    <span className="it" style={{ width: "52px", height: "52px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                      </svg>
                    </span>
                    <span className="it" style={{ width: "52px", height: "52px", borderRadius: "99px", background: "#4cd3ff", color: "#100c24" }}>
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18V5l11-2v13" />
                        <circle cx="6" cy="18" r="3" />
                        <circle cx="17" cy="16" r="3" />
                      </svg>
                    </span>
                    <span className="it" style={{ width: "52px", height: "52px", borderRadius: "99px", background: "#ff5b3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="8" r="3.5" />
                        <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
                      </svg>
                    </span>
                    <span className="it" style={{ width: "52px", height: "52px", borderRadius: "99px", background: "#8c6bff", color: "#100c24" }}>
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="6" cy="18" r="2.500" />
                        <circle cx="18" cy="6" r="2.500" />
                        <path d="M8.500 18H14a3.500 3.500 0 0 0 0-7h-4a3.500 3.500 0 0 1 0-7h5.500" />
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="rw g10 f13 mut as">
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                  </svg>
                  <span className="f1">
                    Friends see a first name, a colour, the level and badges. Never your location outside an event.
                  </span>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card" style={{ padding: "24px" }}>
                  <div className="col g16">
                    <div className="col ac g10 tc">
                      <span className="av" aria-hidden="true" style={{ width: "96px", height: "96px", background: "#4cd3ff", fontSize: "40px" }}>
                        I
                      </span>
                      <h1 className="dsp f36">
                        Ioana
                      </h1>
                      <div className="rw g8">
                        <span className="cp sun">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="15" r="5" />
                            <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                          </svg>
                          Gold
                        </span>
                        <span className="cp ok">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                          At Aurora now
                        </span>
                      </div>
                    </div>
                    <div className="gr c3" style={{ gap: "10px" }}>
                      <div className="card col ac" style={{ padding: "14px 6px", borderRadius: "18px" }}>
                        <span className="mono f24">
                          48
                        </span>
                        <span className="mut f12">
                          quests
                        </span>
                      </div>
                      <div className="card col ac" style={{ padding: "14px 6px", borderRadius: "18px" }}>
                        <span className="mono f24">
                          12
                        </span>
                        <span className="mut f12">
                          day streak
                        </span>
                      </div>
                      <div className="card col ac" style={{ padding: "14px 6px", borderRadius: "18px" }}>
                        <span className="mono f24">
                          9
                        </span>
                        <span className="mut f12">
                          badges
                        </span>
                      </div>
                    </div>
                    <Link className="bt full" href="/proof/friend">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                      </svg>
                      Challenge Ioana to a quest
                    </Link>
                    <button type="button" className="bt full sec md">
                      Remove friend
                    </button>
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
