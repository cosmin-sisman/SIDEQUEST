import Link from "next/link";

// Design: design-ref/SqNotFoundM.dc.html (phone, 390)
export default function SqNotFoundM() {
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
      <div className="col jc" style={{ minHeight: "calc(100dvh - 262px)", padding: "0 28px" }}>
        <div className="col ac tc g16">
          <span className="mono lime" style={{ fontSize: "104px", lineHeight: ".9" }}>
            404
          </span>
          <h1 className="dsp f36" style={{ marginTop: "8px" }}>
            This quest has moved on
          </h1>
          <p className="mut f16" style={{ maxWidth: "310px" }}>
            The link is old, or the quest ended. There are plenty more where it came from.
          </p>
        </div>
      </div>
      <div className="mfoot colf">
        <Link className="bt full" href="/today">
          Back to today
        </Link>
        <Link className="bt full sec" href="/quests">
          Browse quests
        </Link>
      </div>
    </div>
  );
}
