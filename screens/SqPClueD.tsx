import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPClueD.dc.html (desktop, 1440)
export default function SqPClueD() {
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
            The light behind the stage
          </span>
          <span className="cp">
            Step 1 of 5
          </span>
        </span>
        <Link className="ib" href="/quests/chain" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0,760px)", gap: "32px", justifyContent: "center", alignItems: "start", padding: "48px 40px 64px" }}>
        <div className="col g16">
          <div className="ph" style={{ height: "210px" }}>
            <img src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="A tunnel of glowing light tubes at night" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
              Step 1 of 5
            </span>
            <span className="cp lime mono" style={{ position: "absolute", right: "14px", top: "14px" }}>
              +300 XP
            </span>
            <div className="col g4" style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px" }}>
              <span className="f13" style={{ color: "#d9d4ee" }}>
                Chain quest, by Lumen
              </span>
              <h2 className="dsp f26">
                The light behind the stage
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
                  You find it when you stand within 25 m of the spot.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  Hints are optional. The second one costs 10 points.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  The clue photo is different for every fan.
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
              Find this place
            </h1>
            <p className="mut f16">
              The clue follows you around the festival, so it lives on your phone.
            </p>
            <div className="rw g16">
              <div className="card cream" style={{ padding: "12px", borderRadius: "20px" }}>
                <svg aria-hidden="true" width="124" height="124" viewBox="0 0 124 124">
                  <rect x="44.64" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="34.72" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="34.72" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="34.72" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="34.72" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="19.84" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="19.84" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="19.84" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="19.84" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="119.04" width="5.26" height="5.26" fill="#100c24" />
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
