import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqConnectD.dc.html (desktop, 1440)
export default function SqConnectD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "921px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="fsh" style={{ minHeight: "900px" }}>
        <div className="ph" style={{ borderRadius: "0", minHeight: "900px", height: "100%" }}>
          <img src={media("3f207a4573c13206b694f21cd8385e95.jpg")} alt="Someone listening on headphones on a park bench" style={{ objectPosition: "center" }} />
          <div className="scr full" />
          <div className="abs" style={{ left: "56px", top: "48px" }}>
            <span className="rw g10">
              <span className="it" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#d4ff3a" }}>
                <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                </svg>
              </span>
              <span className="dsp" style={{ fontSize: "22px", color: "#f7f3ea" }}>
                sidequest
              </span>
            </span>
          </div>
          <div className="abs col g16" style={{ left: "56px", right: "56px", bottom: "56px" }}>
            <h1 className="dsp f64" style={{ maxWidth: "560px" }}>
              Less tapping, more doing.
            </h1>
            <p className="f20" style={{ maxWidth: "480px", color: "#d9d4ee" }}>
              Connected accounts prove quests for you in the background.
            </p>
          </div>
        </div>
        <div className="fpane">
          <div className="fbox" style={{ maxWidth: "520px" }}>
            <div className="rw g14">
              <Link className="ib" href="/tastes" aria-label="Back">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </Link>
              <div className="f1">
                <div className="rw" style={{ gap: "5px" }}>
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                </div>
              </div>
              <span className="mut f13 sb">
                3 of 4
              </span>
            </div>
            <div className="col g8" style={{ marginTop: "24px" }}>
              <h1 className="dsp f44">
                Connect what you already use
              </h1>
              <p className="mut f16">
                Optional. Each one unlocks more ways to prove a quest.
              </p>
            </div>
            <div className="col g10" style={{ marginTop: "20px" }}>
              <div className="card p col g12">
                <div className="rw g14">
                  <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#8c6bff", color: "#100c24" }}>
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18V5l11-2v13" />
                      <circle cx="6" cy="18" r="3" />
                      <circle cx="17" cy="16" r="3" />
                    </svg>
                  </span>
                  <div className="col f1">
                    <span className="b f16">
                      Music streaming
                    </span>
                    <span className="mut f13">
                      Quests around the artists you play
                    </span>
                  </div>
                  <span className="cp lime">
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    Connected
                  </span>
                </div>
                <div className="rw g6 wr">
                  <span className="cp sm line">
                    Listening proofs
                  </span>
                  <span className="cp sm line">
                    Playlist quests
                  </span>
                </div>
              </div>
              <div className="card p col g12">
                <div className="rw g14">
                  <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#4cd3ff", color: "#100c24" }}>
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="13" cy="4" r="2" />
                      <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                    </svg>
                  </span>
                  <div className="col f1">
                    <span className="b f16">
                      Activity tracker
                    </span>
                    <span className="mut f13">
                      Count your runs and walks
                    </span>
                  </div>
                  <button type="button" className="bt sm sec">
                    Connect
                  </button>
                </div>
                <div className="rw g6 wr">
                  <span className="cp sm line">
                    Movement proofs
                  </span>
                  <span className="cp sm line">
                    10 km with Nord
                  </span>
                </div>
              </div>
              <div className="card p col g12">
                <div className="rw g14">
                  <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#ffc83a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8a2 2 0 0 0 0 4v5h18v-5a2 2 0 0 1 0-4V5H3zM14 5v12" />
                    </svg>
                  </span>
                  <div className="col f1">
                    <span className="b f16">
                      Ticket account
                    </span>
                    <span className="mut f13">
                      Link the tickets you already bought
                    </span>
                  </div>
                  <button type="button" className="bt sm sec">
                    Connect
                  </button>
                </div>
                <div className="rw g6 wr">
                  <span className="cp sm line">
                    Ticket scan
                  </span>
                  <span className="cp sm line">
                    Road to Aurora
                  </span>
                </div>
              </div>
              <div className="card p col g12">
                <div className="rw g14">
                  <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#ff5b3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18v12H3zM3 10h18M7 15h4" />
                    </svg>
                  </span>
                  <div className="col f1">
                    <span className="b f16">
                      Partner payments
                    </span>
                    <span className="mut f13">
                      Receipts from partner cafes and shops
                    </span>
                  </div>
                  <button type="button" className="bt sm sec">
                    Connect
                  </button>
                </div>
                <div className="rw g6 wr">
                  <span className="cp sm line">
                    Receipt proofs
                  </span>
                  <span className="cp sm line">
                    The code on the receipt
                  </span>
                </div>
              </div>
            </div>
            <div className="col g12" style={{ marginTop: "26px" }}>
              <Link className="bt full" href="/permissions">
                Continue
              </Link>
              <Link className="tc sb f15" href="/permissions">
                Skip for now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
