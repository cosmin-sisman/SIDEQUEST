import Link from "next/link";

// Design: design-ref/SqKSignInM.dc.html (phone, 390)
export default function SqKSignInM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd">
        <span className="rw g10">
          <span className="it" style={{ width: "30px", height: "30px", borderRadius: "9px", background: "#d4ff3a" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
            </svg>
          </span>
          <span className="dsp" style={{ fontSize: "19px", color: "#f7f3ea" }}>
            sidequest
          </span>
        </span>
        <span className="cp vio">
          Crew
        </span>
      </div>
      <div className="px" style={{ paddingTop: "36px" }}>
        <div className="col g8">
          <h1 className="dsp f36">
            Start your shift
          </h1>
          <p className="mut f16">
            Type the code of your stand and your own PIN.
          </p>
        </div>
        <div className="col g14" style={{ marginTop: "24px" }}>
          <div className="fld">
            <span className="lab">
              Stand code
            </span>
            <div className="inp on">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
              </svg>
              <span className="f1">
                BRISA-02
              </span>
            </div>
            <span className="f12 mut">
              Brisa stand, next to the Small Stage
            </span>
          </div>
          <div className="fld">
            <span className="lab">
              Your PIN
            </span>
            <div className="rw g8 jc">
              <span className="otp mono" style={{ width: "62px" }}>
                4
              </span>
              <span className="otp mono" style={{ width: "62px" }}>
                8
              </span>
              <span className="otp mono" style={{ width: "62px" }}>
                2
              </span>
              <span className="otp mono" style={{ width: "62px" }}>
                1
              </span>
            </div>
          </div>
        </div>
        <div className="card rw g12" style={{ padding: "12px 14px", marginTop: "20px" }}>
          <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#ffc83a", fontSize: "16px" }}>
            T
          </span>
          <span className="col f1">
            <span className="b">
              Tudor, crew
            </span>
            <span className="mut f13">
              Shift 18:00 to 02:00
            </span>
          </span>
          <span className="cp sm ok">
            Can scan and hand out
          </span>
        </div>
      </div>
      <div className="mfoot">
        <Link className="bt full" href="/crew/scan">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
          </svg>
          Start scanning
        </Link>
      </div>
    </div>
  );
}
