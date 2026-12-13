// Stand dashboard (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqStationM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "1275px" } as CSSProperties}>
      <div className="cmtop">
        <span className="cp coral dsp f14">{"brisa"}</span>
        <div className="col f1">
          <span className="dsp f20 el">{"Brisa stand"}</span>
          <span className="mut f12 el">{"Saturday, shift until 02:00"}</span>
        </div>
      </div>
      <div className="col g14" style={{ padding: "16px" }}>
        <div className="gr c2">
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">{"Scans tonight"}</span>
              <span className="f12 sb ok rw g2">
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>
                {"12"}
              </span>
            </span>
            <span className="dsp f30">{"88"}</span>
            <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
              <path d="M0.0 26.0 L15.0 22.0 L30.0 24.0 L45.0 16.0 L60.0 14.0 L75.0 18.0 L90.0 8.0 L105.0 4.0 L120.0 8.0 L120 30 L0 30 Z" fill="#d4ff3a" opacity="0.14" />
              <path d="M0.0 26.0 L15.0 22.0 L30.0 24.0 L45.0 16.0 L60.0 14.0 L75.0 18.0 L90.0 8.0 L105.0 4.0 L120.0 8.0" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">{"Cans left"}</span>
            </span>
            <span className="dsp f30">
              {"212"}
              <span className="f14 mut sb" style={{ marginLeft: "4px" }}>{"of 300"}</span>
            </span>
          </div>
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">{"Queue"}</span>
              <span className="f12 sb ok rw g2">
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>
                {"3 min"}
              </span>
            </span>
            <span className="dsp f30">
              {"7"}
              <span className="f14 mut sb" style={{ marginLeft: "4px" }}>{"fans"}</span>
            </span>
          </div>
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">{"Refused scans"}</span>
            </span>
            <span className="dsp f30">
              {"3"}
              <span className="f14 mut sb" style={{ marginLeft: "4px" }}>{"today"}</span>
            </span>
          </div>
        </div>
        <div className="card col g12" style={{ padding: "18px" }}>
          <div className="rw jb">
            <span className="col">
              <span className="b f16">{"Tonight's drop"}</span>
              <span className="mut f13">{"Collectible cans, for fans who finish the recipe"}</span>
            </span>
            <span className="cp ok">{"Open"}</span>
          </div>
          <div className="pb" style={{ height: "10px", background: "#262050" }}>
            <i style={{ width: "71%", background: "#d4ff3a" }} />
          </div>
          <div className="rw jb f13">
            <span className="mut">{"212 left, 6 held"}</span>
            <span className="mut">{"At this pace it runs out around 00:40"}</span>
          </div>
          <div className="col g8">
            <button type="button" className="bt sec md full">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 4v16M17 4v16" />
              </svg>
              {"Pause the drop"}
            </button>
            <button type="button" className="bt line md full">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
              </svg>
              {"Ask for a restock"}
            </button>
          </div>
        </div>
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">{"Scans by hour"}</h2>
            </div>
            <span className="mut f13">{"Busiest right after a set ends"}</span>
          </div>
          <svg role="img" aria-label="Bar chart" viewBox="0 0 420 150" style={{ width: "100%", height: "auto" }}>
            <rect x="12.2" y="109.9" width="45.5" height="18.1" rx="6.0" fill="#8c6bff" />
            <text x="35.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"18"}</text>
            <rect x="82.2" y="87.3" width="45.5" height="40.7" rx="6.0" fill="#8c6bff" />
            <text x="105.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"19"}</text>
            <rect x="152.2" y="64.7" width="45.5" height="63.3" rx="6.0" fill="#8c6bff" />
            <text x="175.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"20"}</text>
            <rect x="222.2" y="28.6" width="45.5" height="99.4" rx="6.0" fill="#8c6bff" />
            <text x="245.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"21"}</text>
            <rect x="292.2" y="6.0" width="45.5" height="122.0" rx="6.0" fill="#d4ff3a" />
            <text x="315.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"22"}</text>
            <rect x="362.2" y="73.8" width="45.5" height="54.2" rx="6.0" fill="#8c6bff" />
            <text x="385.0" y="145" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{"23"}</text>
          </svg>
        </section>
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">{"Last scans"}</h2>
            </div>
            <a className="sb f14 lime rw g4" href="#">
              {"All 88"}
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          <div className="rw g12" style={{ padding: "10px 0" }}>
            <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#4cd3ff", fontSize: "14px" }}>{"I"}</span>
            <span className="col f1">
              <span className="b f14">{"Ioana"}</span>
              <span className="mut f12">{"Collectible can"}</span>
            </span>
            <span className="col ae">
              <span className="mono f12 mut">{"22:12"}</span>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          </div>
          <div className="rw g12" style={{ padding: "10px 0", borderTop: "1px solid #3a3368" }}>
            <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ffc83a", fontSize: "14px" }}>{"V"}</span>
            <span className="col f1">
              <span className="b f14">{"Vlad"}</span>
              <span className="mut f12">{"Quest step, scan at the stand"}</span>
            </span>
            <span className="col ae">
              <span className="mono f12 mut">{"22:11"}</span>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          </div>
          <div className="rw g12" style={{ padding: "10px 0", borderTop: "1px solid #3a3368" }}>
            <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#ff5b3a", fontSize: "14px" }}>{"M"}</span>
            <span className="col f1">
              <span className="b f14">{"Matei"}</span>
              <span className="mut f12">{"Collectible can"}</span>
            </span>
            <span className="col ae">
              <span className="mono f12 mut">{"22:09"}</span>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          </div>
          <div className="rw g12" style={{ padding: "10px 0", borderTop: "1px solid #3a3368" }}>
            <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#8c6bff", fontSize: "14px" }}>{"D"}</span>
            <span className="col f1">
              <span className="b f14">{"Dan"}</span>
              <span className="mut f12">{"Code already used"}</span>
            </span>
            <span className="col ae">
              <span className="mono f12 mut">{"22:07"}</span>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff5a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </span>
          </div>
          <div className="rw g12" style={{ padding: "10px 0", borderTop: "1px solid #3a3368" }}>
            <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#d4ff3a", fontSize: "14px" }}>{"R"}</span>
            <span className="col f1">
              <span className="b f14">{"Ruxi"}</span>
              <span className="mut f12">{"Collectible can"}</span>
            </span>
            <span className="col ae">
              <span className="mono f12 mut">{"22:05"}</span>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          </div>
        </section>
      </div>
      <nav className="tabbar" aria-label="Main">
        <A to="SqKScanM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
          </svg>
          <span>{"Scan"}</span>
        </A>
        <A to="SqStationM" className="tab on">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
          </svg>
          <span>{"Stand"}</span>
        </A>
        <A to="SqKSignInM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="4" />
            <path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6" />
          </svg>
          <span>{"Shift"}</span>
        </A>
      </nav>
    </div>
  )
}
