import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqLoadingD.dc.html (desktop, 1440)
export default function SqLoadingD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "962px" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Today" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <div className="col f1">
              <h1 className="dsp f32">
                Today
              </h1>
              <span className="mut f14">
                Getting your quests
              </span>
            </div>
            <span className="dsearch">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4.5 4.5" />
              </svg>
              Search quests, places, friends
            </span>
            <Link className="cp lg sur" href="/streak">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
              </svg>
              6
            </Link>
            <Link className="cp lg sur mono" href="/shop">
              <span className="lime">
                640
              </span>
              {" pts"}
            </Link>
            <Link className="ib line" href="/inbox" aria-label="Inbox">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
              </svg>
            </Link>
          </header>
          <div className="dcont">
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
                <span className="sk sh" style={{ width: "100%", height: "380px", borderRadius: "26px" }} />
                <div className="gr c3" style={{ gap: "16px" }}>
                  <span className="sk sh" style={{ width: "100%", height: "190px", borderRadius: "22px" }} />
                  <span className="sk sh" style={{ width: "100%", height: "190px", borderRadius: "22px" }} />
                  <span className="sk sh" style={{ width: "100%", height: "190px", borderRadius: "22px" }} />
                </div>
                <div className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
                  <span className="sk sh" style={{ width: "60px", height: "60px", borderRadius: "14px" }} />
                  <span className="col f1 g8">
                    <span className="sk sh" style={{ width: "70%", height: "14px", borderRadius: "7px" }} />
                    <span className="sk" style={{ width: "45%", height: "11px", borderRadius: "6px" }} />
                  </span>
                  <span className="sk" style={{ width: "56px", height: "22px", borderRadius: "11px" }} />
                </div>
                <div className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
                  <span className="sk sh" style={{ width: "60px", height: "60px", borderRadius: "14px" }} />
                  <span className="col f1 g8">
                    <span className="sk sh" style={{ width: "70%", height: "14px", borderRadius: "7px" }} />
                    <span className="sk" style={{ width: "45%", height: "11px", borderRadius: "6px" }} />
                  </span>
                  <span className="sk" style={{ width: "56px", height: "22px", borderRadius: "11px" }} />
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <span className="sk sh" style={{ width: "100%", height: "150px", borderRadius: "22px" }} />
                <span className="sk sh" style={{ width: "100%", height: "200px", borderRadius: "22px" }} />
                <span className="sk" style={{ width: "100%", height: "160px", borderRadius: "22px" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
