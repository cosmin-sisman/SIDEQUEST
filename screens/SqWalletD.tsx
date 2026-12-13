import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqWalletD.dc.html (desktop, 1440)
export default function SqWalletD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Rewards" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <div className="col f1">
              <h1 className="dsp f32">
                Rewards
              </h1>
              <span className="mut f14">
                Prizes you won and points you can spend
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
                <div className="rw jb">
                  <div className="sg">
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
                  <span className="mut f14">
                    3 prizes ready to use
                  </span>
                </div>
                <div className="gr c3" style={{ gap: "16px" }}>
                  <Link className="card hid col" href="/rewards/ticket">
                    <div className="ph" style={{ height: "180px", borderRadius: "0" }}>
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
                    <div className="ph" style={{ height: "180px", borderRadius: "0" }}>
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
                    <div className="ph" style={{ height: "180px", borderRadius: "0" }}>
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
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">
                        Almost yours
                      </h2>
                      <span className="mut f13">
                        Prizes waiting at the end of quests you already started.
                      </span>
                    </div>
                  </div>
                  <div className="gr c2">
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
                <div className="card" style={{ padding: "16px 18px" }}>
                  <div className="rw jb">
                    <span className="b f16">
                      Lately
                    </span>
                    <Link className="sb f14 lime rw g4" href="/history">
                      History
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                  <div className="rw jb f14" style={{ paddingTop: "12px" }}>
                    <span className="col">
                      <span className="sb">
                        Mural photo approved
                      </span>
                      <span className="mut f12">
                        today
                      </span>
                    </span>
                    <span className="mono lime">
                      +30
                    </span>
                  </div>
                  <div className="rw jb f14" style={{ paddingTop: "12px" }}>
                    <span className="col">
                      <span className="sb">
                        Brisa can claimed
                      </span>
                      <span className="mut f12">
                        today
                      </span>
                    </span>
                    <span className="mono coral">
                      -250
                    </span>
                  </div>
                  <div className="rw jb f14" style={{ paddingTop: "12px" }}>
                    <span className="col">
                      <span className="sb">
                        10 km with Nord
                      </span>
                      <span className="mut f12">
                        Wednesday
                      </span>
                    </span>
                    <span className="mono lime">
                      +80
                    </span>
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
