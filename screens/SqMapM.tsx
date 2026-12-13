import Link from "next/link";
import { media } from "@/lib/media";
import { FanTabBar } from "@/components/shell/FanTabBar";

// Design: design-ref/SqMapM.dc.html (phone, 390)
export default function SqMapM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "0px" }}>
      <div className="rel">
        <div className="rel hid" style={{ height: "844px", borderRadius: "0px" }}>
          <svg aria-hidden="true" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
            <rect width="390" height="844" fill="#151031" />
            <path d="M242 0 C273 152 382 135 390 287 L390 0 Z" fill="#1a2552" />
            <path d="M-10 253 C117 219 195 422 400 388" stroke="#221c47" strokeWidth="12" fill="none" />
            <path d="M140 -10 C156 338 117 591 164 854" stroke="#221c47" strokeWidth="9" fill="none" />
            <path d="M-10 658 C156 591 273 760 400 625" stroke="#1d1840" strokeWidth="6" fill="none" />
            <path d="M289 253 C273 464 312 675 281 854" stroke="#1d1840" strokeWidth="6" fill="none" />
            <ellipse cx="78.0" cy="185.68" rx="78.0" ry="75.96" fill="#ff5b3a" fillOpacity="0.16" stroke="#ff5b3a" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(-12 78.0 185.68)" />
            <ellipse cx="241.8" cy="506.4" rx="66.30000000000001" ry="84.4" fill="#3ddc84" fillOpacity="0.16" stroke="#3ddc84" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(10 241.8 506.4)" />
            <ellipse cx="78.0" cy="675.2" rx="66.30000000000001" ry="59.080000000000005" fill="#ffb020" fillOpacity="0.16" stroke="#ffb020" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(6 78.0 675.2)" />
          </svg>
          <span style={{ position: "absolute", left: "62%", top: "57%", width: "56px", height: "56px", margin: "-28px 0 0 -28px" }}>
            <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="" style={{ width: "56px", height: "56px", borderRadius: "99px", objectFit: "cover", border: "3px solid #d4ff3a", boxSizing: "border-box" }} />
            <span className="cp lime mono sm" style={{ position: "absolute", left: "50%", bottom: "-12px", transform: "translateX(-50%)" }}>
              +50
            </span>
          </span>
          <span style={{ position: "absolute", left: "24%", top: "77%", width: "46px", height: "46px", margin: "-23px 0 0 -23px" }}>
            <img src={media("e9575a3c5d443b1db0065f1e03603cd6.jpg")} alt="" style={{ width: "46px", height: "46px", borderRadius: "99px", objectFit: "cover", border: "3px solid #ff5b3a", boxSizing: "border-box" }} />
            <span className="cp lime mono sm" style={{ position: "absolute", left: "50%", bottom: "-12px", transform: "translateX(-50%)" }}>
              +30
            </span>
          </span>
          <span style={{ position: "absolute", left: "78%", top: "24%", width: "46px", height: "46px", margin: "-23px 0 0 -23px" }}>
            <img src={media("3f207a4573c13206b694f21cd8385e95.jpg")} alt="" style={{ width: "46px", height: "46px", borderRadius: "99px", objectFit: "cover", border: "3px solid #8c6bff", boxSizing: "border-box" }} />
            <span className="cp lime mono sm" style={{ position: "absolute", left: "50%", bottom: "-12px", transform: "translateX(-50%)" }}>
              +100
            </span>
          </span>
          <span style={{ position: "absolute", left: "18%", top: "30%", width: "46px", height: "46px", margin: "-23px 0 0 -23px" }}>
            <img src={media("0a249733c62124dc2cb38eea6ecbf6ef.jpg")} alt="" style={{ width: "46px", height: "46px", borderRadius: "99px", objectFit: "cover", border: "3px solid #4cd3ff", boxSizing: "border-box" }} />
            <span className="cp lime mono sm" style={{ position: "absolute", left: "50%", bottom: "-12px", transform: "translateX(-50%)" }}>
              +120
            </span>
          </span>
          <span aria-hidden="true" style={{ position: "absolute", left: "44%", top: "66%", width: "14px", height: "14px", margin: "-7px 0 0 -7px", borderRadius: "99px", background: "#4cd3ff", boxShadow: "0 0 0 5px rgba(76,211,255,.22), 0 0 0 3px #100c24" }} />
          <span style={{ position: "absolute", left: "36%", top: "52%" }}>
            <span className="rw">
              <span style={{  }}>
                <span className="av" aria-hidden="true" style={{ width: "26px", height: "26px", background: "#4cd3ff", fontSize: "10px", boxShadow: "0 0 0 3px #100c24" }}>
                  I
                </span>
              </span>
              <span style={{ marginLeft: "-7px" }}>
                <span className="av" aria-hidden="true" style={{ width: "26px", height: "26px", background: "#ffc83a", fontSize: "10px", boxShadow: "0 0 0 3px #100c24" }}>
                  V
                </span>
              </span>
            </span>
          </span>
        </div>
        <div className="rw g8" style={{ position: "absolute", left: "16px", top: "20px" }}>
          <span className="cp lg lime">
            Quests
          </span>
          <span className="cp lg glass">
            Friends
          </span>
          <span className="cp lg glass">
            Prizes
          </span>
        </div>
        <div style={{ position: "absolute", right: "16px", top: "20px" }} className="col g8">
          <Link className="ib glass" href="/search" aria-label="Search">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4.5 4.5" />
            </svg>
          </Link>
          <button type="button" className="ib glass" aria-label="Centre on me">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="8" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>
        <div style={{ position: "absolute", left: "12px", right: "12px", bottom: "100px" }}>
          <div className="card" style={{ overflow: "hidden", borderRadius: "26px" }}>
            <div className="ph" style={{ height: "120px", borderRadius: "0" }}>
              <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
              <div className="scr" />
              <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                </svg>
                Picked for you
              </span>
              <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>
                +50 XP
              </span>
            </div>
            <div className="col g12" style={{ padding: "14px 16px 16px" }}>
              <div className="rw jb">
                <h2 className="dsp f24">
                  The Blue Heron mural
                </h2>
                <span className="mut f13 nw">
                  8 min walk
                </span>
              </div>
              <Link className="bt full" href="/proof/gps">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="13" cy="4" r="2" />
                  <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                </svg>
                Take me there
              </Link>
            </div>
          </div>
        </div>
      </div>
      <FanTabBar active="Map" />
    </div>
  );
}
