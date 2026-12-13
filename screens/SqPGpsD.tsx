import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPGpsD.dc.html (desktop, 1440)
export default function SqPGpsD() {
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
            Something new on your way
          </span>
          <span className="cp">
            Step 1 of 2
          </span>
        </span>
        <Link className="ib" href="/quests/daily" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0,760px)", gap: "32px", justifyContent: "center", alignItems: "start", padding: "48px 40px 64px" }}>
        <div className="col g16">
          <div className="ph" style={{ height: "210px" }}>
            <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
              Step 1 of 2
            </span>
            <span className="cp lime mono" style={{ position: "absolute", right: "14px", top: "14px" }}>
              +50 XP
            </span>
            <div className="col g4" style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px" }}>
              <span className="f13" style={{ color: "#d9d4ee" }}>
                Daily quest
              </span>
              <h2 className="dsp f26">
                Something new on your way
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
                  You need 2 minutes inside a 60 m circle around the wall.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  Arriving faster than a car could drive resets the timer.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  Mock locations and emulators are rejected.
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
              <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
                <div className="mhd" style={{  }}>
                  <Link className="ib" href="/quests/daily" aria-label="Close">
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </Link>
                  <span className="cp">
                    Step 1 of 2
                  </span>
                </div>
                <div className="px col g8" style={{ paddingTop: "18px" }}>
                  <h1 className="dsp f30">
                    Stay near the mural
                  </h1>
                  <p className="mut f15">
                    The Blue Heron, Strada Lirei
                  </p>
                </div>
                <div className="px" style={{ paddingTop: "20px" }}>
                  <div className="col g12">
                    <div className="rel hid" style={{ height: "300px", borderRadius: "26px" }}>
                      <svg aria-hidden="true" viewBox="0 0 342 300" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
                        <rect width="342" height="300" fill="#151031" />
                        <path d="M212 0 C239 54 335 48 342 102 L342 0 Z" fill="#1a2552" />
                        <path d="M-10 90 C103 78 171 150 352 138" stroke="#221c47" strokeWidth="10" fill="none" />
                        <path d="M123 -10 C137 120 103 210 144 310" stroke="#221c47" strokeWidth="8" fill="none" />
                        <path d="M-10 234 C137 210 239 270 352 222" stroke="#1d1840" strokeWidth="6" fill="none" />
                        <path d="M253 90 C239 165 274 240 246 310" stroke="#1d1840" strokeWidth="6" fill="none" />
                      </svg>
                      <span style={{ position: "absolute", left: "50%", top: "50%", width: "200px", height: "200px", margin: "-100px 0 0 -100px", borderRadius: "999px", background: "rgba(212,255,58,.14)", border: "2px dashed #d4ff3a" }} />
                      <span style={{ position: "absolute", left: "50%", top: "50%", width: "54px", height: "54px", margin: "-27px 0 0 -27px" }}>
                        <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="" style={{ width: "54px", height: "54px", borderRadius: "99px", objectFit: "cover", border: "3px solid #d4ff3a", boxSizing: "border-box" }} />
                      </span>
                      <span aria-hidden="true" style={{ position: "absolute", left: "60%", top: "63%", width: "14px", height: "14px", margin: "-7px 0 0 -7px", borderRadius: "99px", background: "#4cd3ff", boxShadow: "0 0 0 5px rgba(76,211,255,.22), 0 0 0 3px #100c24" }} />
                      <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="8" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                        Accuracy 6 m
                      </span>
                      <span className="cp glass" style={{ position: "absolute", right: "12px", top: "12px" }}>
                        18 m from the wall
                      </span>
                    </div>
                    <div className="card" style={{ padding: "16px" }}>
                      <div className="rw g16">
                        <span className="rel" style={{ width: "84px", height: "84px", display: "block", flexShrink: "0" }}>
                          <svg aria-hidden="true" width="84" height="84">
                            <circle cx="42.0" cy="42.0" r="37.5" fill="none" stroke="#262050" strokeWidth="9" />
                            <circle cx="42.0" cy="42.0" r="37.5" fill="none" stroke="#d4ff3a" strokeWidth="9" strokeLinecap="round" strokeDasharray="141.4 235.6" transform="rotate(-90 42.0 42.0)" />
                          </svg>
                          <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                            <span className="mono f20">
                              1:12
                            </span>
                          </span>
                        </span>
                        <div className="col f1 g4">
                          <span className="b f17">
                            You are inside the zone
                          </span>
                          <span className="mut f14">
                            Stay for 48 more seconds. Have a look at the wall while you wait.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mfoot">
                  <Link className="bt grow off" href="/proof/photo">
                    48 seconds to go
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
              Stay near the mural
            </h1>
            <p className="mut f16">
              This step checks where your phone is. Take it with you to Strada Lirei.
            </p>
            <div className="rw g16">
              <div className="card cream" style={{ padding: "12px", borderRadius: "20px" }}>
                <svg aria-hidden="true" width="124" height="124" viewBox="0 0 124 124">
                  <rect x="39.68" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="34.72" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="19.84" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="19.84" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="19.84" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="19.84" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="119.04" width="5.26" height="5.26" fill="#100c24" />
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
