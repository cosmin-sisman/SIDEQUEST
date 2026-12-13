import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqKSignInD.dc.html (desktop, 1440)
export default function SqKSignInD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="fsh" style={{ minHeight: "900px" }}>
        <div className="ph" style={{ borderRadius: "0", minHeight: "900px", height: "100%" }}>
          <img src={media("b82bf6932c9405188e46d604117de882.jpg")} alt="A tray of street food passed over a counter" style={{ objectPosition: "center" }} />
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
              Crew at Aurora
            </h1>
            <p className="f20" style={{ maxWidth: "480px", color: "#d9d4ee" }}>
              Scan a fan, hand over the prize, keep the queue moving.
            </p>
          </div>
        </div>
        <div className="fpane">
          <div className="fbox">
            <div className="col g8">
              <h1 className="dsp f44">
                Start your shift
              </h1>
              <p className="mut f16">
                Type the code of your stand and your own PIN.
              </p>
            </div>
            <div className="col g14" style={{ marginTop: "24px" }}>
              <div className="fld">
                <span className="lab">
                  Stand code
                </span>
                <div className="inp on">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
                  </svg>
                  <span className="f1">
                    BRISA-02
                  </span>
                </div>
                <span className="f12 mut">
                  Brisa stand, next to the Small Stage
                </span>
              </div>
              <div className="fld">
                <span className="lab">
                  Your PIN
                </span>
                <div className="rw g8 jc">
                  <span className="otp mono" style={{ width: "72px" }}>
                    4
                  </span>
                  <span className="otp mono" style={{ width: "72px" }}>
                    8
                  </span>
                  <span className="otp mono" style={{ width: "72px" }}>
                    2
                  </span>
                  <span className="otp mono" style={{ width: "72px" }}>
                    1
                  </span>
                </div>
              </div>
            </div>
            <div className="card rw g12" style={{ padding: "12px 14px", marginTop: "20px" }}>
              <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#ffc83a", fontSize: "16px" }}>
                T
              </span>
              <span className="col f1">
                <span className="b">
                  Tudor, crew
                </span>
                <span className="mut f13">
                  Shift 18:00 to 02:00
                </span>
              </span>
              <span className="cp sm ok">
                Can scan and hand out
              </span>
            </div>
            <div style={{ marginTop: "26px" }}>
              <Link className="bt full" href="/crew/scan">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
                </svg>
                Start scanning
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
