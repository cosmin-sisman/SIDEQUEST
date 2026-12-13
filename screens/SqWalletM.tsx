import Link from "next/link";
import { media } from "@/lib/media";
import { FanTabBar } from "@/components/shell/FanTabBar";

// Design: design-ref/SqWalletM.dc.html (phone, 390)
export default function SqWalletM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "1287px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f36">
            Rewards
          </h1>
          <Link className="ib" href="/history" aria-label="History">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12a8 8 0 1 0 2.500-5.800L4 8M4 4v4h4M12 8v4l3 2" />
            </svg>
          </Link>
        </div>
      </div>
      <div className="px col g14" style={{ paddingTop: "16px" }}>
        <div className="card lime rw g16" style={{ padding: "18px" }}>
          <span className="col f1 g2">
            <span className="f13 sb">
              Points to spend
            </span>
            <span className="mono f44" style={{ lineHeight: "1" }}>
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
        <div className="sg full">
          <span className="on">
            Prizes
          </span>
          <span className="">
            Used
          </span>
          <span className="">
            Expired
          </span>
        </div>
        <Link className="card hid col" href="/rewards/ticket">
          <div className="ph" style={{ height: "150px", borderRadius: "0" }}>
            <img src={media("e9575a3c5d443b1db0065f1e03603cd6.jpg")} alt="A flat white handed over the counter of a neighbourhood cafe" style={{ objectPosition: "center" }} />
            <span className="cp busy" style={{ position: "absolute", left: "12px", top: "12px", background: "rgba(16,12,36,.78)" }}>
              Expires tomorrow, 20:00
            </span>
          </div>
          <span className="rw g12" style={{ padding: "14px 16px" }}>
            <span className="col f1">
              <span className="dsp f20">
                A free espresso
              </span>
              <span className="mut f13">
                Măr Café, Cotroceni
              </span>
            </span>
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
              </svg>
            </span>
          </span>
        </Link>
        <Link className="card hid col" href="/rewards/ticket">
          <div className="ph" style={{ height: "150px", borderRadius: "0" }}>
            <img src={media("2fbc80903338b6710bf74943e92a5fc0.jpg")} alt="A slim drink can with a wavy pattern" style={{ objectPosition: "center" }} />
            <span className="cp ok" style={{ position: "absolute", left: "12px", top: "12px", background: "rgba(16,12,36,.78)" }}>
              Held for you for 28 minutes
            </span>
          </div>
          <span className="rw g12" style={{ padding: "14px 16px" }}>
            <span className="col f1">
              <span className="dsp f20">
                A collectible Brisa can
              </span>
              <span className="mut f13">
                Brisa stand at Aurora
              </span>
            </span>
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
              </svg>
            </span>
          </span>
        </Link>
        <Link className="card hid col" href="/rewards/ticket">
          <div className="ph" style={{ height: "150px", borderRadius: "0" }}>
            <img src={media("738bb30b300657fb58335e4b67117671.jpg")} alt="A plain black t-shirt, folded" style={{ objectPosition: "center" }} />
            <span className="cp ok" style={{ position: "absolute", left: "12px", top: "12px", background: "rgba(16,12,36,.78)" }}>
              Valid for 14 days
            </span>
          </div>
          <span className="rw g12" style={{ padding: "14px 16px" }}>
            <span className="col f1">
              <span className="dsp f20">
                15% off at Nord
              </span>
              <span className="mut f13">
                Any Nord shop, or online
              </span>
            </span>
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
              </svg>
            </span>
          </span>
        </Link>
        <div className="rw jb" style={{ alignItems: "flex-end" }}>
          <div className="col g2">
            <h2 className="dsp f22">
              Almost yours
            </h2>
          </div>
        </div>
        <Link className="card dash rw g12" href="/quests/chain" style={{ padding: "12px", borderRadius: "20px" }}>
          <img className="th" src={media("e41a2f1003915d09d5e4fbff5794078d.jpg")} alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1">
            <span className="b">
              Front-of-stage access
            </span>
            <span className="mut f13">
              Finish Road to Aurora, 2 steps to go
            </span>
          </span>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
          </svg>
        </Link>
        <Link className="card dash rw g12" href="/quests/chain" style={{ padding: "12px", borderRadius: "20px" }}>
          <img className="th" src={media("8894da374aa0da72cec886a908c3efe9.jpg")} alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1">
            <span className="b">
              A backstage tour
            </span>
            <span className="mut f13">
              The light behind the stage, 14 of 20 left
            </span>
          </span>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
          </svg>
        </Link>
      </div>
      <FanTabBar active="Rewards" />
    </div>
  );
}
