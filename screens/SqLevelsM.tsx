import Link from "next/link";

// Design: design-ref/SqLevelsM.dc.html (phone, 390)
export default function SqLevelsM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "930px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/profile" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span className="b f16">
          Levels
        </span>
        <span style={{ width: "44px" }} />
      </div>
      <div className="px col g12" style={{ paddingTop: "18px" }}>
        <div className="card vio col g12" style={{ padding: "20px", position: "relative", overflow: "hidden" }}>
          <span className="it" style={{ position: "absolute", right: "18px", top: "18px", width: "60px", height: "60px", borderRadius: "99px", background: "#100c24" }}>
            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z" />
            </svg>
          </span>
          <span className="f13 sb">
            Your level
          </span>
          <span className="dsp f56">
            Silver
          </span>
          <div className="rw jb f14 sb">
            <span className="mono">
              2,180 XP
            </span>
            <span>
              820 XP to Gold
            </span>
          </div>
          <div className="pb" style={{ height: "10px", background: "rgba(16,12,36,.16)" }}>
            <i style={{ width: "59%", background: "#100c24" }} />
          </div>
        </div>
        <div className="card col g12" style={{ padding: "16px" }}>
          <div className="rw g12">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#d99a6c", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="15" r="5" />
                <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
              </svg>
            </span>
            <span className="col f1">
              <span className="dsp f22">
                Bronze
              </span>
              <span className="mut f13">
                from 0 XP
              </span>
            </span>
            <span className="cp sm ok">
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              Reached
            </span>
          </div>
          <div className="col g6">
            <span className="rw g8 f14">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              Play every quest
            </span>
            <span className="rw g8 f14">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              Earn points and prizes
            </span>
          </div>
        </div>
        <div className="card sel col g12" style={{ padding: "16px" }}>
          <div className="rw g12">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#c9cbe0", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="15" r="5" />
                <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
              </svg>
            </span>
            <span className="col f1">
              <span className="dsp f22">
                Silver
              </span>
              <span className="mut f13">
                from 1,000 XP
              </span>
            </span>
            <span className="cp sm lime">
              You are here
            </span>
          </div>
          <div className="col g6">
            <span className="rw g8 f14">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              Fast lane at partner bars
            </span>
            <span className="rw g8 f14">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              One bonus weekly quest
            </span>
          </div>
        </div>
        <div className="card col g12" style={{ padding: "16px" }}>
          <div className="rw g12">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#ffc83a", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="15" r="5" />
                <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
              </svg>
            </span>
            <span className="col f1">
              <span className="dsp f22">
                Gold
              </span>
              <span className="mut f13">
                from 3,000 XP
              </span>
            </span>
            <span className="mono f13 mut">
              3,000 XP
            </span>
          </div>
          <div className="col g6">
            <span className="rw g8 f14 mut">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
              </svg>
              VIP viewing deck at events
            </span>
            <span className="rw g8 f14 mut">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
              </svg>
              Drops open 10 minutes early for you
            </span>
          </div>
        </div>
        <div className="card col g12" style={{ padding: "16px" }}>
          <div className="rw g12">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#4cd3ff", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="15" r="5" />
                <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
              </svg>
            </span>
            <span className="col f1">
              <span className="dsp f22">
                Platinum
              </span>
              <span className="mut f13">
                from 7,000 XP
              </span>
            </span>
            <span className="mono f13 mut">
              7,000 XP
            </span>
          </div>
          <div className="col g6">
            <span className="rw g8 f14 mut">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
              </svg>
              Backstage tours
            </span>
            <span className="rw g8 f14 mut">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
              </svg>
              A meet and greet draw every season
            </span>
          </div>
        </div>
        <div className="rw g10 f13 mut as">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v6M12 7.500v.5" />
          </svg>
          <span className="f1">
            Total XP sets your level and never resets. Season XP is separate and starts from zero every three months.
          </span>
        </div>
      </div>
    </div>
  );
}
