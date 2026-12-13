import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqTastesM.dc.html (phone, 390)
export default function SqTastesM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="px" style={{ paddingTop: "20px" }}>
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
          <h1 className="dsp f36">
            What are you into?
          </h1>
          <p className="mut f16">
            We pick your quests from this. Change it any time.
          </p>
        </div>
        <div style={{ marginTop: "20px" }}>
          <div className="gr c2" style={{ gap: "10px" }}>
            <div className="ph" style={{ height: "112px", borderRadius: "20px" }}>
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
            <div className="ph" style={{ height: "112px", borderRadius: "20px" }}>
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
            <div className="ph" style={{ height: "112px", borderRadius: "20px" }}>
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
            <div className="ph" style={{ height: "112px", borderRadius: "20px" }}>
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
            <div className="ph" style={{ height: "112px", borderRadius: "20px" }}>
              <img src={media("b82bf6932c9405188e46d604117de882.jpg")} alt="A tray of street food passed over a counter" style={{ objectPosition: "center" }} />
              <div className="scr" />
              <span className="dsp f18" style={{ position: "absolute", left: "12px", bottom: "10px" }}>
                Food and drinks
              </span>
            </div>
            <div className="ph" style={{ height: "112px", borderRadius: "20px" }}>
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
            <div className="ph" style={{ height: "112px", borderRadius: "20px" }}>
              <img src={media("0a249733c62124dc2cb38eea6ecbf6ef.jpg")} alt="Two runners on a lakeside path at sunrise" style={{ objectPosition: "center" }} />
              <div className="scr" />
              <span className="dsp f18" style={{ position: "absolute", left: "12px", bottom: "10px" }}>
                Running
              </span>
            </div>
            <div className="ph" style={{ height: "112px", borderRadius: "20px" }}>
              <img src={media("3b1a27174a2569dfe126f11d11e296b3.jpg")} alt="A winter night market with string lights and snow" style={{ objectPosition: "center" }} />
              <div className="scr" />
              <span className="dsp f18" style={{ position: "absolute", left: "12px", bottom: "10px" }}>
                Markets
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <Link className="bt full" href="/connect">
          Continue with 5 picked
        </Link>
      </div>
    </div>
  );
}
