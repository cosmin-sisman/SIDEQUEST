import Link from "next/link";

// Design: design-ref/SqKValidD.dc.html (desktop, 1440)
export default function SqKValidD() {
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
      <div style={{ minHeight: "819px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "28px", background: "#d4ff3a" }}>
        <div className="col ac tc g14">
          <span className="it" style={{ width: "120px", height: "120px", borderRadius: "99px", background: "#100c24" }}>
            <svg aria-hidden="true" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <h1 className="dsp f64" style={{ color: "#100c24" }}>
            Hand over 1 can
          </h1>
          <p className="f16 sb" style={{ color: "#100c24", opacity: ".75" }}>
            Valid ticket. It is now marked as used.
          </p>
          <div className="card rw g12" style={{ padding: "12px 14px", background: "rgba(16,12,36,.1)", borderColor: "transparent", width: "100%", maxWidth: "380px" }}>
            <span className="av" aria-hidden="true" style={{ width: "44px", height: "44px", background: "#100c24", color: "#d4ff3a", fontSize: "18px" }}>
              A
            </span>
            <span className="col f1 as">
              <span className="b ink">
                Ana
              </span>
              <span className="f13 sb ink" style={{ opacity: ".7" }}>
                {"Brisa's secret recipe, step 4 of 4"}
              </span>
            </span>
            <span className="mono f13 ink">
              BRS-7F2K
            </span>
          </div>
          <div className="rw g10">
            <span className="cp dark mono">
              211 left
            </span>
            <span className="cp onl">
              89 tonight
            </span>
          </div>
        </div>
        <div className="rw g12">
          <Link className="bt dark" href="/crew/scan">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
            </svg>
            Next scan
          </Link>
          <Link className="bt md ghost" href="/crew/scan" style={{ color: "#100c24" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12" />
            </svg>
            Undo, wrong item
          </Link>
        </div>
      </div>
    </div>
  );
}
