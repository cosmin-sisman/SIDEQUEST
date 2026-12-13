import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqSetupD.dc.html (desktop, 1440)
export default function SqSetupD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "980px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="fsh" style={{ minHeight: "900px" }}>
        <div className="ph" style={{ borderRadius: "0", minHeight: "900px", height: "100%" }}>
          <img src={media("b64e5fd53015bf683f4a55f0914b254b.jpg")} alt="Four friends in front of a light installation" style={{ objectPosition: "center 20%" }} />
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
              Hello, Ana.
            </h1>
            <p className="f20" style={{ maxWidth: "480px", color: "#d9d4ee" }}>
              Set up once. Your profile follows you to every event.
            </p>
          </div>
        </div>
        <div className="fpane">
          <div className="fbox">
            <div className="rw g14">
              <Link className="ib" href="/verify" aria-label="Back">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </Link>
              <div className="f1">
                <div className="rw" style={{ gap: "5px" }}>
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                </div>
              </div>
              <span className="mut f13 sb">
                1 of 4
              </span>
            </div>
            <div className="col g8" style={{ marginTop: "24px" }}>
              <h1 className="dsp f44">
                What should we call you?
              </h1>
              <p className="mut f16">
                Friends see your first name and your colour. Nothing else.
              </p>
            </div>
            <div className="rw g16" style={{ marginTop: "24px" }}>
              <span className="av" aria-hidden="true" style={{ width: "84px", height: "84px", background: "#d4ff3a", fontSize: "35px" }}>
                A
              </span>
              <div className="col g10">
                <span className="lab">
                  Your colour
                </span>
                <div className="rw g8">
                  <span className="av ring" style={{ width: "44px", height: "44px", background: "#d4ff3a", fontSize: "16px" }}>
                    A
                  </span>
                  <span className="av" style={{ width: "44px", height: "44px", background: "#4cd3ff", fontSize: "16px" }} />
                  <span className="av" style={{ width: "44px", height: "44px", background: "#ffc83a", fontSize: "16px" }} />
                  <span className="av" style={{ width: "44px", height: "44px", background: "#ff5b3a", fontSize: "16px" }} />
                  <span className="av" style={{ width: "44px", height: "44px", background: "#8c6bff", fontSize: "16px" }} />
                </div>
              </div>
            </div>
            <div className="col g14" style={{ marginTop: "22px" }}>
              <div className="fld">
                <span className="lab">
                  First name
                </span>
                <div className="inp on">
                  <span className="f1">
                    Ana
                  </span>
                </div>
              </div>
              <div className="gr c2">
                <div className="fld">
                  <span className="lab">
                    Birthday
                  </span>
                  <div className="inp">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                    </svg>
                    <span className="f1">
                      14 March 2004
                    </span>
                  </div>
                </div>
                <div className="fld">
                  <span className="lab">
                    City
                  </span>
                  <div className="inp">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                    <span className="f1">
                      Bucharest
                    </span>
                  </div>
                </div>
              </div>
              <div className="rw g10 f13 mut">
                <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                </svg>
                Your birthday only checks that you are 16 or older.
              </div>
            </div>
            <div style={{ marginTop: "26px" }}>
              <Link className="bt full" href="/tastes">
                Continue
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
