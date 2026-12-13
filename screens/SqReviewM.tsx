import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqReviewM.dc.html (phone, 390)
export default function SqReviewM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "889px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/today" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="cp">
          Mural 4 of 8
        </span>
      </div>
      <div className="px col g16" style={{ paddingTop: "18px" }}>
        <div className="col g8">
          <h1 className="dsp f32">
            A person will take a look
          </h1>
          <p className="mut f16">
            Nothing more to do. You can leave this screen.
          </p>
        </div>
        <div className="ph" style={{ height: "180px" }}>
          <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "left" }} />
          <div className="scr dk" />
          <span className="cp glass mono" style={{ position: "absolute", right: "12px", top: "12px" }}>
            0.74
          </span>
        </div>
        <div className="card">
          <div className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                Photo sent
              </span>
              <span className="mut f13">
                17:58
              </span>
            </span>
          </div>
          <div className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                The AI was not sure
              </span>
              <span className="mut f13">
                It scored 0.74 and needs 0.80. The wall is partly hidden.
              </span>
            </span>
          </div>
          <div className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                A person takes a look
              </span>
              <span className="mut f13">
                Usually under 10 minutes
              </span>
            </span>
            <span className="cp sm busy">
              In review
            </span>
          </div>
          <div className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#a9a3c9" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                Reward
              </span>
              <span className="mut f13">
                +50 XP and 30 points if it passes
              </span>
            </span>
          </div>
        </div>
        <div className="card" style={{ padding: "14px 16px" }}>
          <div className="rw g12">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
            </svg>
            <span className="f14 f1">
              Your streak is safe while you wait. We will send a notification.
            </span>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <Link className="bt sec" href="/proof/photo">
          Retake
        </Link>
        <Link className="bt grow" href="/quests">
          Back to quests
        </Link>
      </div>
    </div>
  );
}
