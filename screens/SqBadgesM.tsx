import Link from "next/link";

// Design: design-ref/SqBadgesM.dc.html (phone, 390)
export default function SqBadgesM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/profile" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span className="b f16">
          Badges
        </span>
        <span className="cp mono">
          4 of 9
        </span>
      </div>
      <div className="px col g14" style={{ paddingTop: "18px" }}>
        <div className="card lime rw g14" style={{ padding: "16px" }}>
          <span className="it" style={{ width: "56px", height: "56px", borderRadius: "99px", background: "#100c24", color: "#d99a6c" }}>
            <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="15" r="5" />
              <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
            </svg>
          </span>
          <span className="col f1">
            <span className="f13 sb">
              New today
            </span>
            <span className="dsp f22">
              City murals, Bronze
            </span>
            <span className="f13 sb">
              4 of 8 walls. Silver at 6.
            </span>
          </span>
        </div>
        <div className="gr c3" style={{ gap: "10px" }}>
          <div className="card col ac g8 tc" style={{ padding: "14px 8px", borderRadius: "20px" }}>
            <span className="it" style={{ width: "56px", height: "56px", borderRadius: "99px", background: "#d99a6c", color: "#100c24" }}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="15" r="5" />
                <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
              </svg>
            </span>
            <span className="b f14">
              City murals
            </span>
            <span className="mut f12">
              Bronze, 4 walls
            </span>
          </div>
          <div className="card col ac g8 tc" style={{ padding: "14px 8px", borderRadius: "20px" }}>
            <span className="it" style={{ width: "56px", height: "56px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
              </svg>
            </span>
            <span className="b f14">
              One full week
            </span>
            <span className="mut f12">
              7 days in a row
            </span>
          </div>
          <div className="card col ac g8 tc" style={{ padding: "14px 8px", borderRadius: "20px", opacity: ".5" }}>
            <span className="it" style={{ width: "56px", height: "56px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="6" cy="18" r="2.500" />
                <circle cx="18" cy="6" r="2.500" />
                <path d="M8.500 18H14a3.500 3.500 0 0 0 0-7h-4a3.500 3.500 0 0 1 0-7h5.500" />
              </svg>
            </span>
            <span className="b f14">
              First chain
            </span>
            <span className="mut f12">
              Road to Aurora
            </span>
          </div>
          <div className="card col ac g8 tc" style={{ padding: "14px 8px", borderRadius: "20px" }}>
            <span className="it" style={{ width: "56px", height: "56px", borderRadius: "99px", background: "#4cd3ff", color: "#100c24" }}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18V5l11-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="17" cy="16" r="3" />
              </svg>
            </span>
            <span className="b f14">
              Front row ears
            </span>
            <span className="mut f12">
              5 audio matches
            </span>
          </div>
          <div className="card col ac g8 tc" style={{ padding: "14px 8px", borderRadius: "20px" }}>
            <span className="it" style={{ width: "56px", height: "56px", borderRadius: "99px", background: "#ff5b3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
              </svg>
            </span>
            <span className="b f14">
              Good company
            </span>
            <span className="mut f12">
              Brought 3 friends
            </span>
          </div>
          <div className="card col ac g8 tc" style={{ padding: "14px 8px", borderRadius: "20px", opacity: ".5" }}>
            <span className="it" style={{ width: "56px", height: "56px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M4 7l16 10M20 7L4 17M9 4l3 2 3-2M9 20l3-2 3 2" />
              </svg>
            </span>
            <span className="b f14">
              Polar Winter
            </span>
            <span className="mut f12">
              24 doors
            </span>
          </div>
          <div className="card col ac g8 tc" style={{ padding: "14px 8px", borderRadius: "20px", opacity: ".5" }}>
            <span className="it" style={{ width: "56px", height: "56px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c2-5 5-8 9-10" />
              </svg>
            </span>
            <span className="b f14">
              Herbarium
            </span>
            <span className="mut f12">
              Floralia, 12 species
            </span>
          </div>
          <div className="card col ac g8 tc" style={{ padding: "14px 8px", borderRadius: "20px", opacity: ".5" }}>
            <span className="it" style={{ width: "56px", height: "56px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 18h16l1-10-5 4-4-7-4 7-5-4z" />
              </svg>
            </span>
            <span className="b f14">
              Top 100
            </span>
            <span className="mut f12">
              Season leaderboard
            </span>
          </div>
          <div className="card col ac g8 tc" style={{ padding: "14px 8px", borderRadius: "20px", opacity: ".5" }}>
            <span className="it" style={{ width: "56px", height: "56px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 18h18M5 18V9l7-4 7 4v9M9 18v-5h6v5" />
              </svg>
            </span>
            <span className="b f14">
              All six stages
            </span>
            <span className="mut f12">
              Aurora stages
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
