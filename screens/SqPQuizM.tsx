import Link from "next/link";

// Design: design-ref/SqPQuizM.dc.html (phone, 390)
export default function SqPQuizM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/today" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="cp">
          Daily
        </span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <h1 className="dsp f30">
          Question two
        </h1>
      </div>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="col g20">
          <div className="rw g12">
            <div className="f1">
              <div className="rw" style={{ gap: "5px" }}>
                <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
                <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
              </div>
            </div>
            <span className="mono f14 mut">
              2/3
            </span>
          </div>
          <div className="rw g16" style={{ marginTop: "8px" }}>
            <span className="rel" style={{ width: "72px", height: "72px", display: "block", flexShrink: "0" }}>
              <svg aria-hidden="true" width="72" height="72">
                <circle cx="36.0" cy="36.0" r="32.0" fill="none" stroke="#262050" strokeWidth="8" />
                <circle cx="36.0" cy="36.0" r="32.0" fill="none" stroke="#ffc83a" strokeWidth="8" strokeLinecap="round" strokeDasharray="120.6 201.1" transform="rotate(-90 36.0 36.0)" />
              </svg>
              <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <span className="mono f20">
                  0:09
                </span>
              </span>
            </span>
            <h2 className="dsp f24 f1">
              How many stages does Aurora have this year?
            </h2>
          </div>
          <div className="gr c2" style={{ gap: "10px" }}>
            <span className="card col g6" style={{ padding: "16px", borderRadius: "20px" }}>
              <span className="mono f12 mut">
                A
              </span>
              <span className="dsp f28">
                Four
              </span>
            </span>
            <span className="card col g6" style={{ padding: "16px", borderRadius: "20px" }}>
              <span className="mono f12 mut">
                B
              </span>
              <span className="dsp f28">
                Five
              </span>
            </span>
            <span className="card sel col g6" style={{ padding: "16px", borderRadius: "20px" }}>
              <span className="mono f12 mut">
                C
              </span>
              <span className="dsp f28">
                Six
              </span>
            </span>
            <span className="card col g6" style={{ padding: "16px", borderRadius: "20px" }}>
              <span className="mono f12 mut">
                D
              </span>
              <span className="dsp f28">
                Eight
              </span>
            </span>
          </div>
          <p className="mut f13 tc">
            2 of 3 right is enough. Leaving the app counts as a miss.
          </p>
        </div>
      </div>
      <div className="mfoot">
        <Link className="bt grow" href="/outcome/success">
          Lock in C
        </Link>
      </div>
    </div>
  );
}
