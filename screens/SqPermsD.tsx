import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPermsD.dc.html (desktop, 1440)
export default function SqPermsD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "980px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="fsh" style={{ minHeight: "900px" }}>
        <div className="ph" style={{ borderRadius: "0", minHeight: "900px", height: "100%" }}>
          <img src={media("20c369b2170b2c258c77feb381a85663.jpg")} alt="A phone held against a glowing check-in post" style={{ objectPosition: "center" }} />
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
              You decide what we can see.
            </h1>
            <p className="f20" style={{ maxWidth: "480px", color: "#d9d4ee" }} />
          </div>
        </div>
        <div className="fpane">
          <div className="fbox" style={{ maxWidth: "520px" }}>
            <div className="rw g14">
              <Link className="ib" href="/connect" aria-label="Back">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </Link>
              <div className="f1">
                <div className="rw" style={{ gap: "5px" }}>
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                </div>
              </div>
              <span className="mut f13 sb">
                4 of 4
              </span>
            </div>
            <div className="col g8" style={{ marginTop: "24px" }}>
              <h1 className="dsp f44">
                Three permissions, each with a reason
              </h1>
              <p className="mut f16">
                Say no to any of them and the app still works. Some proofs will not.
              </p>
            </div>
            <div className="col g10" style={{ marginTop: "20px" }}>
              <div className="card p rw g14">
                <span className="it" style={{ width: "48px", height: "48px", borderRadius: "16px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <div className="col f1 g2">
                  <span className="b f16">
                    Location, while you play
                  </span>
                  <span className="mut f13 lh15">
                    Checks that you reached the place. Never tracked in the background.
                  </span>
                </div>
                <span className="cp ok">
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  Allowed
                </span>
              </div>
              <div className="card p rw g14">
                <span className="it" style={{ width: "48px", height: "48px", borderRadius: "16px", background: "#4cd3ff", color: "#100c24" }}>
                  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                    <circle cx="12" cy="13" r="3.5" />
                  </svg>
                </span>
                <div className="col f1 g2">
                  <span className="b f16">
                    Camera
                  </span>
                  <span className="mut f13 lh15">
                    For QR codes and photo proofs. AI checks them, nothing is posted.
                  </span>
                </div>
                <button type="button" className="bt sm">
                  Allow
                </button>
              </div>
              <div className="card p rw g14">
                <span className="it" style={{ width: "48px", height: "48px", borderRadius: "16px", background: "#ffc83a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
                  </svg>
                </span>
                <div className="col f1 g2">
                  <span className="b f16">
                    Notifications
                  </span>
                  <span className="mut f13 lh15">
                    Live moments last minutes. We tell you when one starts near you.
                  </span>
                </div>
                <button type="button" className="bt sm sec">
                  Allow
                </button>
              </div>
            </div>
            <p className="mut f13 rw g8" style={{ marginTop: "16px" }}>
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" />
              </svg>
              Change these any time in Settings, under Privacy.
            </p>
            <div style={{ marginTop: "26px" }}>
              <Link className="bt full" href="/today">
                Start playing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
