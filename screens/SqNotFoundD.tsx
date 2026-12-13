import Link from "next/link";

// Design: design-ref/SqNotFoundD.dc.html (desktop, 1440)
export default function SqNotFoundD() {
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
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "88px 40px 40px" }}>
        <div style={{ width: "100%", maxWidth: "620px" }}>
          <div className="col ac tc g16">
            <span className="mono lime" style={{ fontSize: "150px", lineHeight: ".9" }}>
              404
            </span>
            <h1 className="dsp f48" style={{ marginTop: "8px" }}>
              This quest has moved on
            </h1>
            <p className="mut f18" style={{ maxWidth: "460px" }}>
              The link is old, or the quest ended. There are plenty more where it came from.
            </p>
          </div>
          <div className="rw jc g12" style={{ marginTop: "28px" }}>
            <Link className="bt md" href="/today">
              Back to today
            </Link>
            <Link className="bt md sec" href="/quests">
              Browse quests
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
