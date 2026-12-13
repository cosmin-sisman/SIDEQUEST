import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPPostD.dc.html (desktop, 1440)
export default function SqPPostD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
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
            The light behind the stage
          </span>
          <span className="cp">
            Step 5 of 5
          </span>
        </span>
        <Link className="ib" href="/quests/chain" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0,640px)", gap: "32px", justifyContent: "center", alignItems: "start", padding: "48px 40px 64px" }}>
        <div className="col g16">
          <div className="ph" style={{ height: "210px" }}>
            <img src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="A tunnel of glowing light tubes at night" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
              Step 5 of 5
            </span>
            <span className="cp lime mono" style={{ position: "absolute", right: "14px", top: "14px" }}>
              +300 XP
            </span>
            <div className="col g4" style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px" }}>
              <span className="f13" style={{ color: "#d9d4ee" }}>
                Chain quest, by Lumen
              </span>
              <h2 className="dsp f26">
                The light behind the stage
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
                  The post has to be public and carry the hashtag.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  It has to be on an account you own.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  We look again after 24 hours. Deleted posts lose the prize.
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
              Post it with #LumenAurora
            </h1>
            <p className="mut f16">
              Share the clip anywhere public, then paste the link.
            </p>
          </div>
          <div className="col g16">
            <div className="rw g14">
              <div className="ph" style={{ width: "92px", height: "124px", borderRadius: "16px" }}>
                <img src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="A tunnel of glowing light tubes at night" style={{ objectPosition: "center" }} />
                <div className="scr" />
                <span style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="#f7f3ea" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 4l13 8-13 8z" />
                  </svg>
                </span>
              </div>
              <div className="col f1 g10">
                <span className="b">
                  Your clip is ready
                </span>
                <div className="rw g8">
                  <span className="cp lime mono">
                    #LumenAurora
                  </span>
                  <button type="button" className="ib sm" aria-label="Copy the hashtag">
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 8h12v12H8zM16 8V4H4v12h4" />
                    </svg>
                  </button>
                </div>
                <button type="button" className="bt sm sec">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
                  </svg>
                  Share the clip
                </button>
              </div>
            </div>
            <div className="fld">
              <span className="lab">
                Link to your post
              </span>
              <div className="inp on">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1" />
                </svg>
                <span className="f1">
                  social.example/ana/p/8Kq2
                </span>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </div>
            </div>
            <div className="card" style={{ padding: "16px" }}>
              <div className="col g10">
                <div className="rw g10">
                  <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <span className="f15 f1">
                    The post is public
                  </span>
                </div>
                <div className="rw g10">
                  <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <span className="f15 f1">
                    It has #LumenAurora
                  </span>
                </div>
                <div className="rw g10">
                  <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <span className="f15 f1">
                    It is on your own account
                  </span>
                </div>
                <div className="rw g10">
                  <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#ffc83a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                  </span>
                  <span className="f15 f1">
                    Still up after 24 hours
                  </span>
                  <span className="mono f13 mut">
                    we look tomorrow
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="rw g12">
            <Link className="bt grow" href="/outcome/success">
              Check my post
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
