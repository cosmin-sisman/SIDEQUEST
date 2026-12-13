import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqShopItemD.dc.html (desktop, 1440)
export default function SqShopItemD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Rewards" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href="/shop" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">
                Shop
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
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "36px", alignItems: "start" }}>
              <div className="ph" style={{ height: "560px" }}>
                <img src={media("2fbc80903338b6710bf74943e92a5fc0.jpg")} alt="A slim drink can with a wavy pattern" style={{ objectPosition: "center" }} />
              </div>
              <div className="col g20">
                <div className="col g14">
                  <div className="col g6">
                    <span className="mut f14">
                      Drinks, by Brisa
                    </span>
                    <h1 className="dsp f48">
                      Brisa collectible can
                    </h1>
                    <p className="mut f16">
                      A limited can made for Aurora Summer. Cold when you pick it up, yours to keep.
                    </p>
                  </div>
                  <div className="rw g10">
                    <span className="cp lg lime mono">
                      250 pts
                    </span>
                    <span className="cp lg">
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
                      </svg>
                      212 left
                    </span>
                  </div>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Pick up at the Brisa stand
                        </span>
                        <span className="mut f13">
                          At Aurora, next to the Small Stage
                        </span>
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7v5l3 2" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Held for you until Sunday, 23:00
                        </span>
                        <span className="mut f13">
                          Not picked up by then? The points come back.
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="card" style={{ padding: "16px" }}>
                    <div className="rw jb f14">
                      <span className="mut">
                        You have
                      </span>
                      <span className="mono">
                        640 pts
                      </span>
                    </div>
                    <div className="rw jb f14" style={{ marginTop: "8px" }}>
                      <span className="mut">
                        This costs
                      </span>
                      <span className="mono coral">
                        -250 pts
                      </span>
                    </div>
                    <div className="hr" style={{ margin: "12px 0" }} />
                    <div className="rw jb">
                      <span className="b">
                        Left after
                      </span>
                      <span className="mono lime f17">
                        390 pts
                      </span>
                    </div>
                  </div>
                </div>
                <div className="rw">
                  <Link className="bt grow" href="/rewards/ticket">
                    Get it for 250 points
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
