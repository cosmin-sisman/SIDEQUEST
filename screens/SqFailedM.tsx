import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqFailedM.dc.html (phone, 390)
export default function SqFailedM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "856px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/today" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="cp">
          Step 1 of 2
        </span>
      </div>
      <div className="px col g16" style={{ paddingTop: "18px" }}>
        <div className="col g8">
          <h1 className="dsp f32">
            Not this time
          </h1>
          <p className="mut f16">
            We could not verify the proof. Here is why, and what to do.
          </p>
        </div>
        <div className="card" style={{ padding: "16px", borderColor: "#ff5a5a" }}>
          <div className="rw g12">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#ff5a5a", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b f17">
                You are 240 m from the mural
              </span>
              <span className="mut f14">
                The zone is 60 m around the wall. Walk closer and try again.
              </span>
            </span>
          </div>
          <div className="rel hid" style={{ height: "130px", borderRadius: "16px", marginTop: "14px" }}>
            <svg aria-hidden="true" viewBox="0 0 342 130" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
              <rect width="342" height="130" fill="#151031" />
              <path d="M212 0 C239 23 335 21 342 44 L342 0 Z" fill="#1a2552" />
              <path d="M-10 39 C103 34 171 65 352 60" stroke="#221c47" strokeWidth="10" fill="none" />
              <path d="M123 -10 C137 52 103 91 144 140" stroke="#221c47" strokeWidth="8" fill="none" />
              <path d="M-10 101 C137 91 239 117 352 96" stroke="#1d1840" strokeWidth="6" fill="none" />
              <path d="M253 39 C239 72 274 104 246 140" stroke="#1d1840" strokeWidth="6" fill="none" />
            </svg>
            <span style={{ position: "absolute", left: "30%", top: "50%", width: "70px", height: "70px", margin: "-35px 0 0 -35px", borderRadius: "99px", border: "2px dashed #d4ff3a", background: "rgba(212,255,58,.12)" }} />
            <span style={{ position: "absolute", left: "30%", top: "50%", width: "34px", height: "34px", margin: "-17px 0 0 -17px" }}>
              <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="" style={{ width: "34px", height: "34px", borderRadius: "99px", objectFit: "cover", border: "3px solid #d4ff3a", boxSizing: "border-box" }} />
            </span>
            <span aria-hidden="true" style={{ position: "absolute", left: "78%", top: "40%", width: "14px", height: "14px", margin: "-7px 0 0 -7px", borderRadius: "99px", background: "#4cd3ff", boxShadow: "0 0 0 5px rgba(76,211,255,.22), 0 0 0 3px #100c24" }} />
            <span style={{ position: "absolute", left: "36%", right: "24%", top: "46%", borderTop: "2px dashed #ff5a5a" }} />
          </div>
        </div>
        <div className="rw g12">
          <div className="f1">
            <div className="rw" style={{ gap: "5px" }}>
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#ff5a5a" }} />
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
            </div>
          </div>
          <span className="mut f13">
            1 of 3 tries used. Three misses pause this quest for an hour.
          </span>
        </div>
        <span className="lab">
          Other reasons a proof can fail
        </span>
        <div className="card">
          <div className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                <circle cx="12" cy="13" r="3.5" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                Photo too dark or blurred
              </span>
              <span className="mut f13">
                Retake it with the whole wall in frame
              </span>
            </span>
          </div>
          <div className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12V4h8l10 10-8 8z" />
                <circle cx="7.500" cy="8.500" r="1.500" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                Code already used
              </span>
              <span className="mut f13">
                Each code works once, for one fan
              </span>
            </span>
          </div>
          <div className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                Outside the time window
              </span>
              <span className="mut f13">
                Daily quests end at midnight
              </span>
            </span>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <Link className="ib lg" href="/help" aria-label="Get help">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 1-1 1.700M12 17v.5" />
          </svg>
        </Link>
        <Link className="bt grow" href="/proof/gps">
          Try again
        </Link>
      </div>
    </div>
  );
}
