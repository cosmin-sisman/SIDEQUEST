import Link from "next/link";

// Design: design-ref/SqPCodeM.dc.html (phone, 390)
export default function SqPCodeM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/quests/chain" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="cp">
          Step 2 of 4
        </span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <h1 className="dsp f30">
          Type the code under the cap
        </h1>
        <p className="mut f15">
          Three Brisa caps hide a code. You have found 1 of 3.
        </p>
      </div>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="col g20">
          <div className="rw g8 jc">
            <span className="otp mono" style={{ width: "48px" }}>
              R
            </span>
            <span className="otp mono" style={{ width: "48px" }}>
              4
            </span>
            <span className="otp mono" style={{ width: "48px" }}>
              M
            </span>
            <span className="otp mono on" style={{ width: "48px" }} />
            <span className="otp mono" style={{ width: "48px" }} />
            <span className="otp mono" style={{ width: "48px" }} />
          </div>
          <p className="mut f13 tc">
            Codes are six letters and numbers. 3 tries left.
          </p>
          <div className="card">
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  First cap
                </span>
                <span className="mut f13">
                  B7K2QF, found at the bar
                </span>
              </span>
              <span className="cp sm ok">
                Counted
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12V4h8l10 10-8 8z" />
                  <circle cx="7.500" cy="8.500" r="1.500" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Second cap
                </span>
                <span className="mut f13">
                  Type it below
                </span>
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#a9a3c9" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Third cap
                </span>
                <span className="mut f13">
                  One more drink to go
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <Link className="bt grow off" href="/outcome/success">
          Check the code
        </Link>
      </div>
    </div>
  );
}
