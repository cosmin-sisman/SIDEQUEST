import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqQuestCollectionM.dc.html (phone, 390)
export default function SqQuestCollectionM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "1317px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="rel">
        <div className="ph" style={{ height: "300px", borderRadius: "0" }}>
          <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
        </div>
        <div className="abs" style={{ left: "0", right: "0", top: "0" }}>
          <div className="mhd" style={{  }}>
            <Link className="ib glass" href="/quests" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <span className="cp glass mono">
              3 of 8
            </span>
          </div>
        </div>
      </div>
      <div className="rel col g16" style={{ marginTop: "-44px", background: "#100c24", borderRadius: "30px 30px 0 0", padding: "24px 24px 0" }}>
        <div className="col g8">
          <div className="rw g8">
            <span className="cp ">
              <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#ffc83a", display: "block" }} />
              Collection
            </span>
            <span className="cp">
              Any order
            </span>
            <span className="cp">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                <circle cx="12" cy="13" r="3.5" />
              </svg>
              Photo check
            </span>
          </div>
          <h1 className="dsp f32">
            City murals
          </h1>
          <p className="mut f16">
            Eight walls across Bucharest. Stand in front of each one and take the photo.
          </p>
        </div>
        <div className="rw g12">
          <div className="f1">
            <div className="rw" style={{ gap: "5px" }}>
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
            </div>
          </div>
          <span className="mono lime">
            3/8
          </span>
        </div>
        <div className="gr c2" style={{ gap: "10px" }}>
          <div className="ph" style={{ height: "104px", borderRadius: "18px" }}>
            <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "left" }} />
            <div className="scr" />
            <span className="it" style={{ position: "absolute", right: "8px", top: "8px", width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a" }}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <span className="b f13" style={{ position: "absolute", left: "10px", right: "10px", bottom: "8px" }}>
              The Blue Heron
            </span>
          </div>
          <div className="ph" style={{ height: "104px", borderRadius: "18px" }}>
            <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="it" style={{ position: "absolute", right: "8px", top: "8px", width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a" }}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <span className="b f13" style={{ position: "absolute", left: "10px", right: "10px", bottom: "8px" }}>
              {"Grandma's Balcony"}
            </span>
          </div>
          <div className="ph" style={{ height: "104px", borderRadius: "18px" }}>
            <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "right" }} />
            <div className="scr" />
            <span className="it" style={{ position: "absolute", right: "8px", top: "8px", width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a" }}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <span className="b f13" style={{ position: "absolute", left: "10px", right: "10px", bottom: "8px" }}>
              Tram 21
            </span>
          </div>
          <div className="card dash col jb" style={{ height: "104px", borderRadius: "18px", padding: "10px" }}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
            </svg>
            <span className="col">
              <span className="b f13">
                Paper Boats
              </span>
              <span className="mut f12">
                21 min walk
              </span>
            </span>
          </div>
          <div className="card dash col jb" style={{ height: "104px", borderRadius: "18px", padding: "10px" }}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
            </svg>
            <span className="col">
              <span className="b f13">
                The Sleeping Fox
              </span>
              <span className="mut f12">
                34 min walk
              </span>
            </span>
          </div>
          <div className="card dash col jb" style={{ height: "104px", borderRadius: "18px", padding: "10px" }}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
            </svg>
            <span className="col">
              <span className="b f13">
                Sunflower Wall
              </span>
              <span className="mut f12">
                Floreasca
              </span>
            </span>
          </div>
          <div className="card dash col jb" style={{ height: "104px", borderRadius: "18px", padding: "10px" }}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
            </svg>
            <span className="col">
              <span className="b f13">
                Two Swimmers
              </span>
              <span className="mut f12">
                Tineretului
              </span>
            </span>
          </div>
          <div className="card dash col jb" style={{ height: "104px", borderRadius: "18px", padding: "10px" }}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
            </svg>
            <span className="col">
              <span className="b f13">
                Night Garden
              </span>
              <span className="mut f12">
                Old Town
              </span>
            </span>
          </div>
        </div>
        <div className="rw jb" style={{ alignItems: "flex-end" }}>
          <div className="col g2">
            <h2 className="dsp f22">
              Tiers
            </h2>
          </div>
        </div>
        <div className="card">
          <div className="lr">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#d99a6c", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="15" r="5" />
                <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                Bronze badge, at 4 murals
              </span>
              <span className="mut f13">
                +80 XP and 40 points
              </span>
            </span>
            <span className="cp sm lime">
              1 to go
            </span>
          </div>
          <div className="lr">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#c9cbe0", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="15" r="5" />
                <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                Silver badge, at 6 murals
              </span>
              <span className="mut f13">
                +160 XP and 80 points
              </span>
            </span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
            </svg>
          </div>
          <div className="lr">
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#ffc83a", color: "#100c24" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="15" r="5" />
                <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                Gold badge, at 8 murals
              </span>
              <span className="mut f13">
                +320 XP and a Nord t-shirt
              </span>
            </span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
            </svg>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <Link className="ib lg" href="/map" aria-label="Show on the map">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" />
          </svg>
        </Link>
        <Link className="bt grow" href="/proof/gps">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          Find the nearest mural
        </Link>
      </div>
    </div>
  );
}
