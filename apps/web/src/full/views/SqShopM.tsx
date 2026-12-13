// Shop (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqShopM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "977px" } as CSSProperties}>
      <div className="mhd">
        <A to="SqWalletM" className="ib" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </A>
        <span className="b f16">{"Shop"}</span>
        <span className="cp sur mono lg">
          <span className="lime">{"640"}</span>
          {" pts"}
        </span>
      </div>
      <div className="px col g14" style={{ paddingTop: "18px" }}>
        <div style={{ marginRight: "-24px" }}>
          <div className="rw g8" style={{ overflow: "hidden" }}>
            <span className="cp lg on">{"All"}</span>
            <span className="cp lg sur">{"Merch"}</span>
            <span className="cp lg sur">{"Drinks"}</span>
            <span className="cp lg sur">{"At Aurora"}</span>
            <span className="cp lg sur">{"Boosts"}</span>
          </div>
        </div>
        <div className="gr c2" style={{ gap: "10px" }}>
          <A to="SqShopItemM" className="card hid col" style={{ borderRadius: "20px" }}>
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
              <img src="/full/390a11df8269f13f352fd0c001be112d.jpg" alt="A plain canvas tote bag" style={{ objectPosition: "center" }} />
            </div>
            <span className="col g6" style={{ padding: "12px 14px 14px" }}>
              <span className="b">{"Nord tote bag"}</span>
              <span className="col g2">
                <span className="mono lime f15 nw">{"400 pts"}</span>
                <span className="mut f12">{"38 left"}</span>
              </span>
            </span>
          </A>
          <A to="SqShopItemM" className="card hid col" style={{ borderRadius: "20px" }}>
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
              <img src="/full/738bb30b300657fb58335e4b67117671.jpg" alt="A plain black t-shirt, folded" style={{ objectPosition: "center" }} />
            </div>
            <span className="col g6" style={{ padding: "12px 14px 14px" }}>
              <span className="b">{"Nord t-shirt"}</span>
              <span className="col g2">
                <span className="mono mut f15 nw">{"900 pts"}</span>
                <span className="mut f12">{"12 left"}</span>
              </span>
            </span>
          </A>
          <A to="SqShopItemM" className="card hid col" style={{ borderRadius: "20px" }}>
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
              <img src="/full/2fbc80903338b6710bf74943e92a5fc0.jpg" alt="A slim drink can with a wavy pattern" style={{ objectPosition: "center" }} />
            </div>
            <span className="col g6" style={{ padding: "12px 14px 14px" }}>
              <span className="b">{"Brisa collectible can"}</span>
              <span className="col g2">
                <span className="mono lime f15 nw">{"250 pts"}</span>
                <span className="mut f12">{"212 left"}</span>
              </span>
            </span>
          </A>
          <A to="SqShopItemM" className="card hid col" style={{ borderRadius: "20px" }}>
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
              <img src="/full/3b1a27174a2569dfe126f11d11e296b3.jpg" alt="A winter night market with string lights and snow" style={{ objectPosition: "center" }} />
            </div>
            <span className="col g6" style={{ padding: "12px 14px 14px" }}>
              <span className="b">{"Streak freeze"}</span>
              <span className="col g2">
                <span className="mono lime f15 nw">{"150 pts"}</span>
                <span className="mut f12">{"Covers one missed day"}</span>
              </span>
            </span>
          </A>
          <A to="SqShopItemM" className="card hid col" style={{ borderRadius: "20px" }}>
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
              <img src="/full/b82bf6932c9405188e46d604117de882.jpg" alt="A tray of street food passed over a counter" style={{ objectPosition: "center" }} />
            </div>
            <span className="col g6" style={{ padding: "12px 14px 14px" }}>
              <span className="b">{"Skip the food queue"}</span>
              <span className="col g2">
                <span className="mono lime f15 nw">{"300 pts"}</span>
                <span className="mut f12">{"Once, any stall"}</span>
              </span>
            </span>
          </A>
          <A to="SqShopItemM" className="card hid col" style={{ borderRadius: "20px" }}>
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
              <img src="/full/e41a2f1003915d09d5e4fbff5794078d.jpg" alt="Confetti and fireworks above the main stage" style={{ objectPosition: "center" }} />
              <span className="cp glass" style={{ position: "absolute", left: "10px", top: "10px" }}>
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                </svg>
                {"Gold level"}
              </span>
            </div>
            <span className="col g6" style={{ padding: "12px 14px 14px" }}>
              <span className="b">{"Front-of-stage, one set"}</span>
              <span className="col g2">
                <span className="mono mut f15 nw">{"1,500 pts"}</span>
                <span className="mut f12">{"20 a night"}</span>
              </span>
            </span>
          </A>
        </div>
      </div>
      <nav className="tabbar" aria-label="Main">
        <A to="SqTodayM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
          <span>{"Today"}</span>
        </A>
        <A to="SqQuestsM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M15.500 8.500l-2 5-5 2 2-5z" />
          </svg>
          <span>{"Quests"}</span>
        </A>
        <A to="SqMapM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <span>{"Map"}</span>
        </A>
        <A to="SqWalletM" className="tab on">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
          </svg>
          <span>{"Rewards"}</span>
        </A>
        <A to="SqProfileM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="4" />
            <path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6" />
          </svg>
          <span>{"You"}</span>
        </A>
      </nav>
    </div>
  )
}
