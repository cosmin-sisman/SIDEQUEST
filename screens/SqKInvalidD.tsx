import Link from "next/link";

// Design: design-ref/SqKInvalidD.dc.html (desktop, 1440)
export default function SqKInvalidD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "905px", background: "#100c24", color: "#f7f3ea" }}>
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
          <Link className="cp lg on" href="/crew/scan">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
            </svg>
            Scan
          </Link>
          <Link className="cp lg sur" href="/crew/station">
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
      <div style={{ minHeight: "819px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "28px", background: "#2a0f1c" }}>
        <div className="col ac tc g14">
          <span className="it" style={{ width: "120px", height: "120px", borderRadius: "99px", background: "#ff5a5a" }}>
            <svg aria-hidden="true" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </span>
          <h1 className="dsp f64">
            Do not hand over
          </h1>
          <p className="mut f16">
            This ticket was already used.
          </p>
          <div className="card" style={{ width: "100%", maxWidth: "440px", textAlign: "left" }}>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5a5a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 12a8 8 0 1 0 2.500-5.800L4 8M4 4v4h4M12 8v4l3 2" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Used at 21:52, at this stand
                </span>
                <span className="mut f13">
                  Scanned by Tudor
                </span>
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Same fan, same ticket
                </span>
                <span className="mut f13">
                  Ioana, BRS-7F2K
                </span>
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v11H9l-5 4z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  What to say
                </span>
                <span className="mut f13">
                  This one was already picked up. Check your rewards for other tickets.
                </span>
              </span>
            </div>
          </div>
        </div>
        <div className="rw g12">
          <Link className="bt" href="/crew/scan">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
            </svg>
            Scan again
          </Link>
          <button type="button" className="bt sec">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 3h10v18H7zM11 18h2" />
            </svg>
            Call the stand lead
          </button>
        </div>
      </div>
    </div>
  );
}
