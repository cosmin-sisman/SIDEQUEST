import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPPhotoM.dc.html (phone, 390)
export default function SqPPhotoM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/quests/collection" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="cp">
          Mural 4 of 8
        </span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <h1 className="dsp f30">
          Looks right
        </h1>
      </div>
      <div className="px" style={{ paddingTop: "14px" }}>
        <div className="col g12">
          <div className="ph" style={{ height: "330px" }}>
            <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
            <div aria-hidden="true" style={{ position: "absolute", left: "40px", top: "40px", width: "262px", height: "250px" }}>
              <span className="vf" style={{ left: "0", top: "0", borderRight: "none", borderBottom: "none", borderRadius: "16px 0 0 0", borderColor: "#d4ff3a" }} />
              <span className="vf" style={{ right: "0", top: "0", borderLeft: "none", borderBottom: "none", borderRadius: "0 16px 0 0", borderColor: "#d4ff3a" }} />
              <span className="vf" style={{ left: "0", bottom: "0", borderRight: "none", borderTop: "none", borderRadius: "0 0 0 16px", borderColor: "#d4ff3a" }} />
              <span className="vf" style={{ right: "0", bottom: "0", borderLeft: "none", borderTop: "none", borderRadius: "0 0 16px 0", borderColor: "#d4ff3a" }} />
            </div>
          </div>
          <div className="card" style={{ padding: "16px" }}>
            <div className="rw jb" style={{ marginBottom: "12px" }}>
              <span className="b f17 rw g8">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                </svg>
                Checked by AI
              </span>
              <span className="mono f16" style={{ color: "#d4ff3a" }}>
                0.93
              </span>
            </div>
            <div className="pb" style={{ height: "8px", background: "#262050" }}>
              <i style={{ width: "93%", background: "#d4ff3a" }} />
            </div>
            <div className="rw jb f12 mut" style={{ margin: "6px 0 14px" }}>
              <span>
                Needs 0.80 to pass
              </span>
              <span>
                Match
              </span>
            </div>
            <div className="col g10">
              <div className="rw g10">
                <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <span className="f15 f1">
                  It is the Blue Heron mural
                </span>
              </div>
              <div className="rw g10">
                <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <span className="f15 f1">
                  Taken here, 12 m from the wall
                </span>
              </div>
              <div className="rw g10">
                <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <span className="f15 f1">
                  Taken now, not from your gallery
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <button type="button" className="bt sec">
          Retake
        </button>
        <Link className="bt grow" href="/outcome/success">
          Use this photo
        </Link>
      </div>
    </div>
  );
}
