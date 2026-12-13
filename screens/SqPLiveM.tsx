import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPLiveM.dc.html (phone, 390)
export default function SqPLiveM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "0px" }}>
      <img src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
      <div className="scr dk" />
      <div className="rel">
        <div className="mhd" style={{  }}>
          <Link className="ib glass" href="/quests/chain" aria-label="Close">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Link>
          <span className="cp glass">
            Step 3 of 5
          </span>
        </div>
        <div className="px col g8 tc" style={{ paddingTop: "12px" }}>
          <h1 className="dsp f30">
            Be here when it happens
          </h1>
        </div>
      </div>
      <div className="col ac g6" style={{ position: "absolute", left: "0", right: "0", top: "250px" }}>
        <span className="f15 sb" style={{ color: "#d9d4ee" }}>
          Lumen goes dark in
        </span>
        <span className="mono lime f96" style={{ lineHeight: "1" }}>
          00:41
        </span>
      </div>
      <div className="col g8" style={{ position: "absolute", left: "24px", right: "24px", top: "440px" }}>
        <div className="cp glass lg st" style={{ display: "flex" }}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          <span className="f1">
            You are in the zone
          </span>
          <span className="mono">
            9 m
          </span>
        </div>
        <div className="cp glass lg st" style={{ display: "flex" }}>
          <span className="rw">
            <span style={{  }}>
              <span className="av" aria-hidden="true" style={{ width: "22px", height: "22px", background: "#4cd3ff", fontSize: "9px", boxShadow: "0 0 0 3px #100c24" }}>
                I
              </span>
            </span>
            <span style={{ marginLeft: "-6px" }}>
              <span className="av" aria-hidden="true" style={{ width: "22px", height: "22px", background: "#ffc83a", fontSize: "9px", boxShadow: "0 0 0 3px #100c24" }}>
                V
              </span>
            </span>
          </span>
          <span className="f1">
            Ioana, Vlad and 1,204 others
          </span>
        </div>
        <p className="tc f14" style={{ color: "#d9d4ee", marginTop: "6px" }}>
          Stay until the lights come back. It takes 60 seconds.
        </p>
      </div>
      <div className="mfoot clear">
        <Link className="bt grow off" href="/outcome/success">
          Starts in 0:41
        </Link>
      </div>
    </div>
  );
}
