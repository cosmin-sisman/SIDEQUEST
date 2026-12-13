import Link from "next/link";


// Design: design-ref/SqDeletedD.dc.html (desktop, 1440)
export default function SqDeletedD({ date, days }: { date: string; days: number }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="abs" style={{ left: "40px", top: "28px" }}>
        <Link href="/today">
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
        </Link>
      </div>
      <div style={{ minHeight: "900px", display: "flex", alignItems: "center", justifyContent: "center", padding: "96px 40px 64px" }}>
        <div style={{ width: "100%", maxWidth: "620px" }}>
          <div className="col ac tc g16">
            <span className="it glow" style={{ width: "112px", height: "112px", borderRadius: "99px", background: "#a9a3c9" }}>
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <h1 className="dsp f48" style={{ marginTop: "8px" }}>
              Your account is on its way out
            </h1>
            <p className="mut f18" style={{ maxWidth: "460px" }}>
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
          <div className="rw jc g12" style={{ marginTop: "28px" }}>
            <Link className="bt md" href="/login">
              Restore my account
            </Link>
            <Link className="bt md sec" href="/welcome">
              Back to the start
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
