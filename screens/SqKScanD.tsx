import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqKScanD.dc.html (desktop, 1440)
export default function SqKScanD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ftop">
        <span className="rw g14">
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
          <span className="cp coral dsp f14">
            brisa
          </span>
          <span className="col">
            <span className="b f14">
              Brisa stand
            </span>
            <span className="mut f12">
              Next to the Small Stage
            </span>
          </span>
        </span>
        <span className="rw g8">
          <Link className="cp lg on" href="/crew/scan">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
            </svg>
            Scan
          </Link>
          <Link className="cp lg sur" href="/crew/station">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
            </svg>
            Stand
          </Link>
          <Link className="cp lg sur" href="/crew">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6" />
            </svg>
            Shift
          </Link>
        </span>
        <span className="rw g14">
          <span className="rw g8 f13 sb ok">
            <span className="live" />
            Online
          </span>
          <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#ffc83a", fontSize: "15px" }}>
            T
          </span>
        </span>
      </div>
      <div style={{ padding: "32px 40px 48px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 400px", gap: "28px", alignItems: "start" }}>
          <div className="ph" style={{ height: "560px" }}>
            <img src={media("a4c407b4d2be5d8291349e319d6ae28d.jpg")} alt="" />
            <div className="scr dk" />
            <div style={{ position: "absolute", left: "50%", top: "50%", width: "300px", height: "300px", margin: "-170px 0 0 -150px" }}>
              <div aria-hidden="true" style={{ position: "absolute", left: "0px", top: "0px", width: "300px", height: "300px" }}>
                <span className="vf" style={{ left: "0", top: "0", borderRight: "none", borderBottom: "none", borderRadius: "16px 0 0 0", borderColor: "#d4ff3a" }} />
                <span className="vf" style={{ right: "0", top: "0", borderLeft: "none", borderBottom: "none", borderRadius: "0 16px 0 0", borderColor: "#d4ff3a" }} />
                <span className="vf" style={{ left: "0", bottom: "0", borderRight: "none", borderTop: "none", borderRadius: "0 0 0 16px", borderColor: "#d4ff3a" }} />
                <span className="vf" style={{ right: "0", bottom: "0", borderLeft: "none", borderTop: "none", borderRadius: "0 0 16px 0", borderColor: "#d4ff3a" }} />
              </div>
            </div>
            <p className="tc f16 sb" style={{ position: "absolute", left: "0", right: "0", bottom: "76px" }}>
              Ask the fan to open the prize ticket
            </p>
            <div style={{ position: "absolute", left: "24px", right: "24px", bottom: "20px" }}>
              <div className="sg full">
                <span className="on">
                  Prize
                </span>
                <span>
                  Quest step
                </span>
                <span>
                  Ticket
                </span>
              </div>
            </div>
          </div>
          <div className="col g16">
            <div className="card col g10" style={{ padding: "16px" }}>
              <div className="rw jb">
                <span className="b">
                  Collectible cans
                </span>
                <span className="mono f14">
                  <span className="lime">
                    212
                  </span>
                  {" of 300"}
                </span>
              </div>
              <div className="pb" style={{ height: "8px", background: "#262050" }}>
                <i style={{ width: "71%", background: "#d4ff3a" }} />
              </div>
              <div className="rw jb f13 mut">
                <span>
                  88 handed out tonight
                </span>
                <span>
                  6 held for fans on their way
                </span>
              </div>
            </div>
            <div className="card" style={{ padding: "16px 18px 8px" }}>
              <div className="rw jb">
                <span className="b">
                  Last scans
                </span>
                <span className="mut f13">
                  88 tonight
                </span>
              </div>
              <div className="rw g12" style={{ padding: "10px 0" }}>
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#4cd3ff", fontSize: "14px" }}>
                  I
                </span>
                <span className="col f1">
                  <span className="b f14">
                    Ioana
                  </span>
                  <span className="mut f12">
                    Collectible can
                  </span>
                </span>
                <span className="col ae">
                  <span className="mono f12 mut">
                    22:12
                  </span>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </div>
              <div className="rw g12" style={{ padding: "10px 0", borderTop: "1px solid #3a3368" }}>
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ffc83a", fontSize: "14px" }}>
                  V
                </span>
                <span className="col f1">
                  <span className="b f14">
                    Vlad
                  </span>
                  <span className="mut f12">
                    Quest step, scan at the stand
                  </span>
                </span>
                <span className="col ae">
                  <span className="mono f12 mut">
                    22:11
                  </span>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </div>
              <div className="rw g12" style={{ padding: "10px 0", borderTop: "1px solid #3a3368" }}>
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ff5b3a", fontSize: "14px" }}>
                  M
                </span>
                <span className="col f1">
                  <span className="b f14">
                    Matei
                  </span>
                  <span className="mut f12">
                    Collectible can
                  </span>
                </span>
                <span className="col ae">
                  <span className="mono f12 mut">
                    22:09
                  </span>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </div>
              <div className="rw g12" style={{ padding: "10px 0", borderTop: "1px solid #3a3368" }}>
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#8c6bff", fontSize: "14px" }}>
                  D
                </span>
                <span className="col f1">
                  <span className="b f14">
                    Dan
                  </span>
                  <span className="mut f12">
                    Code already used
                  </span>
                </span>
                <span className="col ae">
                  <span className="mono f12 mut">
                    22:07
                  </span>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff5a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </span>
              </div>
              <div className="rw g12" style={{ padding: "10px 0", borderTop: "1px solid #3a3368" }}>
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#d4ff3a", fontSize: "14px" }}>
                  R
                </span>
                <span className="col f1">
                  <span className="b f14">
                    Ruxi
                  </span>
                  <span className="mut f12">
                    Collectible can
                  </span>
                </span>
                <span className="col ae">
                  <span className="mono f12 mut">
                    22:05
                  </span>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </div>
            </div>
            <Link className="bt sec full md" href="/crew/valid">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4" />
              </svg>
              Type a code instead
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
