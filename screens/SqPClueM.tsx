import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPClueM.dc.html (phone, 390)
export default function SqPClueM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/quests/chain" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="cp">
          Step 1 of 5
        </span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <h1 className="dsp f30">
          Find this place
        </h1>
        <p className="mut f15">
          Somewhere at Aurora. The photo shows a small part of it.
        </p>
      </div>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="col g12">
          <div className="ph" style={{ height: "250px" }}>
            <img src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="A tunnel of glowing light tubes at night" style={{ objectPosition: "85% 30%" }} />
            <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6" />
                <circle cx="8.500" cy="9.500" r="1.500" />
              </svg>
              The clue
            </span>
          </div>
          <div className="card" style={{ padding: "16px" }}>
            <div className="rw jb">
              <span className="b f16">
                Getting warmer
              </span>
              <span className="mono lime f16">
                140 m
              </span>
            </div>
            <div style={{ marginTop: "10px" }}>
              <div className="pb" style={{ height: "10px", background: "#262050" }}>
                <i style={{ width: "72%", background: "#d4ff3a" }} />
              </div>
            </div>
            <div className="rw jb f12 mut" style={{ marginTop: "6px" }}>
              <span>
                Cold
              </span>
              <span>
                You are here
              </span>
              <span>
                Found
              </span>
            </div>
          </div>
          <div className="card">
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Hint 1: it glows after dark
                </span>
                <span className="mut f13">
                  Free
                </span>
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#a9a3c9" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Hint 2
                </span>
                <span className="mut f13">
                  Costs 10 points
                </span>
              </span>
              <button type="button" className="bt xs sec">
                Unlock
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <Link className="bt grow" href="/proof/nfc">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          I think I am here
        </Link>
      </div>
    </div>
  );
}
