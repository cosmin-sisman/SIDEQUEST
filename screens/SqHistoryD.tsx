import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqHistoryD.dc.html (desktop, 1440)
export default function SqHistoryD() {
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
                History
              </h1>
              <span className="mut f14">
                Every point and every XP, with the quest behind it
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
                <div>
                  <div className="sg">
                    <span className="on">
                      All
                    </span>
                    <span className="">
                      Points
                    </span>
                    <span className="">
                      XP
                    </span>
                    <span className="">
                      Prizes
                    </span>
                  </div>
                </div>
                <div className="col g10">
                  <span className="lab" style={{ marginTop: "6px" }}>
                    Today
                  </span>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                          <circle cx="12" cy="13" r="3.5" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Mural photo approved
                        </span>
                        <span className="mut f13">
                          City murals
                        </span>
                      </span>
                      <span className="col ae">
                        <span className="mono f14 lime">
                          +30
                        </span>
                        <span className="mono f12 mut">
                          +50 XP
                        </span>
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Brisa collectible can
                        </span>
                        <span className="mut f13">
                          Shop
                        </span>
                      </span>
                      <span className="col ae">
                        <span className="mono f14 coral">
                          -250
                        </span>
                        <span className="mono f12 mut" />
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
                          The code on the receipt
                        </span>
                        <span className="mut f13">
                          Măr Café
                        </span>
                      </span>
                      <span className="col ae">
                        <span className="mono f14 lime">
                          +20
                        </span>
                        <span className="mono f12 mut">
                          +30 XP
                        </span>
                      </span>
                    </div>
                  </div>
                  <span className="lab" style={{ marginTop: "6px" }}>
                    This week
                  </span>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="13" cy="4" r="2" />
                          <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          10 km with Nord, in progress
                        </span>
                        <span className="mut f13">
                          6.4 km so far
                        </span>
                      </span>
                      <span className="col ae">
                        <span className="mono f14 lime" />
                        <span className="mono f12 mut" />
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 5h16v11H9l-5 4z" />
                          <path d="M10 9a2 2 0 1 1 2.800 1.800c-.500.300-.800.700-.800 1.200M12 14v.3" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Three questions on the tram
                        </span>
                        <span className="mut f13">
                          2 of 3 right
                        </span>
                      </span>
                      <span className="col ae">
                        <span className="mono f14 lime">
                          +10
                        </span>
                        <span className="mono f12 mut">
                          +20 XP
                        </span>
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Season tier 2
                        </span>
                        <span className="mut f13">
                          Aurora Summer
                        </span>
                      </span>
                      <span className="col ae">
                        <span className="mono f14 lime">
                          +100
                        </span>
                        <span className="mono f12 mut" />
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="9" cy="8" r="3.5" />
                          <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Ioana joined from your invite
                        </span>
                        <span className="mut f13">
                          Friends
                        </span>
                      </span>
                      <span className="col ae">
                        <span className="mono f14 lime">
                          +100
                        </span>
                        <span className="mono f12 mut" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="card" style={{ padding: "16px" }}>
                  <div className="rw jb">
                    <span className="col">
                      <span className="mut f13">
                        Earned this month
                      </span>
                      <span className="mono f28">
                        {"1,240 "}
                        <span className="f14 mut">
                          XP
                        </span>
                      </span>
                    </span>
                    <span className="cp ok">
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 19V5M6 11l6-6 6 6" />
                      </svg>
                      18% on June
                    </span>
                  </div>
                  <div style={{ marginTop: "10px" }}>
                    <svg role="img" aria-label="Bar chart" viewBox="0 0 320 110" style={{ width: "100%", height: "auto" }}>
                      <rect x="11.2" y="52.0" width="41.6" height="36.0" rx="6.0" fill="#8c6bff" />
                      <text x="32.0" y="105" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">
                        W1
                      </text>
                      <rect x="75.2" y="40.0" width="41.6" height="48.0" rx="6.0" fill="#8c6bff" />
                      <text x="96.0" y="105" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">
                        W2
                      </text>
                      <rect x="139.2" y="70.0" width="41.6" height="18.0" rx="6.0" fill="#8c6bff" />
                      <text x="160.0" y="105" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">
                        W3
                      </text>
                      <rect x="203.2" y="24.0" width="41.6" height="64.0" rx="6.0" fill="#8c6bff" />
                      <text x="224.0" y="105" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">
                        W4
                      </text>
                      <rect x="267.2" y="6.0" width="41.6" height="82.0" rx="6.0" fill="#d4ff3a" />
                      <text x="288.0" y="105" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">
                        Now
                      </text>
                    </svg>
                  </div>
                </div>
                <div className="card lime rw g16" style={{ padding: "18px" }}>
                  <span className="col f1 g2">
                    <span className="f13 sb">
                      Points to spend
                    </span>
                    <span className="mono f56" style={{ lineHeight: "1" }}>
                      640
                    </span>
                  </span>
                  <span className="col ae g8">
                    <Link className="bt dark sm" href="/shop">
                      Open the shop
                    </Link>
                    <Link className="f13 sb u" href="/history">
                      History
                    </Link>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
