import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqVerifyD.dc.html (desktop, 1440)
export default function SqVerifyD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="fsh" style={{ minHeight: "900px" }}>
        <div className="ph" style={{ borderRadius: "0", minHeight: "900px", height: "100%" }}>
          <img src={media("12661d3ba2c5607d8aea93b57a2a384c.jpg")} alt="The festival gate at dusk, wrapped in string lights" style={{ objectPosition: "center" }} />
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
              Almost in.
            </h1>
            <p className="f20" style={{ maxWidth: "480px", color: "#d9d4ee" }}>
              One code and the gate opens.
            </p>
          </div>
        </div>
        <div className="fpane">
          <div className="fbox">
            <div className="col g8">
              <h1 className="dsp f44">
                Check your email
              </h1>
              <p className="mut f16">
                {"We sent a 6-digit code to "}
                <span className="txt sb">
                  ana@example.com
                </span>
                . It works for 10 minutes.
              </p>
            </div>
            <div className="rw jb" style={{ marginTop: "28px" }}>
              <span className="otp mono">
                4
              </span>
              <span className="otp mono">
                8
              </span>
              <span className="otp mono">
                1
              </span>
              <span className="otp mono">
                9
              </span>
              <span className="otp mono on" />
              <span className="otp mono" />
            </div>
            <div className="rw jb" style={{ marginTop: "18px" }}>
              <span className="mut f14">
                {"Send a new code in "}
                <span className="mono txt">
                  0:24
                </span>
              </span>
              <Link className="sb f14 u" href="/signup">
                Use another email
              </Link>
            </div>
            <div className="card p rw g12" style={{ marginTop: "22px" }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4cd3ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v6M12 7.500v.5" />
              </svg>
              <span className="f13 mut">
                No email? Look in spam, or ask for the code by text message instead.
              </span>
            </div>
            <div style={{ marginTop: "26px" }}>
              <Link className="bt full off" href="/setup">
                Verify and continue
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
