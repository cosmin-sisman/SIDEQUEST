import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPListenM.dc.html (phone, 390)
export default function SqPListenM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/today" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="cp">
          Weekly
        </span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <h1 className="dsp f30">
          Aurora playlist of the week
        </h1>
        <p className="mut f15">
          Listen for 60 minutes before Sunday.
        </p>
      </div>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="col g12">
          <div className="card" style={{ padding: "16px" }}>
            <div className="rw g16">
              <span className="rel" style={{ width: "104px", height: "104px", display: "block", flexShrink: "0" }}>
                <svg aria-hidden="true" width="104" height="104">
                  <circle cx="52.0" cy="52.0" r="46.5" fill="none" stroke="#262050" strokeWidth="11" />
                  <circle cx="52.0" cy="52.0" r="46.5" fill="none" stroke="#d4ff3a" strokeWidth="11" strokeLinecap="round" strokeDasharray="184.1 292.2" transform="rotate(-90 52.0 52.0)" />
                </svg>
                <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <span className="mono f24">
                    38
                  </span>
                  <span className="mut f12">
                    of 60 min
                  </span>
                </span>
              </span>
              <div className="col f1 g6">
                <span className="b f17">
                  22 minutes to go
                </span>
                <span className="mut f13">
                  About six songs. Counted from your music account.
                </span>
                <span className="cp ok" style={{ alignSelf: "flex-start" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  Synced 4 min ago
                </span>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="lr">
              <img className="th" src={media("e01756abdc9db142b2eb2148fd27e6a7.jpg")} alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectPosition: "center" }} />
              <span className="col f1">
                <span className="b">
                  Paper Lanterns
                </span>
                <span className="mut f13">
                  Luna Vale
                </span>
              </span>
              <span className="mono f13 lime">
                12 min
              </span>
            </div>
            <div className="lr">
              <img className="th" src={media("2a010a6c5f7820f47739543b8b26c31a.jpg")} alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectPosition: "center" }} />
              <span className="col f1">
                <span className="b">
                  Northern Line
                </span>
                <span className="mut f13">
                  Mono Fjord
                </span>
              </span>
              <span className="mono f13 lime">
                9 min
              </span>
            </div>
            <div className="lr">
              <img className="th" src={media("42e6d6e87e7a855e5f9107a6c72809e3.jpg")} alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectPosition: "center" }} />
              <span className="col f1">
                <span className="b">
                  Lakeside
                </span>
                <span className="mut f13">
                  Ilinca Rae
                </span>
              </span>
              <span className="mono f13 lime">
                17 min
              </span>
            </div>
            <div className="lr">
              <img className="th" src={media("5c18b59d7037565d226a890512a7f3ce.jpg")} alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectPosition: "center" }} />
              <span className="col f1">
                <span className="b">
                  Slow Thunder
                </span>
                <span className="mut f13">
                  Soft Thunder
                </span>
              </span>
              <span className="mono f13 mut">
                not yet
              </span>
            </div>
          </div>
          <div className="rw g10 f13 mut as">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
            <span className="f1">
              No music account? Use audio match at any Aurora set instead.
            </span>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <button type="button" className="bt grow">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 4l13 8-13 8z" />
          </svg>
          Open the playlist
        </button>
      </div>
    </div>
  );
}
