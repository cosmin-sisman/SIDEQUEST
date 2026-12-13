import Link from "next/link";

// Design: design-ref/SqStationD.dc.html (desktop, 1440)
export default function SqStationD() {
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
          <Link className="cp lg sur" href="/crew/scan">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
            </svg>
            Scan
          </Link>
          <Link className="cp lg on" href="/crew/station">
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
        <div className="col g20">
          <div className="gr c4">
            <div className="kpi">
              <span className="rw jb">
                <span className="mut f13 sb">
                  Scans tonight
                </span>
                <span className="f12 sb ok rw g2">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 19V5M6 11l6-6 6 6" />
                  </svg>
                  12 in the last 10 min
                </span>
              </span>
              <span className="dsp f30">
                88
              </span>
              <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
                <path d="M0.0 26.0 L15.0 22.0 L30.0 24.0 L45.0 16.0 L60.0 14.0 L75.0 18.0 L90.0 8.0 L105.0 4.0 L120.0 8.0 L120 30 L0 30 Z" fill="#d4ff3a" opacity="0.14" />
                <path d="M0.0 26.0 L15.0 22.0 L30.0 24.0 L45.0 16.0 L60.0 14.0 L75.0 18.0 L90.0 8.0 L105.0 4.0 L120.0 8.0" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <div className="kpi">
              <span className="rw jb">
                <span className="mut f13 sb">
                  Cans left
                </span>
              </span>
              <span className="dsp f30">
                212
                <span className="f14 mut sb" style={{ marginLeft: "4px" }}>
                  of 300
                </span>
              </span>
            </div>
            <div className="kpi">
              <span className="rw jb">
                <span className="mut f13 sb">
                  Queue right now
                </span>
                <span className="f12 sb ok rw g2">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 19V5M6 11l6-6 6 6" />
                  </svg>
                  about 3 min
                </span>
              </span>
              <span className="dsp f30">
                7
                <span className="f14 mut sb" style={{ marginLeft: "4px" }}>
                  fans
                </span>
              </span>
            </div>
            <div className="kpi">
              <span className="rw jb">
                <span className="mut f13 sb">
                  Refused scans
                </span>
              </span>
              <span className="dsp f30">
                3
                <span className="f14 mut sb" style={{ marginLeft: "4px" }}>
                  today
                </span>
              </span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr)", gap: "20px", alignItems: "start" }}>
            <div className="col g20">
              <div className="card col g12" style={{ padding: "18px" }}>
                <div className="rw jb">
                  <span className="col">
                    <span className="b f16">
                      {"Tonight's drop"}
                    </span>
                    <span className="mut f13">
                      Collectible cans, for fans who finish the recipe
                    </span>
                  </span>
                  <span className="cp ok">
                    Open
                  </span>
                </div>
                <div className="pb" style={{ height: "10px", background: "#262050" }}>
                  <i style={{ width: "71%", background: "#d4ff3a" }} />
                </div>
                <div className="rw jb f13">
                  <span className="mut">
                    212 left, 6 held
                  </span>
                  <span className="mut">
                    At this pace it runs out around 00:40
                  </span>
                </div>
                <div className="rw g10">
                  <button type="button" className="bt sec md">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 4v16M17 4v16" />
                    </svg>
                    Pause the drop
                  </button>
                  <button type="button" className="bt line md">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
                    </svg>
                    Ask for a restock
                  </button>
                </div>
              </div>
              <section className="card" style={{ padding: "18px" }}>
                <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                  <div className="col g2">
                    <h2 className="b f16">
                      Scans by hour
                    </h2>
                  </div>
                  <span className="mut f13">
                    Busiest right after a set ends
                  </span>
                </div>
                <svg role="img" aria-label="Bar chart" viewBox="0 0 420 150" style={{ width: "100%", height: "auto" }}>
                  <rect x="12.2" y="109.9" width="45.5" height="18.1" rx="6.0" fill="#8c6bff" />
                  <text x="35.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">
                    18
                  </text>
                  <rect x="82.2" y="87.3" width="45.5" height="40.7" rx="6.0" fill="#8c6bff" />
                  <text x="105.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">
                    19
                  </text>
                  <rect x="152.2" y="64.7" width="45.5" height="63.3" rx="6.0" fill="#8c6bff" />
                  <text x="175.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">
                    20
                  </text>
                  <rect x="222.2" y="28.6" width="45.5" height="99.4" rx="6.0" fill="#8c6bff" />
                  <text x="245.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">
                    21
                  </text>
                  <rect x="292.2" y="6.0" width="45.5" height="122.0" rx="6.0" fill="#d4ff3a" />
                  <text x="315.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">
                    22
                  </text>
                  <rect x="362.2" y="73.8" width="45.5" height="54.2" rx="6.0" fill="#8c6bff" />
                  <text x="385.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">
                    23
                  </text>
                </svg>
              </section>
            </div>
            <section className="card" style={{ padding: "18px" }}>
              <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                <div className="col g2">
                  <h2 className="b f16">
                    Last scans
                  </h2>
                </div>
                <a className="sb f14 lime rw g4" href="#">
                  All 88
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </a>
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
            </section>
            <section className="card" style={{ padding: "18px" }}>
              <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                <div className="col g2">
                  <h2 className="b f16">
                    On this stand
                  </h2>
                </div>
              </div>
              <div className="rw g12" style={{ padding: "8px 0" }}>
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ffc83a", fontSize: "14px" }}>
                  T
                </span>
                <span className="col f1">
                  <span className="b f14">
                    Tudor
                  </span>
                  <span className="mut f12">
                    Scanning
                  </span>
                </span>
                <span className="cp sm ">
                  46 scans
                </span>
              </div>
              <div className="rw g12" style={{ padding: "8px 0" }}>
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#4cd3ff", fontSize: "14px" }}>
                  E
                </span>
                <span className="col f1">
                  <span className="b f14">
                    Elena
                  </span>
                  <span className="mut f12">
                    Scanning
                  </span>
                </span>
                <span className="cp sm ">
                  42 scans
                </span>
              </div>
              <div className="rw g12" style={{ padding: "8px 0" }}>
                <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#8c6bff", fontSize: "14px" }}>
                  P
                </span>
                <span className="col f1">
                  <span className="b f14">
                    Paul
                  </span>
                  <span className="mut f12">
                    Stand lead
                  </span>
                </span>
                <span className="cp sm busy">
                  On break
                </span>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
