// Flow 8, step 1: Rewards wallet. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF08s01() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "1287px" } as CSSProperties}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f36">{"Rewards"}</h1>
          <A to="SqHistoryM" className="ib" aria-label="History">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12a8 8 0 1 0 2.500-5.800L4 8M4 4v4h4M12 8v4l3 2" />
            </svg>
          </A>
        </div>
      </div>
      <div className="px col g14" style={{ paddingTop: "16px" }}>
        <div className="card lime rw g16" style={{ padding: "18px" }}>
          <span className="col f1 g2">
            <span className="f13 sb">{"Points to spend"}</span>
            <span className="mono f44" style={{ lineHeight: "1" }}>{"640"}</span>
          </span>
          <span className="col ae g8">
            <A to="SqF08s02" className="bt dark sm">{"Open the shop"}</A>
            <A to="SqHistoryM" className="f13 sb u">{"History"}</A>
          </span>
        </div>
        <div className="sg full">
          <span className="on">{"Prizes"}</span>
          <span className="">{"Used"}</span>
          <span className="">{"Expired"}</span>
        </div>
        <A to="SqPrizeM" className="card hid col">
          <div className="ph" style={{ height: "150px", borderRadius: "0" }}>
            <img src="/full/e9575a3c5d443b1db0065f1e03603cd6.jpg" alt="A flat white handed over the counter of a neighbourhood cafe" style={{ objectPosition: "center" }} />
            <span className="cp busy" style={{ position: "absolute", left: "12px", top: "12px", background: "rgba(16,12,36,.78)" }}>{"Expires tomorrow, 20:00"}</span>
          </div>
          <span className="rw g12" style={{ padding: "14px 16px" }}>
            <span className="col f1">
              <span className="dsp f20">{"A free espresso"}</span>
              <span className="mut f13">{"Măr Café, Cotroceni"}</span>{/* english-check: allow — a proper name keeps its Romanian spelling */}
            </span>
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
              </svg>
            </span>
          </span>
        </A>
        <A to="SqPrizeM" className="card hid col">
          <div className="ph" style={{ height: "150px", borderRadius: "0" }}>
            <img src="/full/2fbc80903338b6710bf74943e92a5fc0.jpg" alt="A slim drink can with a wavy pattern" style={{ objectPosition: "center" }} />
            <span className="cp ok" style={{ position: "absolute", left: "12px", top: "12px", background: "rgba(16,12,36,.78)" }}>{"Held for you for 28 minutes"}</span>
          </div>
          <span className="rw g12" style={{ padding: "14px 16px" }}>
            <span className="col f1">
              <span className="dsp f20">{"A collectible Brisa can"}</span>
              <span className="mut f13">{"Brisa stand at Aurora"}</span>
            </span>
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
              </svg>
            </span>
          </span>
        </A>
        <A to="SqPrizeM" className="card hid col">
          <div className="ph" style={{ height: "150px", borderRadius: "0" }}>
            <img src="/full/738bb30b300657fb58335e4b67117671.jpg" alt="A plain black t-shirt, folded" style={{ objectPosition: "center" }} />
            <span className="cp ok" style={{ position: "absolute", left: "12px", top: "12px", background: "rgba(16,12,36,.78)" }}>{"Valid for 14 days"}</span>
          </div>
          <span className="rw g12" style={{ padding: "14px 16px" }}>
            <span className="col f1">
              <span className="dsp f20">{"15% off at Nord"}</span>
              <span className="mut f13">{"Any Nord shop, or online"}</span>
            </span>
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
              </svg>
            </span>
          </span>
        </A>
        <div className="rw jb" style={{ alignItems: "flex-end" }}>
          <div className="col g2">
            <h2 className="dsp f22">{"Almost yours"}</h2>
          </div>
        </div>
        <A to="SqQuestChainM" className="card dash rw g12" style={{ padding: "12px", borderRadius: "20px" }}>
          <img className="th" src="/full/e41a2f1003915d09d5e4fbff5794078d.jpg" alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1">
            <span className="b">{"Front-of-stage access"}</span>
            <span className="mut f13">{"Finish Road to Aurora, 2 steps to go"}</span>
          </span>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
          </svg>
        </A>
        <A to="SqQuestChainM" className="card dash rw g12" style={{ padding: "12px", borderRadius: "20px" }}>
          <img className="th" src="/full/8894da374aa0da72cec886a908c3efe9.jpg" alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1">
            <span className="b">{"A backstage tour"}</span>
            <span className="mut f13">{"The light behind the stage, 14 of 20 left"}</span>
          </span>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
          </svg>
        </A>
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
