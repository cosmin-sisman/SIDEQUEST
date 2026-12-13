import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqTastesD.dc.html (desktop, 1440)
export default function SqTastesD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="fsh" style={{ minHeight: "900px" }}>
        <div className="ph" style={{ borderRadius: "0", minHeight: "900px", height: "100%" }}>
          <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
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
              Quests that sound like you.
            </h1>
            <p className="f20" style={{ maxWidth: "480px", color: "#d9d4ee" }}>
              Pick at least three. The more you pick, the better the daily quest.
            </p>
          </div>
        </div>
        <div className="fpane">
          <div className="fbox" style={{ maxWidth: "560px" }}>
            <div className="rw g14">
              <Link className="ib" href="/setup" aria-label="Back">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </Link>
              <div className="f1">
                <div className="rw" style={{ gap: "5px" }}>
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                  <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
                </div>
              </div>
              <span className="mut f13 sb">
                2 of 4
              </span>
            </div>
            <div className="col g8" style={{ marginTop: "24px" }}>
              <h1 className="dsp f44">
                What are you into?
              </h1>
              <p className="mut f16">
                We pick your quests from this. Change it any time.
              </p>
            </div>
            <div style={{ marginTop: "20px" }}>
              <div className="gr c3" style={{ gap: "10px" }}>
                <div className="ph" style={{ height: "132px", borderRadius: "20px" }}>
                  <img src={media("e9575a3c5d443b1db0065f1e03603cd6.jpg")} alt="A flat white handed over the counter of a neighbourhood cafe" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="dsp f18" style={{ position: "absolute", left: "12px", bottom: "10px" }}>
                    Coffee
                  </span>
                  <span style={{ position: "absolute", inset: "0", border: "3px solid #d4ff3a", borderRadius: "20px" }} />
                  <span className="it" style={{ position: "absolute", right: "10px", top: "10px", width: "28px", height: "28px", borderRadius: "99px", background: "#d4ff3a" }}>
                    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </div>
                <div className="ph" style={{ height: "132px", borderRadius: "20px" }}>
                  <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="dsp f18" style={{ position: "absolute", left: "12px", bottom: "10px" }}>
                    Street art
                  </span>
                  <span style={{ position: "absolute", inset: "0", border: "3px solid #d4ff3a", borderRadius: "20px" }} />
                  <span className="it" style={{ position: "absolute", right: "10px", top: "10px", width: "28px", height: "28px", borderRadius: "99px", background: "#d4ff3a" }}>
                    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </div>
                <div className="ph" style={{ height: "132px", borderRadius: "20px" }}>
                  <img src={media("6bb9691d570bf979febfff993d731286.jpg")} alt="A small festival stage at sunset" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="dsp f18" style={{ position: "absolute", left: "12px", bottom: "10px" }}>
                    Live music
                  </span>
                  <span style={{ position: "absolute", inset: "0", border: "3px solid #d4ff3a", borderRadius: "20px" }} />
                  <span className="it" style={{ position: "absolute", right: "10px", top: "10px", width: "28px", height: "28px", borderRadius: "99px", background: "#d4ff3a" }}>
                    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </div>
                <div className="ph" style={{ height: "132px", borderRadius: "20px" }}>
                  <img src={media("e01756abdc9db142b2eb2148fd27e6a7.jpg")} alt="An artist with a guitar on a small stage" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="dsp f18" style={{ position: "absolute", left: "12px", bottom: "10px" }}>
                    New artists
                  </span>
                  <span style={{ position: "absolute", inset: "0", border: "3px solid #d4ff3a", borderRadius: "20px" }} />
                  <span className="it" style={{ position: "absolute", right: "10px", top: "10px", width: "28px", height: "28px", borderRadius: "99px", background: "#d4ff3a" }}>
                    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </div>
                <div className="ph" style={{ height: "132px", borderRadius: "20px" }}>
                  <img src={media("b82bf6932c9405188e46d604117de882.jpg")} alt="A tray of street food passed over a counter" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="dsp f18" style={{ position: "absolute", left: "12px", bottom: "10px" }}>
                    Food and drinks
                  </span>
                </div>
                <div className="ph" style={{ height: "132px", borderRadius: "20px" }}>
                  <img src={media("5c18b59d7037565d226a890512a7f3ce.jpg")} alt="Friends dancing in the crowd" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="dsp f18" style={{ position: "absolute", left: "12px", bottom: "10px" }}>
                    Parties
                  </span>
                  <span style={{ position: "absolute", inset: "0", border: "3px solid #d4ff3a", borderRadius: "20px" }} />
                  <span className="it" style={{ position: "absolute", right: "10px", top: "10px", width: "28px", height: "28px", borderRadius: "99px", background: "#d4ff3a" }}>
                    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </div>
                <div className="ph" style={{ height: "132px", borderRadius: "20px" }}>
                  <img src={media("0a249733c62124dc2cb38eea6ecbf6ef.jpg")} alt="Two runners on a lakeside path at sunrise" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="dsp f18" style={{ position: "absolute", left: "12px", bottom: "10px" }}>
                    Running
                  </span>
                </div>
                <div className="ph" style={{ height: "132px", borderRadius: "20px" }}>
                  <img src={media("3b1a27174a2569dfe126f11d11e296b3.jpg")} alt="A winter night market with string lights and snow" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="dsp f18" style={{ position: "absolute", left: "12px", bottom: "10px" }}>
                    Markets
                  </span>
                </div>
                <div className="ph" style={{ height: "132px", borderRadius: "20px" }}>
                  <img src={media("60d974092cb3679d553581637a90e5b4.jpg")} alt="Pressed leaves and flowers on notebook pages" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="dsp f18" style={{ position: "absolute", left: "12px", bottom: "10px" }}>
                    Nature walks
                  </span>
                </div>
              </div>
            </div>
            <div style={{ marginTop: "26px" }}>
              <Link className="bt full" href="/connect">
                Continue with 5 picked
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
