import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqWelcomeD.dc.html (desktop, 1440)
export default function SqWelcomeD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "980px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="fsh" style={{ minHeight: "900px" }}>
        <div className="ph" style={{ borderRadius: "0", minHeight: "900px", height: "100%" }}>
          <img src={media("efc9028b23b228ad7b7f5589abdc6095.jpg")} alt="A festival on the lake shore in the evening" style={{ objectPosition: "center 70%" }} />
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
              Your reason to discover something new.
            </h1>
            <p className="f20" style={{ maxWidth: "480px", color: "#d9d4ee" }}>
              One small quest. One proof. One reward.
            </p>
            <div className="rw g10" style={{ marginTop: "8px" }}>
              <span className="rw">
                <span style={{  }}>
                  <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#4cd3ff", fontSize: "14px", boxShadow: "0 0 0 3px #100c24" }}>
                    I
                  </span>
                </span>
                <span style={{ marginLeft: "-10px" }}>
                  <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ffc83a", fontSize: "14px", boxShadow: "0 0 0 3px #100c24" }}>
                    V
                  </span>
                </span>
                <span style={{ marginLeft: "-10px" }}>
                  <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ff5b3a", fontSize: "14px", boxShadow: "0 0 0 3px #100c24" }}>
                    M
                  </span>
                </span>
                <span style={{ marginLeft: "-10px" }}>
                  <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#d4ff3a", fontSize: "14px", boxShadow: "0 0 0 3px #100c24" }}>
                    A
                  </span>
                </span>
              </span>
              <span className="sb">
                12,480 fans are playing this summer
              </span>
            </div>
          </div>
        </div>
        <div className="fpane">
          <div className="fbox">
            <div className="col g32">
              <div className="col g10">
                <h2 className="dsp f40">
                  Play the city. Then play the festival.
                </h2>
                <p className="mut f17">
                  Your profile follows you from the corner cafe to the main stage.
                </p>
              </div>
              <div className="col g20">
                <div className="rw g16">
                  <span className="it" style={{ width: "52px", height: "52px", borderRadius: "17px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M15.500 8.500l-2 5-5 2 2-5z" />
                    </svg>
                  </span>
                  <div className="col g2">
                    <span className="b f18">
                      Pick a quest
                    </span>
                    <span className="mut">
                      Daily, weekly, chains, collections and a season pass.
                    </span>
                  </div>
                </div>
                <div className="rw g16">
                  <span className="it" style={{ width: "52px", height: "52px", borderRadius: "17px", background: "#4cd3ff", color: "#100c24" }}>
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                      <circle cx="12" cy="13" r="3.5" />
                    </svg>
                  </span>
                  <div className="col g2">
                    <span className="b f18">
                      Prove you did it
                    </span>
                    <span className="mut">
                      A scan, a photo, a place, a song. 22 ways, checked in seconds.
                    </span>
                  </div>
                </div>
                <div className="rw g16">
                  <span className="it" style={{ width: "52px", height: "52px", borderRadius: "17px", background: "#ffc83a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                    </svg>
                  </span>
                  <div className="col g2">
                    <span className="b f18">
                      Take the reward
                    </span>
                    <span className="mut">
                      XP for your level, points for the shop, real prizes from partners.
                    </span>
                  </div>
                </div>
              </div>
              <div className="col g12">
                <Link className="bt full" href="/signup">
                  Get started
                </Link>
                <Link className="bt full sec" href="/login">
                  I already have an account
                </Link>
              </div>
              <p className="mut f13 tc">
                {"Running an event or a brand? "}
                <Link className="u txt" href="/console/sign-in">
                  Sign in to the console
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
