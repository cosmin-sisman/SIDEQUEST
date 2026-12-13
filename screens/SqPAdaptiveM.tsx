import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPAdaptiveM.dc.html (phone, 390)
export default function SqPAdaptiveM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "903px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/today" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="cp">
          Daily
        </span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <h1 className="dsp f30">
          Something new on your way
        </h1>
        <p className="mut f15">
          One quest a day is chosen for you.
        </p>
      </div>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="col g14">
          <div className="ph" style={{ height: "190px" }}>
            <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp lime" style={{ position: "absolute", left: "12px", top: "12px" }}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
              </svg>
              Picked for you
            </span>
            <span className="cp glass mono" style={{ position: "absolute", right: "12px", top: "12px" }}>
              +50 XP
            </span>
            <span className="dsp f26" style={{ position: "absolute", left: "14px", right: "14px", bottom: "12px" }}>
              The mural at the end of Strada Lirei
            </span>
          </div>
          <span className="lab">
            Why this one
          </span>
          <div className="card">
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5b3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  You picked street art
                </span>
                <span className="mut f13">
                  And you finished 3 mural quests
                </span>
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="6" cy="18" r="2.500" />
                  <circle cx="18" cy="6" r="2.500" />
                  <path d="M8.500 18H14a3.500 3.500 0 0 0 0-7h-4a3.500 3.500 0 0 1 0-7h5.500" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  8 minutes off your way home
                </span>
                <span className="mut f13">
                  Between the office and Cotroceni
                </span>
              </span>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  You have never been on this street
                </span>
                <span className="mut f13">
                  New places count double for the streak
                </span>
              </span>
            </div>
          </div>
          <div className="rw jb">
            <span className="lab">
              Not today?
            </span>
            <span className="mut f13">
              2 swaps left
            </span>
          </div>
          <div className="gr c2" style={{ gap: "10px" }}>
            <div className="ph" style={{ height: "96px", borderRadius: "16px" }}>
              <img src={media("e9575a3c5d443b1db0065f1e03603cd6.jpg")} alt="A flat white handed over the counter of a neighbourhood cafe" style={{ objectPosition: "center" }} />
              <div className="scr" />
              <span className="b f13" style={{ position: "absolute", left: "10px", right: "8px", bottom: "8px" }}>
                A cafe you skipped
              </span>
            </div>
            <div className="ph" style={{ height: "96px", borderRadius: "16px" }}>
              <img src={media("3f207a4573c13206b694f21cd8385e95.jpg")} alt="Someone listening on headphones on a park bench" style={{ objectPosition: "center" }} />
              <div className="scr" />
              <span className="b f13" style={{ position: "absolute", left: "10px", right: "8px", bottom: "8px" }}>
                A bench with a view
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <button type="button" className="ib lg" aria-label="Show me another">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 11a8 8 0 0 0-14.500-4.500L4 8M4 4v4h4M4 13a8 8 0 0 0 14.500 4.500L20 16M20 20v-4h-4" />
          </svg>
        </button>
        <Link className="bt grow" href="/proof/gps">
          Start this quest
        </Link>
      </div>
    </div>
  );
}
