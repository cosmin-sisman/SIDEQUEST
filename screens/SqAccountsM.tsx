import Link from "next/link";

// Design: design-ref/SqAccountsM.dc.html (phone, 390)
export default function SqAccountsM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "951px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/settings" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span className="b f16">
          Connected accounts
        </span>
        <span style={{ width: "44px" }} />
      </div>
      <div className="px col g16" style={{ paddingTop: "20px" }}>
        <div className="col g8">
          <span className="lab">
            How you sign in
          </span>
          <div className="card">
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Email code
                </span>
                <span className="mut f13">
                  ana@example.com
                </span>
              </span>
              <span className="cp ok sm">
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                Verified
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 3h10v18H7zM11 18h2" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Phone number
                </span>
                <span className="mut f13">
                  Ends in 214
                </span>
              </span>
              <span className="cp ok sm">
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                Verified
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#8c6bff" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 19c1-2 1.500-4 1.500-7a3.500 3.500 0 0 1 7 0c0 3-.300 5.500-1 8M12 12c0 3-.500 6-2 9M5 15c.300-1 .500-2 .500-3a6.500 6.500 0 0 1 13 0c0 1.500 0 3-.300 4.500M8 5.600A8 8 0 0 1 12 4.500" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Passkey
                </span>
                <span className="mut f13">
                  Sign in with your face or fingerprint
                </span>
              </span>
              <button type="button" className="bt xs sec">
                Add
              </button>
            </div>
          </div>
        </div>
        <div className="col g8">
          <span className="lab">
            Connected accounts
          </span>
          <span className="mut f13" style={{ marginTop: "-4px" }}>
            Each one unlocks a kind of quest. We read only what the quest needs.
          </span>
          <div className="card">
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Music streaming
                </span>
                <span className="mut f13">
                  Counts minutes for listening quests
                </span>
              </span>
              <button type="button" className="bt xs line">
                Disconnect
              </button>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="13" cy="4" r="2" />
                  <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Activity tracker
                </span>
                <span className="mut f13">
                  Counts kilometres for movement quests
                </span>
              </span>
              <button type="button" className="bt xs line">
                Disconnect
              </button>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 0 0 4v5h18v-5a2 2 0 0 1 0-4V5H3zM14 5v12" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Ticket account
                </span>
                <span className="mut f13">
                  Aurora, 3 day pass, 9 to 11 July
                </span>
              </span>
              <button type="button" className="bt xs line">
                Disconnect
              </button>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5b3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18v12H3zM3 10h18M7 15h4" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Partner payments
                </span>
                <span className="mut f13">
                  Confirms a purchase without a receipt code
                </span>
              </span>
              <Link className="bt xs" href="/connect">
                Connect
              </Link>
            </div>
          </div>
        </div>
        <div className="col g8">
          <span className="lab">
            Where you are signed in
          </span>
          <div className="card">
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 3h10v18H7zM11 18h2" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  This phone
                </span>
                <span className="mut f13">
                  Bucharest, active now
                </span>
              </span>
              <span className="cp sm">
                This device
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 5h18v12H3zM8 21h8M12 17v4" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Laptop browser
                </span>
                <span className="mut f13">
                  Bucharest, 2 days ago
                </span>
              </span>
              <button type="button" className="bt xs line">
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
