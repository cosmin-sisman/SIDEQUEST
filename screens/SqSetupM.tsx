import Link from "next/link";

// Design: design-ref/SqSetupM.dc.html (phone, 390)
export default function SqSetupM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="rw g14">
          <Link className="ib" href="/verify" aria-label="Back">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </Link>
          <div className="f1">
            <div className="rw" style={{ gap: "5px" }}>
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
            </div>
          </div>
          <span className="mut f13 sb">
            1 of 4
          </span>
        </div>
        <div className="col g8" style={{ marginTop: "24px" }}>
          <h1 className="dsp f36">
            What should we call you?
          </h1>
          <p className="mut f16">
            Friends see your first name and your colour. Nothing else.
          </p>
        </div>
        <div className="rw g16" style={{ marginTop: "24px" }}>
          <span className="av" aria-hidden="true" style={{ width: "84px", height: "84px", background: "#d4ff3a", fontSize: "35px" }}>
            A
          </span>
          <div className="col g10">
            <span className="lab">
              Your colour
            </span>
            <div className="rw g8">
              <span className="av ring" style={{ width: "34px", height: "34px", background: "#d4ff3a", fontSize: "16px" }}>
                A
              </span>
              <span className="av" style={{ width: "34px", height: "34px", background: "#4cd3ff", fontSize: "16px" }} />
              <span className="av" style={{ width: "34px", height: "34px", background: "#ffc83a", fontSize: "16px" }} />
              <span className="av" style={{ width: "34px", height: "34px", background: "#ff5b3a", fontSize: "16px" }} />
              <span className="av" style={{ width: "34px", height: "34px", background: "#8c6bff", fontSize: "16px" }} />
            </div>
          </div>
        </div>
        <div className="col g14" style={{ marginTop: "22px" }}>
          <div className="fld">
            <span className="lab">
              First name
            </span>
            <div className="inp on">
              <span className="f1">
                Ana
              </span>
            </div>
          </div>
          <div className="gr c2">
            <div className="fld">
              <span className="lab">
                Birthday
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                </svg>
                <span className="f1">
                  14 March 2004
                </span>
              </div>
            </div>
            <div className="fld">
              <span className="lab">
                City
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span className="f1">
                  Bucharest
                </span>
              </div>
            </div>
          </div>
          <div className="rw g10 f13 mut">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
            </svg>
            Your birthday only checks that you are 16 or older.
          </div>
        </div>
      </div>
      <div className="mfoot">
        <Link className="bt full" href="/tastes">
          Continue
        </Link>
      </div>
    </div>
  );
}
