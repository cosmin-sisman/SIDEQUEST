import Link from "next/link";

// Design: design-ref/SqPMoveM.dc.html (phone, 390)
export default function SqPMoveM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/quests/weekly" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="cp">
          Weekly
        </span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <h1 className="dsp f30">
          Your activity this week
        </h1>
        <p className="mut f15">
          From your activity tracker, last synced 12 min ago.
        </p>
      </div>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="col g12">
          <div className="card" style={{ padding: "16px" }}>
            <div className="rw jb">
              <span className="b f17">
                6.4 of 10 km
              </span>
              <span className="mut f13">
                3 sessions counted
              </span>
            </div>
            <div style={{ marginTop: "10px" }}>
              <div className="pb" style={{ height: "10px", background: "#262050" }}>
                <i style={{ width: "64%", background: "#d4ff3a" }} />
              </div>
            </div>
          </div>
          <div className="card">
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="13" cy="4" r="2" />
                  <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Morning run
                </span>
                <span className="mut f13">
                  Monday
                </span>
              </span>
              <span className="mono f14 lime">
                2.1 km
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="13" cy="4" r="2" />
                  <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Lakeside loop
                </span>
                <span className="mut f13">
                  Wednesday
                </span>
              </span>
              <span className="mono f14 lime">
                3.0 km
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="13" cy="4" r="2" />
                  <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Walk home
                </span>
                <span className="mut f13">
                  Thursday
                </span>
              </span>
              <span className="mono f14 lime">
                1.3 km
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5a5a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M5.600 5.600l12.800 12.800" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  4.8 km in 9 minutes
                </span>
                <span className="mut f13">
                  Thursday, faster than a run
                </span>
              </span>
              <span className="cp sm bad">
                Not counted
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <button type="button" className="bt grow">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 11a8 8 0 0 0-14.500-4.500L4 8M4 4v4h4M4 13a8 8 0 0 0 14.500 4.500L20 16M20 20v-4h-4" />
          </svg>
          Sync now
        </button>
      </div>
    </div>
  );
}
