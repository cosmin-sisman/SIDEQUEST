import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPMeetD.dc.html (desktop, 1440)
export default function SqPMeetD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ftop">
        <Link href="/today">
          <span className="rw g10">
            <span className="it" style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#d4ff3a" }}>
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
              </svg>
            </span>
            <span className="dsp" style={{ fontSize: "20px", color: "#f7f3ea" }}>
              sidequest
            </span>
          </span>
        </Link>
        <span className="rw g12">
          <span className="b f16">
            Bring a friend for coffee
          </span>
          <span className="cp">
            Step 2 of 2
          </span>
        </span>
        <Link className="ib" href="/today" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0,760px)", gap: "32px", justifyContent: "center", alignItems: "start", padding: "48px 40px 64px" }}>
        <div className="col g16">
          <div className="ph" style={{ height: "210px" }}>
            <img src={media("b64e5fd53015bf683f4a55f0914b254b.jpg")} alt="Four friends in front of a light installation" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
              Step 2 of 2
            </span>
            <span className="cp lime mono" style={{ position: "absolute", right: "14px", top: "14px" }}>
              +150 XP
            </span>
            <div className="col g4" style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px" }}>
              <span className="f13" style={{ color: "#d9d4ee" }}>
                Weekly quest, by Măr Café
              </span>
              <h2 className="dsp f26">
                Bring a friend for coffee
              </h2>
            </div>
          </div>
          <div className="card" style={{ padding: "18px" }}>
            <span className="b f16">
              What counts
            </span>
            <div className="col g10" style={{ marginTop: "12px" }}>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  Both of you scan the other within 2 minutes.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  The phones have to be within 10 m, at the cafe.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  The same pair counts once a week.
                </span>
              </div>
            </div>
          </div>
          <div className="card" style={{ padding: "12px 14px" }}>
            <Link className="rw g12" href="/help">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 1-1 1.700M12 17v.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Something not working?
                </span>
                <span className="mut f13">
                  See other ways to prove this step
                </span>
              </span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
        <div className="modal rw g32" style={{ alignItems: "center" }}>
          <div className="phn" style={{ width: "213px", height: "440px", borderRadius: "31px" }}>
            <div style={{ width: "390px", height: "844px", transform: "scale(0.5)", transformOrigin: "0 0", overflow: "hidden", borderRadius: "0px" }}>
              <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
                <div className="mhd" style={{  }}>
                  <Link className="ib" href="/today" aria-label="Close">
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </Link>
                  <span className="cp">
                    Step 2 of 2
                  </span>
                </div>
                <div className="px col g8" style={{ paddingTop: "18px" }}>
                  <h1 className="dsp f30">
                    Scan each other
                  </h1>
                  <p className="mut f15">
                    Both phones, at Măr Café, at the same time.
                  </p>
                </div>
                <div className="px" style={{ paddingTop: "20px" }}>
                  <div className="col g14">
                    <div className="rw jc g12" style={{ margin: "4px 0" }}>
                      <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#d4ff3a", fontSize: "23px" }}>
                        A
                      </span>
                      <span className="rw g4">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#3a3368", display: "block" }} />
                      </span>
                      <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#4cd3ff", fontSize: "23px" }}>
                        I
                      </span>
                    </div>
                    <div className="card cream col ac g8" style={{ padding: "16px", borderRadius: "24px" }}>
                      <svg aria-hidden="true" width="150" height="150" viewBox="0 0 150 150">
                        <rect x="54.00" y="0.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="0.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="0.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="0.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="96.00" y="0.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="54.00" y="6.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="66.00" y="6.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="6.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="6.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="6.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="96.00" y="6.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="12.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="60.00" y="12.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="66.00" y="12.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="12.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="12.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="12.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="60.00" y="18.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="66.00" y="18.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="18.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="18.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="18.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="96.00" y="18.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="54.00" y="24.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="60.00" y="24.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="24.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="24.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="24.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="96.00" y="24.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="30.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="54.00" y="30.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="30.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="30.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="36.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="36.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="36.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="36.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="36.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="60.00" y="42.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="42.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="96.00" y="42.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="18.00" y="48.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="30.00" y="48.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="48.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="54.00" y="48.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="48.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="48.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="48.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="96.00" y="48.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="108.00" y="48.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="114.00" y="48.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="120.00" y="48.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="138.00" y="48.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="144.00" y="48.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="12.00" y="54.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="30.00" y="54.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="54.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="54.00" y="54.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="54.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="54.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="108.00" y="54.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="114.00" y="54.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="120.00" y="54.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="126.00" y="54.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="132.00" y="54.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="138.00" y="54.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="144.00" y="54.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="0.00" y="60.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="6.00" y="60.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="30.00" y="60.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="60.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="60.00" y="60.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="60.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="60.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="60.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="96.00" y="60.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="102.00" y="60.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="108.00" y="60.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="126.00" y="60.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="138.00" y="60.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="12.00" y="66.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="30.00" y="66.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="36.00" y="66.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="42.00" y="66.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="66.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="60.00" y="66.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="66.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="66.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="120.00" y="66.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="132.00" y="66.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="144.00" y="66.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="0.00" y="72.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="6.00" y="72.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="12.00" y="72.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="24.00" y="72.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="30.00" y="72.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="36.00" y="72.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="42.00" y="72.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="72.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="72.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="72.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="114.00" y="72.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="132.00" y="72.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="12.00" y="78.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="18.00" y="78.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="24.00" y="78.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="60.00" y="78.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="66.00" y="78.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="78.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="78.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="96.00" y="78.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="102.00" y="78.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="114.00" y="78.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="126.00" y="78.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="6.00" y="84.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="12.00" y="84.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="18.00" y="84.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="30.00" y="84.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="36.00" y="84.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="42.00" y="84.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="84.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="54.00" y="84.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="84.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="96.00" y="84.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="108.00" y="84.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="120.00" y="84.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="0.00" y="90.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="36.00" y="90.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="90.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="60.00" y="90.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="90.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="90.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="90.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="96.00" y="90.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="102.00" y="90.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="126.00" y="90.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="0.00" y="96.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="24.00" y="96.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="30.00" y="96.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="60.00" y="96.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="96.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="96.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="102.00" y="96.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="120.00" y="96.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="132.00" y="96.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="138.00" y="96.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="144.00" y="96.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="102.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="54.00" y="102.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="66.00" y="102.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="102.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="102.00" y="102.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="108.00" y="102.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="66.00" y="108.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="108.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="108.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="114.00" y="108.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="114.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="54.00" y="114.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="114.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="114.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="114.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="96.00" y="114.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="102.00" y="114.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="108.00" y="114.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="120.00" y="114.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="132.00" y="114.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="138.00" y="114.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="120.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="54.00" y="120.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="60.00" y="120.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="66.00" y="120.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="120.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="96.00" y="120.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="108.00" y="120.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="126.00" y="120.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="144.00" y="120.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="54.00" y="126.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="60.00" y="126.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="126.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="96.00" y="126.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="102.00" y="126.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="108.00" y="126.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="126.00" y="126.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="132.00" y="126.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="144.00" y="126.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="132.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="54.00" y="132.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="78.00" y="132.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="132.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="90.00" y="132.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="102.00" y="132.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="132.00" y="132.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="60.00" y="138.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="66.00" y="138.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="138.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="138.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="114.00" y="138.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="126.00" y="138.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="48.00" y="144.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="60.00" y="144.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="66.00" y="144.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="72.00" y="144.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="84.00" y="144.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="108.00" y="144.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="126.00" y="144.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="138.00" y="144.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="144.00" y="144.00" width="6.30" height="6.30" fill="#100c24" />
                        <rect x="0.0" y="0.0" width="42.0" height="42.0" fill="#100c24" />
                        <rect x="6.0" y="6.0" width="30.0" height="30.0" fill="#f7f3ea" />
                        <rect x="12.0" y="12.0" width="18.0" height="18.0" fill="#100c24" />
                        <rect x="108.0" y="0.0" width="42.0" height="42.0" fill="#100c24" />
                        <rect x="114.0" y="6.0" width="30.0" height="30.0" fill="#f7f3ea" />
                        <rect x="120.0" y="12.0" width="18.0" height="18.0" fill="#100c24" />
                        <rect x="0.0" y="108.0" width="42.0" height="42.0" fill="#100c24" />
                        <rect x="6.0" y="114.0" width="30.0" height="30.0" fill="#f7f3ea" />
                        <rect x="12.0" y="120.0" width="18.0" height="18.0" fill="#100c24" />
                      </svg>
                      <span className="b f14">
                        Ioana scans this
                      </span>
                    </div>
                    <div className="card">
                      <div className="lr">
                        <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <span className="col f1">
                          <span className="b">
                            You scanned Ioana
                          </span>
                          <span className="mut f13">
                            At 17:42, 3 m apart
                          </span>
                        </span>
                      </div>
                      <div className="lr">
                        <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" />
                          </svg>
                        </span>
                        <span className="col f1">
                          <span className="b">
                            Waiting for Ioana to scan you
                          </span>
                          <span className="mut f13">
                            She has 2 minutes
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mfoot">
                  <button type="button" className="bt grow sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
                    </svg>
                    Scan her code again
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col g16 f1">
            <span className="cp sky">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 3h10v18H7zM11 18h2" />
              </svg>
              Continues on your phone
            </span>
            <h1 className="dsp f36">
              Scan each other
            </h1>
            <p className="mut f16">
              Meeting someone needs both phones in the same place.
            </p>
            <div className="rw g16">
              <div className="card cream" style={{ padding: "12px", borderRadius: "20px" }}>
                <svg aria-hidden="true" width="124" height="124" viewBox="0 0 124 124">
                  <rect x="44.64" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="34.72" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="34.72" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="34.72" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="19.84" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="19.84" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="19.84" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.0" y="0.0" width="34.72" height="34.72" fill="#100c24" />
                  <rect x="4.96" y="4.96" width="24.8" height="24.8" fill="#f7f3ea" />
                  <rect x="9.92" y="9.92" width="14.879999999999999" height="14.879999999999999" fill="#100c24" />
                  <rect x="89.28" y="0.0" width="34.72" height="34.72" fill="#100c24" />
                  <rect x="94.24" y="4.96" width="24.8" height="24.8" fill="#f7f3ea" />
                  <rect x="99.2" y="9.92" width="14.879999999999999" height="14.879999999999999" fill="#100c24" />
                  <rect x="0.0" y="89.28" width="34.72" height="34.72" fill="#100c24" />
                  <rect x="4.96" y="94.24" width="24.8" height="24.8" fill="#f7f3ea" />
                  <rect x="9.92" y="99.2" width="14.879999999999999" height="14.879999999999999" fill="#100c24" />
                </svg>
              </div>
              <div className="col g6 f1">
                <span className="b">
                  Scan to open this step
                </span>
                <span className="mut f13">
                  Or open sidequest on your phone. This step is already waiting on the Today tab.
                </span>
              </div>
            </div>
            <div className="card rw g12" style={{ padding: "12px 16px", borderRadius: "16px" }}>
              <span className="live" />
              <span className="sb f14 f1">
                Waiting for your phone
              </span>
              <span className="mut f13">
                This page updates by itself
              </span>
            </div>
            <div>
              <button type="button" className="bt sec md">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 3L3 10l7 3 3 7zM10 13l5-5" />
                </svg>
                Send the link to my phone
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
