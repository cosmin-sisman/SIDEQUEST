import Link from "next/link";
import { media } from "@/lib/media";
import { BrandTabBar } from "@/components/shell/BrandTabBar";

// Design: design-ref/SqBHomeM.dc.html (phone, 390)
export default function SqBHomeM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "1459px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="cmtop">
        <span className="it dsp f16" style={{ width: "36px", height: "36px", borderRadius: "11px", background: "#ff5b3a", color: "#100c24" }}>
          b
        </span>
        <div className="col f1">
          <span className="dsp f20 el">
            Brisa
          </span>
          <span className="mut f12 el">
            Partner at Aurora Summer
          </span>
        </div>
        <button type="button" className="ib sm line" aria-label="Alerts">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
          </svg>
        </button>
      </div>
      <div className="col g16" style={{ padding: "16px" }}>
        <div className="gr c2">
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">
                Fans who saw Brisa quests
              </span>
              <span className="f12 sb ok rw g2">
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>
                14%
              </span>
            </span>
            <span className="dsp f30">
              6,420
            </span>
            <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
              <path d="M0.0 26.0 L20.0 24.4 L40.0 21.1 L60.0 17.9 L80.0 13.4 L100.0 8.9 L120.0 4.0 L120 30 L0 30 Z" fill="#d4ff3a" opacity="0.14" />
              <path d="M0.0 26.0 L20.0 24.4 L40.0 21.1 L60.0 17.9 L80.0 13.4 L100.0 8.9 L120.0 4.0" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">
                Started a Brisa quest
              </span>
            </span>
            <span className="dsp f30">
              412
            </span>
            <svg aria-hidden="true" width="120" height="30" viewBox="0 0 120 30" preserveAspectRatio="none" style={{ width: "100%", height: "30px" }}>
              <path d="M0.0 26.0 L20.0 24.9 L40.0 22.1 L60.0 18.9 L80.0 14.4 L100.0 9.5 L120.0 4.0 L120 30 L0 30 Z" fill="#8c6bff" opacity="0.14" />
              <path d="M0.0 26.0 L20.0 24.9 L40.0 22.1 L60.0 18.9 L80.0 14.4 L100.0 9.5 L120.0 4.0" fill="none" stroke="#8c6bff" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">
                Cans handed out
              </span>
            </span>
            <span className="dsp f30">
              88
              <span className="f14 mut sb" style={{ marginLeft: "4px" }}>
                of 300
              </span>
            </span>
          </div>
          <div className="kpi">
            <span className="rw jb">
              <span className="mut f13 sb">
                Time at the stand
              </span>
              <span className="f12 sb ok rw g2">
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>
                50 s before quests
              </span>
            </span>
            <span className="dsp f30">
              3:40
              <span className="f14 mut sb" style={{ marginLeft: "4px" }}>
                min
              </span>
            </span>
          </div>
        </div>
        <div className="card vio col g8" style={{ padding: "18px" }}>
          <span className="f13 sb rw g6">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
            </svg>
            What changed
          </span>
          <span className="dsp f24">
            Fans stay 3 minutes 40 at the stand. Before quests it was 50 seconds.
          </span>
          <span className="f13 sb">
            Most of that time is step 3, the quiz about the recipe.
          </span>
        </div>
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">
                Your quests
              </h2>
            </div>
            <Link className="bt xs" href="/brand/new">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              New quest
            </Link>
          </div>
          <Link className="rw g12" href="/brand/report" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
            <img className="th" src={media("956a62b6bd3f14b4d1e88fe73083564d.jpg")} alt="" style={{ width: "52px", height: "52px", borderRadius: "13px", objectPosition: "center" }} />
            <span className="col f1 g2">
              <span className="rw g8 wr">
                <span className="b">
                  {"Brisa's secret recipe"}
                </span>
                <span className="cp sm ok">
                  Live
                </span>
              </span>
              <span className="mut f13">
                Chain, 4 steps, ends with the can
              </span>
            </span>
            <span className="col ae">
              <span className="mono f15">
                412
              </span>
              <span className="mut f12">
                started
              </span>
            </span>
          </Link>
          <Link className="rw g12" href="/brand/report" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
            <img className="th" src={media("5c18b59d7037565d226a890512a7f3ce.jpg")} alt="" style={{ width: "52px", height: "52px", borderRadius: "13px", objectPosition: "center" }} />
            <span className="col f1 g2">
              <span className="rw g8 wr">
                <span className="b">
                  Late show at the Lake Stage
                </span>
                <span className="cp sm busy">
                  In review
                </span>
              </span>
              <span className="mut f13">
                Sent to Northlight Events at 21:58
              </span>
            </span>
            <span className="col ae">
              <span className="mono f15" />
              <span className="mut f12">
                waiting
              </span>
            </span>
          </Link>
          <Link className="rw g12" href="/brand/report" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
            <img className="th" src={media("2fbc80903338b6710bf74943e92a5fc0.jpg")} alt="" style={{ width: "52px", height: "52px", borderRadius: "13px", objectPosition: "center" }} />
            <span className="col f1 g2">
              <span className="rw g8 wr">
                <span className="b">
                  Summer in a can
                </span>
                <span className="cp sm ">
                  Draft
                </span>
              </span>
              <span className="mut f13">
                Hidden code under the cap
              </span>
            </span>
            <span className="col ae">
              <span className="mono f15" />
              <span className="mut f12">
                not sent
              </span>
            </span>
          </Link>
        </section>
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">
                Stock
              </h2>
            </div>
            <span className="cp sm ok">
              Open
            </span>
          </div>
          <div className="col g10">
            <div className="rw jb">
              <span className="b f14">
                Collectible cans
              </span>
              <span className="mono f14">
                <span className="lime">
                  212
                </span>
                {" of 300"}
              </span>
            </div>
            <div className="pb" style={{ height: "10px", background: "#262050" }}>
              <i style={{ width: "71%", background: "#d4ff3a" }} />
            </div>
            <div className="rw jb f13 mut">
              <span>
                6 held for fans on their way
              </span>
              <span>
                Runs out around 00:40
              </span>
            </div>
            <button type="button" className="bt sm sec full">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add stock
            </button>
          </div>
        </section>
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">
                Scans at the stand
              </h2>
            </div>
            <span className="mut f13">
              Saturday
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
      <BrandTabBar active="Home" />
    </div>
  );
}
