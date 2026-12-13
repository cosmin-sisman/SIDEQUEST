import Link from "next/link";

// Design: design-ref/SqKValidM.dc.html (phone, 390)
export default function SqKValidM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#d4ff3a", color: "#100c24", paddingBottom: "132px" }}>
      <div className="col jc" style={{ height: "640px", padding: "0 24px" }}>
        <div className="col ac tc g14">
          <span className="it" style={{ width: "96px", height: "96px", borderRadius: "99px", background: "#100c24" }}>
            <svg aria-hidden="true" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <h1 className="dsp f40" style={{ color: "#100c24" }}>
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
      </div>
      <div className="mfoot colf clear">
        <Link className="bt full dark" href="/crew/scan">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
          </svg>
          Next scan
        </Link>
        <Link className="bt full ghost" href="/crew/scan" style={{ color: "#100c24" }}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12" />
          </svg>
          Undo, wrong item
        </Link>
      </div>
    </div>
  );
}
