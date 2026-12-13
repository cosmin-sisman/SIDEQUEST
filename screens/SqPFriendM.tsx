import Link from "next/link";

// Design: design-ref/SqPFriendM.dc.html (phone, 390)
export default function SqPFriendM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/today" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="cp">
          Step 1 of 2
        </span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <h1 className="dsp f30">
          Bring a friend for coffee
        </h1>
        <p className="mut f15">
          Pick someone. The reward is the same for both of you.
        </p>
      </div>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="col g16">
          <span className="lab">
            Who are you bringing?
          </span>
          <div className="rw g14">
            <span className="col ac g6">
              <span className="rel">
                <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#4cd3ff", fontSize: "23px", boxShadow: "0 0 0 3px #d4ff3a" }}>
                  I
                </span>
              </span>
              <span className="f13 sb">
                Ioana
              </span>
            </span>
            <span className="col ac g6">
              <span className="rel">
                <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#ffc83a", fontSize: "23px" }}>
                  V
                </span>
              </span>
              <span className="f13 sb">
                Vlad
              </span>
            </span>
            <span className="col ac g6">
              <span className="rel">
                <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: "#ff5b3a", fontSize: "23px" }}>
                  M
                </span>
              </span>
              <span className="f13 sb">
                Matei
              </span>
            </span>
            <span className="col ac g6">
              <span className="av" style={{ width: "56px", height: "56px", border: "2px dashed #3a3368", color: "#a9a3c9" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
              <span className="f13 sb">
                New
              </span>
            </span>
          </div>
          <div className="fld">
            <span className="lab">
              Or share this link
            </span>
            <div className="inp">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1" />
              </svg>
              <span className="f1">
                sidequest.example/i/ana-7f2k
              </span>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 8h12v12H8zM16 8V4H4v12h4" />
              </svg>
            </div>
          </div>
          <div className="card">
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 3L3 10l7 3 3 7zM10 13l5-5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Ioana gets your invite
                </span>
                <span className="mut f13">
                  A link that opens the quest for her
                </span>
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 8h12v5a6 6 0 0 1-12 0zM17 9h2a2 2 0 0 1 0 4h-2M4 21h14" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  You meet at Măr Café
                </span>
                <span className="mut f13">
                  Any day this week
                </span>
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  You both get the reward
                </span>
                <span className="mut f13">
                  +150 XP and 100 points each
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <Link className="bt grow" href="/proof/meet">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 3L3 10l7 3 3 7zM10 13l5-5" />
          </svg>
          Send the invite to Ioana
        </Link>
      </div>
    </div>
  );
}
