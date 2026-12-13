import Link from "next/link";

// Design: design-ref/SqLogoutM.dc.html (phone, 390)
export default function SqLogoutM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "0px" }}>
      <div className="mhd">
        <span className="b f16">
          You
        </span>
        <button type="button" className="ib" aria-label="Settings">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" />
          </svg>
        </button>
      </div>
      <div className="px col ac g10" style={{ paddingTop: "14px" }}>
        <span className="av" aria-hidden="true" style={{ width: "88px", height: "88px", background: "#d4ff3a", fontSize: "36px" }}>
          A
        </span>
        <span className="dsp f36">
          Ana
        </span>
        <span className="mut f14">
          Bucharest, playing since March
        </span>
      </div>
      <div className="px" style={{ paddingTop: "18px" }}>
        <Link className="card vio col g12" href="/levels" style={{ padding: "18px", position: "relative", overflow: "hidden" }}>
          <span className="it" style={{ position: "absolute", right: "16px", top: "16px", width: "52px", height: "52px", borderRadius: "99px", background: "#100c24" }}>
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z" />
            </svg>
          </span>
          <span className="f13 sb">
            Your level
          </span>
          <span className="dsp f40">
            Silver
          </span>
          <div className="rw g4">
            <span className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: "rgba(16,12,36,.14)", color: "#100c24" }}>
              Bronze
            </span>
            <span className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: "#100c24", color: "#f7f3ea" }}>
              Silver
            </span>
            <span className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: "rgba(16,12,36,.14)", color: "#100c24" }}>
              Gold
            </span>
            <span className="f1 tc f12 sb" style={{ padding: "7px 0", borderRadius: "8px", background: "rgba(16,12,36,.14)", color: "#100c24" }}>
              Platinum
            </span>
          </div>
          <div className="rw jb f13 sb">
            <span>
              To Gold
            </span>
            <span className="mono">
              820 XP
            </span>
          </div>
        </Link>
      </div>
      <div className="scr dk" />
      <div className="sheet">
        <span className="grab" />
        <div className="col g8">
          <h2 className="dsp f28">
            Log out of sidequest?
          </h2>
          <p className="mut f15">
            Your prizes and progress stay in your account. Your streak only keeps going if you play today.
          </p>
        </div>
        <div className="card rw g12" style={{ padding: "12px 14px", marginTop: "16px" }}>
          <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#d4ff3a", fontSize: "16px" }}>
            A
          </span>
          <span className="col f1">
            <span className="b">
              Ana
            </span>
            <span className="mut f13">
              ana@example.com
            </span>
          </span>
          <span className="cp sm">
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
            </svg>
            6 days
          </span>
        </div>
        <div className="col g10" style={{ marginTop: "18px" }}>
          <Link className="bt full" href="/profile">
            Stay signed in
          </Link>
          <Link className="bt full sec" href="/welcome">
            Log out
          </Link>
        </div>
      </div>
    </div>
  );
}
