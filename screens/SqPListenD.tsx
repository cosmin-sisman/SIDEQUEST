import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPListenD.dc.html (desktop, 1440)
export default function SqPListenD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "902px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ftop">
        <Link href="/today">
          <span className="rw g10">
            <span className="it" style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#d4ff3a" }}>
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
              </svg>
            </span>
            <span className="dsp" style={{ fontSize: "20px", color: "#f7f3ea" }}>
              sidequest
            </span>
          </span>
        </Link>
        <span className="rw g12">
          <span className="b f16">
            Aurora playlist of the week
          </span>
          <span className="cp">
            Weekly
          </span>
        </span>
        <Link className="ib" href="/today" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0,640px)", gap: "32px", justifyContent: "center", alignItems: "start", padding: "48px 40px 64px" }}>
        <div className="col g16">
          <div className="ph" style={{ height: "210px" }}>
            <img src={media("3f207a4573c13206b694f21cd8385e95.jpg")} alt="Someone listening on headphones on a park bench" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
              Weekly
            </span>
            <span className="cp lime mono" style={{ position: "absolute", right: "14px", top: "14px" }}>
              +100 XP
            </span>
            <div className="col g4" style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px" }}>
              <span className="f13" style={{ color: "#d9d4ee" }}>
                Weekly quest
              </span>
              <h2 className="dsp f26">
                Aurora playlist of the week
              </h2>
            </div>
          </div>
          <div className="card" style={{ padding: "18px" }}>
            <span className="b f16">
              What counts
            </span>
            <div className="col g10" style={{ marginTop: "12px" }}>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  Minutes come from your connected music account.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  A song counts after 30 seconds. Muted or skipped plays do not.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  Without an account, audio match at a concert does the same job.
                </span>
              </div>
            </div>
          </div>
          <div className="card" style={{ padding: "12px 14px" }}>
            <Link className="rw g12" href="/help">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 1-1 1.700M12 17v.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Something not working?
                </span>
                <span className="mut f13">
                  See other ways to prove this step
                </span>
              </span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
        <div className="modal col g24">
          <div className="col g8">
            <h1 className="dsp f36">
              Aurora playlist of the week
            </h1>
            <p className="mut f16">
              Listen for 60 minutes before Sunday.
            </p>
          </div>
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
          <div className="rw g12">
            <button type="button" className="bt grow">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 4l13 8-13 8z" />
              </svg>
              Open the playlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
