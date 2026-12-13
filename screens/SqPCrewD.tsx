import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPCrewD.dc.html (desktop, 1440)
export default function SqPCrewD() {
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
            Polar Market passport
          </span>
          <span className="cp">
            Stall 7 of 10
          </span>
        </span>
        <Link className="ib" href="/streak" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0,760px)", gap: "32px", justifyContent: "center", alignItems: "start", padding: "48px 40px 64px" }}>
        <div className="col g16">
          <div className="ph" style={{ height: "210px" }}>
            <img src={media("3b1a27174a2569dfe126f11d11e296b3.jpg")} alt="A winter night market with string lights and snow" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
              Stall 7 of 10
            </span>
            <span className="cp lime mono" style={{ position: "absolute", right: "14px", top: "14px" }}>
              +300 XP
            </span>
            <div className="col g4" style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px" }}>
              <span className="f13" style={{ color: "#d9d4ee" }}>
                Collection quest, by Polar Market
              </span>
              <h2 className="dsp f26">
                Polar Market passport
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
                  The code is yours and changes every 30 seconds.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  Only signed-in crew can scan it, at their own stall.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  A screenshot of the code stops working after 30 seconds.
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
                  <Link className="ib" href="/streak" aria-label="Close">
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </Link>
                  <span className="cp">
                    Stall 7 of 10
                  </span>
                </div>
                <div className="px col g8" style={{ paddingTop: "18px" }}>
                  <h1 className="dsp f30">
                    Show this to the crew
                  </h1>
                  <p className="mut f15">
                    They scan it once and stamp your passport.
                  </p>
                </div>
                <div className="px" style={{ paddingTop: "20px" }}>
                  <div className="tk" style={{ padding: "22px 22px 18px" }}>
                    <div className="col ac g14">
                      <svg aria-hidden="true" width="196" height="196" viewBox="0 0 196 196">
                        <rect x="62.72" y="0.00" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="70.56" y="0.00" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="78.40" y="0.00" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="117.60" y="0.00" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="94.08" y="7.84" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="101.92" y="7.84" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="109.76" y="7.84" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="125.44" y="7.84" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="78.40" y="15.68" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="94.08" y="15.68" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="117.60" y="15.68" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="70.56" y="23.52" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="23.52" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="117.60" y="23.52" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="125.44" y="23.52" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="78.40" y="31.36" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="101.92" y="31.36" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="109.76" y="31.36" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="125.44" y="31.36" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="78.40" y="39.20" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="39.20" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="94.08" y="39.20" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="101.92" y="39.20" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="117.60" y="39.20" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="47.04" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="94.08" y="47.04" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="101.92" y="47.04" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="109.76" y="47.04" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="70.56" y="54.88" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="54.88" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="125.44" y="54.88" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="15.68" y="62.72" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="23.52" y="62.72" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="47.04" y="62.72" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="54.88" y="62.72" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="70.56" y="62.72" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="78.40" y="62.72" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="94.08" y="62.72" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="109.76" y="62.72" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="125.44" y="62.72" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="156.80" y="62.72" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="164.64" y="62.72" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="172.48" y="62.72" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="180.32" y="62.72" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="0.00" y="70.56" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="7.84" y="70.56" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="23.52" y="70.56" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="31.36" y="70.56" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="39.20" y="70.56" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="54.88" y="70.56" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="125.44" y="70.56" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="172.48" y="70.56" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="0.00" y="78.40" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="23.52" y="78.40" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="54.88" y="78.40" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="62.72" y="78.40" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="101.92" y="78.40" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="117.60" y="78.40" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="141.12" y="78.40" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="164.64" y="78.40" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="172.48" y="78.40" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="180.32" y="78.40" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="188.16" y="78.40" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="23.52" y="86.24" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="54.88" y="86.24" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="70.56" y="86.24" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="86.24" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="94.08" y="86.24" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="101.92" y="86.24" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="117.60" y="86.24" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="141.12" y="86.24" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="164.64" y="86.24" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="180.32" y="86.24" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="188.16" y="86.24" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="15.68" y="94.08" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="23.52" y="94.08" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="78.40" y="94.08" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="94.08" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="125.44" y="94.08" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="141.12" y="94.08" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="148.96" y="94.08" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="156.80" y="94.08" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="0.00" y="101.92" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="15.68" y="101.92" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="23.52" y="101.92" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="31.36" y="101.92" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="47.04" y="101.92" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="54.88" y="101.92" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="62.72" y="101.92" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="78.40" y="101.92" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="94.08" y="101.92" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="109.76" y="101.92" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="172.48" y="101.92" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="0.00" y="109.76" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="7.84" y="109.76" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="23.52" y="109.76" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="54.88" y="109.76" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="78.40" y="109.76" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="101.92" y="109.76" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="133.28" y="109.76" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="148.96" y="109.76" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="156.80" y="109.76" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="172.48" y="109.76" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="180.32" y="109.76" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="7.84" y="117.60" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="15.68" y="117.60" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="39.20" y="117.60" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="54.88" y="117.60" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="70.56" y="117.60" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="117.60" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="101.92" y="117.60" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="109.76" y="117.60" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="117.60" y="117.60" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="125.44" y="117.60" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="133.28" y="117.60" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="141.12" y="117.60" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="148.96" y="117.60" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="15.68" y="125.44" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="23.52" y="125.44" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="94.08" y="125.44" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="117.60" y="125.44" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="125.44" y="125.44" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="133.28" y="125.44" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="141.12" y="125.44" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="164.64" y="125.44" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="70.56" y="133.28" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="78.40" y="133.28" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="133.28" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="141.12" y="133.28" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="148.96" y="133.28" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="164.64" y="133.28" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="172.48" y="133.28" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="188.16" y="133.28" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="70.56" y="141.12" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="141.12" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="101.92" y="141.12" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="133.28" y="141.12" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="148.96" y="141.12" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="156.80" y="141.12" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="164.64" y="141.12" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="180.32" y="141.12" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="148.96" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="101.92" y="148.96" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="117.60" y="148.96" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="125.44" y="148.96" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="148.96" y="148.96" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="156.80" y="148.96" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="172.48" y="148.96" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="180.32" y="148.96" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="188.16" y="148.96" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="70.56" y="156.80" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="78.40" y="156.80" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="156.80" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="94.08" y="156.80" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="101.92" y="156.80" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="117.60" y="156.80" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="125.44" y="156.80" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="133.28" y="156.80" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="141.12" y="156.80" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="148.96" y="156.80" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="188.16" y="156.80" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="62.72" y="164.64" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="70.56" y="164.64" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="78.40" y="164.64" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="164.64" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="94.08" y="164.64" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="101.92" y="164.64" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="188.16" y="164.64" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="62.72" y="172.48" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="70.56" y="172.48" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="78.40" y="172.48" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="172.48" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="101.92" y="172.48" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="109.76" y="172.48" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="117.60" y="172.48" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="125.44" y="172.48" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="148.96" y="172.48" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="172.48" y="172.48" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="180.32" y="172.48" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="188.16" y="172.48" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="70.56" y="180.32" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="180.32" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="109.76" y="180.32" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="117.60" y="180.32" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="133.28" y="180.32" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="141.12" y="180.32" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="148.96" y="180.32" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="164.64" y="180.32" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="172.48" y="180.32" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="62.72" y="188.16" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="70.56" y="188.16" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="86.24" y="188.16" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="109.76" y="188.16" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="117.60" y="188.16" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="125.44" y="188.16" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="164.64" y="188.16" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="172.48" y="188.16" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="180.32" y="188.16" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="188.16" y="188.16" width="8.14" height="8.14" fill="#100c24" />
                        <rect x="0.0" y="0.0" width="54.879999999999995" height="54.879999999999995" fill="#100c24" />
                        <rect x="7.84" y="7.84" width="39.2" height="39.2" fill="#f7f3ea" />
                        <rect x="15.68" y="15.68" width="23.52" height="23.52" fill="#100c24" />
                        <rect x="141.12" y="0.0" width="54.879999999999995" height="54.879999999999995" fill="#100c24" />
                        <rect x="148.96" y="7.84" width="39.2" height="39.2" fill="#f7f3ea" />
                        <rect x="156.8" y="15.68" width="23.52" height="23.52" fill="#100c24" />
                        <rect x="0.0" y="141.12" width="54.879999999999995" height="54.879999999999995" fill="#100c24" />
                        <rect x="7.84" y="148.96" width="39.2" height="39.2" fill="#f7f3ea" />
                        <rect x="15.68" y="156.8" width="23.52" height="23.52" fill="#100c24" />
                      </svg>
                      <span className="mono f24">
                        ANA-4K7P
                      </span>
                    </div>
                    <div className="dotl" style={{ margin: "16px -22px 14px" }} />
                    <div className="rw jb">
                      <span className="col">
                        <span className="f12 sb" style={{ opacity: ".6" }}>
                          For
                        </span>
                        <span className="b">
                          Stall 7, Polar Market
                        </span>
                      </span>
                      <span className="col ae">
                        <span className="f12 sb" style={{ opacity: ".6" }}>
                          New code in
                        </span>
                        <span className="mono f16">
                          0:22
                        </span>
                      </span>
                    </div>
                  </div>
                  <p className="mut f13 tc" style={{ marginTop: "14px" }}>
                    Screen brightness is turned up while this is open.
                  </p>
                </div>
                <div className="mfoot">
                  <Link className="bt grow sec" href="/outcome/success">
                    Done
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
              Show this to the crew
            </h1>
            <p className="mut f16">
              The crew scans the code from your phone screen at the stall.
            </p>
            <div className="rw g16">
              <div className="card cream" style={{ padding: "12px", borderRadius: "20px" }}>
                <svg aria-hidden="true" width="124" height="124" viewBox="0 0 124 124">
                  <rect x="39.68" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="0.00" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="4.96" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="9.92" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="14.88" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="19.84" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="24.80" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="29.76" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="34.72" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="34.72" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="34.72" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="39.68" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="19.84" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="44.64" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="49.60" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="54.56" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="59.52" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="19.84" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="29.76" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="64.48" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="0.00" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="69.44" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="4.96" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="24.80" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="34.72" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="74.40" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="9.92" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="14.88" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="79.36" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="84.32" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="89.28" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="99.20" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="94.24" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="99.20" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="59.52" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="104.16" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="49.60" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="64.48" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="114.08" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="119.04" y="109.12" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="84.32" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="89.28" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="94.24" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="114.08" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="39.68" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="44.64" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="54.56" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="69.44" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="74.40" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="79.36" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="104.16" y="119.04" width="5.26" height="5.26" fill="#100c24" />
                  <rect x="109.12" y="119.04" width="5.26" height="5.26" fill="#100c24" />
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
