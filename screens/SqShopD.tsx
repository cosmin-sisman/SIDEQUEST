import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqShopD.dc.html (desktop, 1440)
export default function SqShopD() {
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
                Shop
              </h1>
              <span className="mut f14">
                Spend points on things you can hold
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
                <div className="rw g8" style={{ overflow: "hidden" }}>
                  <span className="cp lg on">
                    All
                  </span>
                  <span className="cp lg sur">
                    Merch
                  </span>
                  <span className="cp lg sur">
                    Drinks
                  </span>
                  <span className="cp lg sur">
                    At Aurora
                  </span>
                  <span className="cp lg sur">
                    Boosts
                  </span>
                </div>
                <div className="gr c3" style={{ gap: "16px" }}>
                  <Link className="card hid col" href="/shop/item" style={{ borderRadius: "20px" }}>
                    <div className="ph" style={{ height: "190px", borderRadius: "0" }}>
                      <img src={media("390a11df8269f13f352fd0c001be112d.jpg")} alt="A plain canvas tote bag" style={{ objectPosition: "center" }} />
                    </div>
                    <span className="col g6" style={{ padding: "12px 14px 14px" }}>
                      <span className="b">
                        Nord tote bag
                      </span>
                      <span className="rw jb">
                        <span className="mono lime f15 nw">
                          400 pts
                        </span>
                        <span className="mut f12">
                          38 left
                        </span>
                      </span>
                    </span>
                  </Link>
                  <Link className="card hid col" href="/shop/item" style={{ borderRadius: "20px" }}>
                    <div className="ph" style={{ height: "190px", borderRadius: "0" }}>
                      <img src={media("738bb30b300657fb58335e4b67117671.jpg")} alt="A plain black t-shirt, folded" style={{ objectPosition: "center" }} />
                    </div>
                    <span className="col g6" style={{ padding: "12px 14px 14px" }}>
                      <span className="b">
                        Nord t-shirt
                      </span>
                      <span className="rw jb">
                        <span className="mono mut f15 nw">
                          900 pts
                        </span>
                        <span className="mut f12">
                          12 left
                        </span>
                      </span>
                    </span>
                  </Link>
                  <Link className="card hid col" href="/shop/item" style={{ borderRadius: "20px" }}>
                    <div className="ph" style={{ height: "190px", borderRadius: "0" }}>
                      <img src={media("2fbc80903338b6710bf74943e92a5fc0.jpg")} alt="A slim drink can with a wavy pattern" style={{ objectPosition: "center" }} />
                    </div>
                    <span className="col g6" style={{ padding: "12px 14px 14px" }}>
                      <span className="b">
                        Brisa collectible can
                      </span>
                      <span className="rw jb">
                        <span className="mono lime f15 nw">
                          250 pts
                        </span>
                        <span className="mut f12">
                          212 left
                        </span>
                      </span>
                    </span>
                  </Link>
                  <Link className="card hid col" href="/shop/item" style={{ borderRadius: "20px" }}>
                    <div className="ph" style={{ height: "190px", borderRadius: "0" }}>
                      <img src={media("3b1a27174a2569dfe126f11d11e296b3.jpg")} alt="A winter night market with string lights and snow" style={{ objectPosition: "center" }} />
                    </div>
                    <span className="col g6" style={{ padding: "12px 14px 14px" }}>
                      <span className="b">
                        Streak freeze
                      </span>
                      <span className="rw jb">
                        <span className="mono lime f15 nw">
                          150 pts
                        </span>
                        <span className="mut f12">
                          Covers one missed day
                        </span>
                      </span>
                    </span>
                  </Link>
                  <Link className="card hid col" href="/shop/item" style={{ borderRadius: "20px" }}>
                    <div className="ph" style={{ height: "190px", borderRadius: "0" }}>
                      <img src={media("b82bf6932c9405188e46d604117de882.jpg")} alt="A tray of street food passed over a counter" style={{ objectPosition: "center" }} />
                    </div>
                    <span className="col g6" style={{ padding: "12px 14px 14px" }}>
                      <span className="b">
                        Skip the food queue
                      </span>
                      <span className="rw jb">
                        <span className="mono lime f15 nw">
                          300 pts
                        </span>
                        <span className="mut f12">
                          Once, any stall
                        </span>
                      </span>
                    </span>
                  </Link>
                  <Link className="card hid col" href="/shop/item" style={{ borderRadius: "20px" }}>
                    <div className="ph" style={{ height: "190px", borderRadius: "0" }}>
                      <img src={media("e41a2f1003915d09d5e4fbff5794078d.jpg")} alt="Confetti and fireworks above the main stage" style={{ objectPosition: "center" }} />
                      <span className="cp glass" style={{ position: "absolute", left: "10px", top: "10px" }}>
                        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                        </svg>
                        Gold level
                      </span>
                    </div>
                    <span className="col g6" style={{ padding: "12px 14px 14px" }}>
                      <span className="b">
                        Front-of-stage, one set
                      </span>
                      <span className="rw jb">
                        <span className="mono mut f15 nw">
                          1,500 pts
                        </span>
                        <span className="mut f12">
                          20 a night
                        </span>
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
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
                <div className="card" style={{ padding: "18px" }}>
                  <span className="b f16">
                    How points work
                  </span>
                  <div className="col g10" style={{ marginTop: "12px" }}>
                    <div className="rw g10 as f14">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7.500l1.300 3 3.200.300-2.400 2.200.700 3.200-2.800-1.700-2.800 1.700.700-3.200-2.400-2.200 3.200-.300z" />
                      </svg>
                      <span className="f1 mut">
                        Every quest pays points and XP. Points are for spending.
                      </span>
                    </div>
                    <div className="rw g10 as f14">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                      </svg>
                      <span className="f1 mut">
                        Some items need a level. Spending never lowers your level.
                      </span>
                    </div>
                    <div className="rw g10 as f14">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
                      </svg>
                      <span className="f1 mut">
                        Stock is limited. An item is yours when you see the ticket.
                      </span>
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
