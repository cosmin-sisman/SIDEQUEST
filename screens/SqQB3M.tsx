import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqQB3M.dc.html (phone, 390)
export default function SqQB3M() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "1310px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="cmtop">
        <Link className="ib sm" href="/console/quests" aria-label="Close">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <div className="col f1">
          <span className="dsp f18 el">
            The light behind the stage
          </span>
          <span className="mut f12">
            Step 3 of 5, Rewards
          </span>
        </div>
        <button type="button" className="ib sm line" aria-label="Preview">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </div>
      <div style={{ padding: "12px 16px 0" }}>
        <div className="rw" style={{ gap: "5px" }}>
          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
        </div>
      </div>
      <div className="col g16" style={{ padding: "18px 16px" }}>
        <div className="col g6">
          <h1 className="dsp f28">
            What do they get?
          </h1>
          <p className="mut f14">
            XP for the level, points to spend, and a prize.
          </p>
        </div>
        <div className="card" style={{ padding: "18px" }}>
          <div className="gr " style={{ gap: "20px" }}>
            <div className="fld">
              <div className="rw jb">
                <span className="lab">
                  XP, counts for the level
                </span>
                <span className="mono f16 lime">
                  {"300 "}
                  <span className="f12 mut">
                    XP
                  </span>
                </span>
              </div>
              <div className="rel" style={{ height: "22px" }}>
                <div className="pb" style={{ height: "8px", background: "#262050", position: "absolute", left: "0", right: "0", top: "7px" }}>
                  <i style={{ width: "60%", background: "#d4ff3a" }} />
                </div>
                <span style={{ position: "absolute", left: "calc(60% - 11px)", top: "0", width: "22px", height: "22px", borderRadius: "99px", background: "#f7f3ea", boxShadow: "0 0 0 4px rgba(212,255,58,.25)" }} />
              </div>
              <span className="mut f12">
                Chains usually pay 200 to 400
              </span>
            </div>
            <div className="fld">
              <div className="rw jb">
                <span className="lab">
                  Points, to spend in the shop
                </span>
                <span className="mono f16 lime">
                  {"150 "}
                  <span className="f12 mut">
                    pts
                  </span>
                </span>
              </div>
              <div className="rel" style={{ height: "22px" }}>
                <div className="pb" style={{ height: "8px", background: "#262050", position: "absolute", left: "0", right: "0", top: "7px" }}>
                  <i style={{ width: "38%", background: "#d4ff3a" }} />
                </div>
                <span style={{ position: "absolute", left: "calc(38% - 11px)", top: "0", width: "22px", height: "22px", borderRadius: "99px", background: "#f7f3ea", boxShadow: "0 0 0 4px rgba(212,255,58,.25)" }} />
              </div>
              <span className="mut f12">
                About half the XP
              </span>
            </div>
          </div>
        </div>
        <div className="card col g14" style={{ padding: "18px" }}>
          <div className="rw jb">
            <span className="col">
              <span className="b f16">
                A final prize
              </span>
              <span className="mut f13">
                For fans who finish all five steps
              </span>
            </span>
            <span className="tg on" role="switch" aria-checked="true">
              <i />
            </span>
          </div>
          <div className="rw g12">
            <img className="th" src={media("8894da374aa0da72cec886a908c3efe9.jpg")} alt="" style={{ width: "76px", height: "76px", borderRadius: "16px", objectPosition: "center" }} />
            <div className="f1">
              <div className="fld">
                <div className="inp md">
                  <span className="f1">
                    A backstage tour
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="gr c2">
            <div className="fld">
              <span className="lab">
                Stock
              </span>
              <div className="inp md">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
                </svg>
                <span className="f1">
                  20
                </span>
              </div>
            </div>
            <div className="fld">
              <span className="lab">
                Held for the winner
              </span>
              <div className="inp md">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span className="f1">
                  30 minutes
                </span>
              </div>
            </div>
            <div className="fld">
              <span className="lab">
                Picked up at
              </span>
              <div className="inp md">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span className="f1">
                  Lumen desk
                </span>
              </div>
            </div>
          </div>
          <div className="fld">
            <span className="lab">
              When the stock runs out
            </span>
            <div className="rw g10 f14" style={{ padding: "11px 12px", borderRadius: "12px", marginTop: "2px", background: "#262050" }}>
              <span className="rad on">
                <i />
              </span>
              <span className="f1 sb">
                Give points instead
              </span>
              <span className="mut f13">
                150 points
              </span>
            </div>
            <div className="rw g10 f14" style={{ padding: "11px 12px", borderRadius: "12px", marginTop: "2px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
              <span className="rad">
                <i />
              </span>
              <span className="f1 sb">
                Give another prize
              </span>
              <span className="mut f13">
                Pick one
              </span>
            </div>
            <div className="rw g10 f14" style={{ padding: "11px 12px", borderRadius: "12px", marginTop: "2px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
              <span className="rad">
                <i />
              </span>
              <span className="f1 sb">
                Close the quest
              </span>
              <span className="mut f13">
                New fans cannot start it
              </span>
            </div>
          </div>
        </div>
        <section className="card" style={{ padding: "16px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">
                Also counts for
              </h2>
            </div>
          </div>
          <div className="rw jb f14" style={{ padding: "9px 0" }}>
            <span className="col">
              <span className="sb">
                Season XP for Aurora Summer
              </span>
              <span className="mut f12">
                Step 3 pays double, it is a live moment
              </span>
            </span>
            <span className="tg on" role="switch" aria-checked="true">
              <i />
            </span>
          </div>
          <div className="rw jb f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="col">
              <span className="sb">
                The Aurora stages collection
              </span>
              <span className="mut f12">
                Tapping the Lumen post fills a slot
              </span>
            </span>
            <span className="tg" role="switch" aria-checked="false">
              <i />
            </span>
          </div>
          <div className="rw jb f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
            <span className="col">
              <span className="sb">
                The daily streak
              </span>
              <span className="mut f12">
                Any finished step keeps it alive
              </span>
            </span>
            <span className="tg on" role="switch" aria-checked="true">
              <i />
            </span>
          </div>
        </section>
      </div>
      <div className="mfoot">
        <Link className="bt sec" href="/console/quests/new/steps">
          Back
        </Link>
        <Link className="bt grow" href="/console/quests/new/rules">
          Continue
        </Link>
      </div>
    </div>
  );
}
