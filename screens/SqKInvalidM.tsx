import Link from "next/link";

// Design: design-ref/SqKInvalidM.dc.html (phone, 390)
export default function SqKInvalidM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#2a0f1c", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="col jc" style={{ height: "660px", padding: "0 24px" }}>
        <div className="col ac tc g14">
          <span className="it" style={{ width: "96px", height: "96px", borderRadius: "99px", background: "#ff5a5a" }}>
            <svg aria-hidden="true" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </span>
          <h1 className="dsp f40">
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
      </div>
      <div className="mfoot colf">
        <Link className="bt full" href="/crew/scan">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
          </svg>
          Scan again
        </Link>
        <button type="button" className="bt full sec">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 3h10v18H7zM11 18h2" />
          </svg>
          Call the stand lead
        </button>
      </div>
    </div>
  );
}
