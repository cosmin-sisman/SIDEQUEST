import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPQuizD.dc.html (desktop, 1440)
export default function SqPQuizD() {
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
            Three questions on the tram
          </span>
          <span className="cp">
            Daily
          </span>
        </span>
        <Link className="ib" href="/today" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0,640px)", gap: "32px", justifyContent: "center", alignItems: "start", padding: "48px 40px 64px" }}>
        <div className="col g16">
          <div className="ph" style={{ height: "210px" }}>
            <img src={media("9366d4934098a04cfc546417eabe9dd5.jpg")} alt="Morning light inside a city tram" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
              Daily
            </span>
            <span className="cp lime mono" style={{ position: "absolute", right: "14px", top: "14px" }}>
              +20 XP
            </span>
            <div className="col g4" style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px" }}>
              <span className="f13" style={{ color: "#d9d4ee" }}>
                Daily quest
              </span>
              <h2 className="dsp f26">
                Three questions on the tram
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
                  Three questions from a pool, 15 seconds each.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  You need two right answers.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  One go a day. Switching apps counts as a wrong answer.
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
        <div className="modal col g24">
          <div className="col g8">
            <h1 className="dsp f36">
              Question two
            </h1>
          </div>
          <div className="col g20">
            <div className="rw g12">
              <div className="f1">
                <div className="rw" style={{ gap: "5px" }}>
                  <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
                  <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                  <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                </div>
              </div>
              <span className="mono f14 mut">
                2/3
              </span>
            </div>
            <div className="rw g16" style={{ marginTop: "8px" }}>
              <span className="rel" style={{ width: "72px", height: "72px", display: "block", flexShrink: "0" }}>
                <svg aria-hidden="true" width="72" height="72">
                  <circle cx="36.0" cy="36.0" r="32.0" fill="none" stroke="#262050" strokeWidth="8" />
                  <circle cx="36.0" cy="36.0" r="32.0" fill="none" stroke="#ffc83a" strokeWidth="8" strokeLinecap="round" strokeDasharray="120.6 201.1" transform="rotate(-90 36.0 36.0)" />
                </svg>
                <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <span className="mono f20">
                    0:09
                  </span>
                </span>
              </span>
              <h2 className="dsp f30 f1">
                How many stages does Aurora have this year?
              </h2>
            </div>
            <div className="gr c2" style={{ gap: "10px" }}>
              <span className="card col g6" style={{ padding: "22px", borderRadius: "20px" }}>
                <span className="mono f12 mut">
                  A
                </span>
                <span className="dsp f28">
                  Four
                </span>
              </span>
              <span className="card col g6" style={{ padding: "22px", borderRadius: "20px" }}>
                <span className="mono f12 mut">
                  B
                </span>
                <span className="dsp f28">
                  Five
                </span>
              </span>
              <span className="card sel col g6" style={{ padding: "22px", borderRadius: "20px" }}>
                <span className="mono f12 mut">
                  C
                </span>
                <span className="dsp f28">
                  Six
                </span>
              </span>
              <span className="card col g6" style={{ padding: "22px", borderRadius: "20px" }}>
                <span className="mono f12 mut">
                  D
                </span>
                <span className="dsp f28">
                  Eight
                </span>
              </span>
            </div>
            <p className="mut f13 tc">
              2 of 3 right is enough. Leaving the app counts as a miss.
            </p>
          </div>
          <div className="rw g12">
            <Link className="bt grow" href="/outcome/success">
              Lock in C
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
