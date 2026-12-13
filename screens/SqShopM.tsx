import Link from "next/link";
import { media } from "@/lib/media";
import { FanTabBar } from "@/components/shell/FanTabBar";

// Design: design-ref/SqShopM.dc.html (phone, 390)
export default function SqShopM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "977px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/rewards" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span className="b f16">
          Shop
        </span>
        <span className="cp sur mono lg">
          <span className="lime">
            640
          </span>
          {" pts"}
        </span>
      </div>
      <div className="px col g14" style={{ paddingTop: "18px" }}>
        <div style={{ marginRight: "-24px" }}>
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
        </div>
        <div className="gr c2" style={{ gap: "10px" }}>
          <Link className="card hid col" href="/shop/item" style={{ borderRadius: "20px" }}>
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
              <img src={media("390a11df8269f13f352fd0c001be112d.jpg")} alt="A plain canvas tote bag" style={{ objectPosition: "center" }} />
            </div>
            <span className="col g6" style={{ padding: "12px 14px 14px" }}>
              <span className="b">
                Nord tote bag
              </span>
              <span className="col g2">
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
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
              <img src={media("738bb30b300657fb58335e4b67117671.jpg")} alt="A plain black t-shirt, folded" style={{ objectPosition: "center" }} />
            </div>
            <span className="col g6" style={{ padding: "12px 14px 14px" }}>
              <span className="b">
                Nord t-shirt
              </span>
              <span className="col g2">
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
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
              <img src={media("2fbc80903338b6710bf74943e92a5fc0.jpg")} alt="A slim drink can with a wavy pattern" style={{ objectPosition: "center" }} />
            </div>
            <span className="col g6" style={{ padding: "12px 14px 14px" }}>
              <span className="b">
                Brisa collectible can
              </span>
              <span className="col g2">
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
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
              <img src={media("3b1a27174a2569dfe126f11d11e296b3.jpg")} alt="A winter night market with string lights and snow" style={{ objectPosition: "center" }} />
            </div>
            <span className="col g6" style={{ padding: "12px 14px 14px" }}>
              <span className="b">
                Streak freeze
              </span>
              <span className="col g2">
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
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
              <img src={media("b82bf6932c9405188e46d604117de882.jpg")} alt="A tray of street food passed over a counter" style={{ objectPosition: "center" }} />
            </div>
            <span className="col g6" style={{ padding: "12px 14px 14px" }}>
              <span className="b">
                Skip the food queue
              </span>
              <span className="col g2">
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
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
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
              <span className="col g2">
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
      <FanTabBar active="Rewards" />
    </div>
  );
}
