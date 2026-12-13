import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPPostM.dc.html (phone, 390)
export default function SqPPostM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/quests/chain" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="cp">
          Step 5 of 5
        </span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <h1 className="dsp f30">
          Post it with #LumenAurora
        </h1>
        <p className="mut f15">
          Share the clip anywhere public, then paste the link.
        </p>
      </div>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="col g16">
          <div className="rw g14">
            <div className="ph" style={{ width: "92px", height: "124px", borderRadius: "16px" }}>
              <img src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="A tunnel of glowing light tubes at night" style={{ objectPosition: "center" }} />
              <div className="scr" />
              <span style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="#f7f3ea" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 4l13 8-13 8z" />
                </svg>
              </span>
            </div>
            <div className="col f1 g10">
              <span className="b">
                Your clip is ready
              </span>
              <div className="rw g8">
                <span className="cp lime mono">
                  #LumenAurora
                </span>
                <button type="button" className="ib sm" aria-label="Copy the hashtag">
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 8h12v12H8zM16 8V4H4v12h4" />
                  </svg>
                </button>
              </div>
              <button type="button" className="bt sm sec">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
                </svg>
                Share the clip
              </button>
            </div>
          </div>
          <div className="fld">
            <span className="lab">
              Link to your post
            </span>
            <div className="inp on">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1" />
              </svg>
              <span className="f1">
                social.example/ana/p/8Kq2
              </span>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </div>
          </div>
          <div className="card" style={{ padding: "16px" }}>
            <div className="col g10">
              <div className="rw g10">
                <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <span className="f15 f1">
                  The post is public
                </span>
              </div>
              <div className="rw g10">
                <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <span className="f15 f1">
                  It has #LumenAurora
                </span>
              </div>
              <div className="rw g10">
                <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <span className="f15 f1">
                  It is on your own account
                </span>
              </div>
              <div className="rw g10">
                <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#ffc83a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <span className="f15 f1">
                  Still up after 24 hours
                </span>
                <span className="mono f13 mut">
                  we look tomorrow
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <Link className="bt grow" href="/outcome/success">
          Check my post
        </Link>
      </div>
    </div>
  );
}
