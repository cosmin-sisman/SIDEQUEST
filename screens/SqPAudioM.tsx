import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPAudioM.dc.html (phone, 390)
export default function SqPAudioM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/event" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="cp">
          Live moment
        </span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <h1 className="dsp f30">
          That is the song
        </h1>
        <p className="mut f15">
          Aurora Summer, at the Small Stage
        </p>
      </div>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="col g20">
          <div className="rw jc g6" style={{ height: "120px" }}>
            <i style={{ width: "7px", height: "18px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
            <i style={{ width: "7px", height: "34px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
            <i style={{ width: "7px", height: "52px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
            <i style={{ width: "7px", height: "30px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
            <i style={{ width: "7px", height: "70px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
            <i style={{ width: "7px", height: "96px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
            <i style={{ width: "7px", height: "60px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
            <i style={{ width: "7px", height: "84px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
            <i style={{ width: "7px", height: "44px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
            <i style={{ width: "7px", height: "110px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
            <i style={{ width: "7px", height: "72px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
            <i style={{ width: "7px", height: "40px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
            <i style={{ width: "7px", height: "90px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
            <i style={{ width: "7px", height: "56px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
            <i style={{ width: "7px", height: "28px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
            <i style={{ width: "7px", height: "64px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
            <i style={{ width: "7px", height: "38px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
            <i style={{ width: "7px", height: "20px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
          </div>
          <p className="tc mut f14">
            Listening for 10 seconds. Nothing is recorded or saved.
          </p>
          <div className="card" style={{ padding: "14px" }}>
            <div className="rw g12">
              <img className="th" src={media("e01756abdc9db142b2eb2148fd27e6a7.jpg")} alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
              <span className="col f1">
                <span className="mut f12">
                  Matched in 6 seconds
                </span>
                <span className="b f17">
                  Luna Vale, live
                </span>
                <span className="mut f13">
                  Small Stage, playing now
                </span>
              </span>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
            </div>
          </div>
          <div className="card vio rw g12" style={{ padding: "14px 16px" }}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
            </svg>
            <span className="b f1">
              Live moment bonus
            </span>
            <span className="mono f17">
              2x season XP
            </span>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <Link className="bt grow" href="/outcome/success">
          Take the reward
        </Link>
      </div>
    </div>
  );
}
