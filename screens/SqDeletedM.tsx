import Link from "next/link";


// Design: design-ref/SqDeletedM.dc.html (phone, 390)
export default function SqDeletedM({ date, days }: { date: string; days: number }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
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
      </div>
      <div className="col jc" style={{ height: "600px", padding: "0 28px" }}>
        <div className="col ac tc g16">
          <span className="it glow" style={{ width: "96px", height: "96px", borderRadius: "99px", background: "#a9a3c9" }}>
            <svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <h1 className="dsp f36" style={{ marginTop: "8px" }}>
            Your account is on its way out
          </h1>
          <p className="mut f16" style={{ maxWidth: "310px" }}>
            You are signed out on every device. Change your mind in the next 30 days and everything comes back.
          </p>
          <div className="card rw jb" style={{ padding: "14px 18px", width: "100%", maxWidth: "400px" }}>
            <span className="col as">
              <span className="mut f13">
                Erased for good on
              </span>
              <span className="dsp f22">
                {date}
              </span>
            </span>
            <span className="rel" style={{ width: "56px", height: "56px", display: "block", flexShrink: "0" }}>
              <svg aria-hidden="true" width="56" height="56">
                <circle cx="28.0" cy="28.0" r="25.0" fill="none" stroke="#262050" strokeWidth="6" />
                <circle cx="28.0" cy="28.0" r="25.0" fill="none" stroke="#ff5a5a" strokeWidth="6" strokeLinecap="round" strokeDasharray="4.7 157.1" transform="rotate(-90 28.0 28.0)" />
              </svg>
              <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <span className="mono f13">
                  {`${days}d`}
                </span>
              </span>
            </span>
          </div>
        </div>
      </div>
      <div className="mfoot colf">
        <Link className="bt full" href="/login">
          Restore my account
        </Link>
        <Link className="bt full sec" href="/welcome">
          Back to the start
        </Link>
      </div>
    </div>
  );
}
