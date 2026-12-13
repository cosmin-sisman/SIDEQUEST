import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPGpsM.dc.html (phone, 390)
export default function SqPGpsM() {
  return (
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
  );
}
