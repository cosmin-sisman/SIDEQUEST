import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqQuestDailyM.dc.html (phone, 390)
export default function SqQuestDailyM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "1108px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="rel">
        <div className="ph" style={{ height: "372px", borderRadius: "0" }}>
          <img src={media("e9575a3c5d443b1db0065f1e03603cd6.jpg")} alt="A flat white handed over the counter of a neighbourhood cafe" style={{ objectPosition: "center" }} />
        </div>
        <div className="abs" style={{ left: "0", right: "0", top: "0" }}>
          <div className="mhd" style={{  }}>
            <Link className="ib glass" href="/today" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <span className="cp lime mono" style={{ fontSize: "16px", padding: "9px 14px" }}>
              +30 XP
            </span>
          </div>
        </div>
      </div>
      <div className="rel col g16" style={{ marginTop: "-44px", background: "#100c24", borderRadius: "30px 30px 0 0", padding: "24px 24px 0" }}>
        <div className="col g8">
          <div className="rw g8">
            <span className="cp ">
              <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
              Daily
            </span>
            <span className="cp">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              Ends at midnight
            </span>
          </div>
          <h1 className="dsp f32">
            The code on the receipt
          </h1>
          <p className="mut f16 rw g6">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            Măr Café, Cotroceni
          </p>
        </div>
        <div className="rw g8">
          <span className="cp">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="13" cy="4" r="2" />
              <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
            </svg>
            12 min walk
          </span>
          <span className="cp ok">
            Open until 20:00
          </span>
        </div>
        <div className="card">
          <div className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 8h12v5a6 6 0 0 1-12 0zM17 9h2a2 2 0 0 1 0 4h-2M4 21h14" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                Buy anything at Măr Café
              </span>
              <span className="mut f13">
                Any drink or pastry counts
              </span>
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
                Find the code on your receipt
              </span>
              <span className="mut f13">
                Six characters, printed at the bottom
              </span>
            </span>
          </div>
          <div className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                Type it in
              </span>
              <span className="mut f13">
                We check it with the cafe in seconds
              </span>
            </span>
          </div>
        </div>
        <div className="card" style={{ padding: "12px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div className="rw g10">
            <div className="f1 col g2" style={{ padding: "14px 16px", borderRadius: "16px", background: "#262050" }}>
              <span className="mono lime f24">
                +30
              </span>
              <span className="mut f12">
                XP, for your level
              </span>
            </div>
            <div className="f1 col g2" style={{ padding: "14px 16px", borderRadius: "16px", background: "#262050" }}>
              <span className="mono sun f24">
                +20
              </span>
              <span className="mut f12">
                points, for the shop
              </span>
            </div>
          </div>
          <div className="col g8" style={{ padding: "4px 6px 6px" }}>
            <div className="rw jb">
              <span className="b rw g8">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffc83a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                </svg>
                Every 5th receipt is a free espresso
              </span>
              <span className="mono lime f14">
                3/5
              </span>
            </div>
            <div className="rw" style={{ gap: "5px" }}>
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
            </div>
          </div>
        </div>
        <div className="col g8">
          <div className="rw g10 f13 mut as">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v6M12 7.500v.5" />
            </svg>
            <span className="f1">
              One receipt a day. Each code works once.
            </span>
          </div>
          <div className="rw g10 f13 mut as">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v6M12 7.500v.5" />
            </svg>
            <span className="f1">
              Sponsored by Măr Café. Prizes while stock lasts.
            </span>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <Link className="ib lg" href="/map" aria-label="Show on the map">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" />
          </svg>
        </Link>
        <Link className="bt grow" href="/proof/pay">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />
          </svg>
          Enter the code
        </Link>
      </div>
    </div>
  );
}
