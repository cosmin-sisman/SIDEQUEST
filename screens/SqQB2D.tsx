import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqQB2D.dc.html (desktop, 1440)
export default function SqQB2D() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1049px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ftop">
        <span className="rw g12">
          <Link className="ib sm line" href="/console/quests" aria-label="Close">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Link>
          <img className="th" src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="" style={{ width: "36px", height: "36px", borderRadius: "10px", objectPosition: "center" }} />
          <span className="col">
            <span className="b f14">
              The light behind the stage
            </span>
            <span className="mut f12 rw g6">
              Chain, by Lumen
              <span className="cp sm">
                Draft
              </span>
            </span>
          </span>
        </span>
        <span className="rw g24">
          <Link className="rw g8 f14 sb " href="/console/quests/new">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            Basics
          </Link>
          <Link className="rw g8 f14 sb " href="/console/quests/new/steps">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#f7f3ea", color: "#100c24" }}>
              2
            </span>
            Steps and proofs
          </Link>
          <Link className="rw g8 f14 sb mut" href="/console/quests/new/rewards">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              3
            </span>
            Rewards
          </Link>
          <Link className="rw g8 f14 sb mut" href="/console/quests/new/rules">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              4
            </span>
            Rules
          </Link>
          <Link className="rw g8 f14 sb mut" href="/console/quests/new/review">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              5
            </span>
            Review
          </Link>
        </span>
        <span className="rw g12">
          <span className="mut f13 sb rw g6">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            Saved
          </span>
          <Link className="bt md" href="/console/quests/new/rewards">
            Continue to rewards
          </Link>
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "288px minmax(0,1fr) 300px", gap: "32px", alignItems: "start", padding: "32px 36px 56px" }}>
        <div className="col g16">
          <div className="card" style={{ padding: "12px" }}>
            <div className="rw jb" style={{ padding: "4px 4px 10px" }}>
              <span className="b">
                Steps
              </span>
              <span className="mut f12">
                in order
              </span>
            </div>
            <div className="col g8">
              <div className="rw g10" style={{ padding: "10px", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="6" r="1.300" />
                  <circle cx="15" cy="6" r="1.300" />
                  <circle cx="9" cy="12" r="1.300" />
                  <circle cx="15" cy="12" r="1.300" />
                  <circle cx="9" cy="18" r="1.300" />
                  <circle cx="15" cy="18" r="1.300" />
                </svg>
                <span className="it mono f12" style={{ width: "26px", height: "26px", borderRadius: "99px", background: "#262050", color: "#f7f3ea" }}>
                  1
                </span>
                <span className="col f1">
                  <span className="b f13 el">
                    Find the place in the photo
                  </span>
                  <span className="mut f12 rw g4">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6" />
                      <circle cx="8.500" cy="9.500" r="1.500" />
                    </svg>
                    Photo clue
                  </span>
                </span>
              </div>
              <div className="rw g10" style={{ padding: "10px", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="6" r="1.300" />
                  <circle cx="15" cy="6" r="1.300" />
                  <circle cx="9" cy="12" r="1.300" />
                  <circle cx="15" cy="12" r="1.300" />
                  <circle cx="9" cy="18" r="1.300" />
                  <circle cx="15" cy="18" r="1.300" />
                </svg>
                <span className="it mono f12" style={{ width: "26px", height: "26px", borderRadius: "99px", background: "#262050", color: "#f7f3ea" }}>
                  2
                </span>
                <span className="col f1">
                  <span className="b f13 el">
                    Tap the post at Lumen
                  </span>
                  <span className="mut f12 rw g4">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 8.500a6 6 0 0 1 0 7M10 6a10 10 0 0 1 0 12M14 4a14 14 0 0 1 0 16" />
                    </svg>
                    NFC tap
                  </span>
                </span>
              </div>
              <div className="rw g10" style={{ padding: "10px", borderRadius: "14px", background: "#262050", boxShadow: "inset 0 0 0 1.5px #d4ff3a" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="6" r="1.300" />
                  <circle cx="15" cy="6" r="1.300" />
                  <circle cx="9" cy="12" r="1.300" />
                  <circle cx="15" cy="12" r="1.300" />
                  <circle cx="9" cy="18" r="1.300" />
                  <circle cx="15" cy="18" r="1.300" />
                </svg>
                <span className="it mono f12" style={{ width: "26px", height: "26px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                  3
                </span>
                <span className="col f1">
                  <span className="b f13 el">
                    Be there when Lumen goes dark
                  </span>
                  <span className="mut f12 rw g4">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                    </svg>
                    Live moment
                  </span>
                </span>
              </div>
              <div className="rw g10" style={{ padding: "10px", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="6" r="1.300" />
                  <circle cx="15" cy="6" r="1.300" />
                  <circle cx="9" cy="12" r="1.300" />
                  <circle cx="15" cy="12" r="1.300" />
                  <circle cx="9" cy="18" r="1.300" />
                  <circle cx="15" cy="18" r="1.300" />
                </svg>
                <span className="it mono f12" style={{ width: "26px", height: "26px", borderRadius: "99px", background: "#262050", color: "#f7f3ea" }}>
                  4
                </span>
                <span className="col f1">
                  <span className="b f13 el">
                    Film ten seconds of the light
                  </span>
                  <span className="mut f12 rw g4">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h13v12H3zM16 10l5-3v10l-5-3" />
                    </svg>
                    Video check by AI
                  </span>
                </span>
              </div>
              <div className="rw g10" style={{ padding: "10px", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="6" r="1.300" />
                  <circle cx="15" cy="6" r="1.300" />
                  <circle cx="9" cy="12" r="1.300" />
                  <circle cx="15" cy="12" r="1.300" />
                  <circle cx="9" cy="18" r="1.300" />
                  <circle cx="15" cy="18" r="1.300" />
                </svg>
                <span className="it mono f12" style={{ width: "26px", height: "26px", borderRadius: "99px", background: "#262050", color: "#f7f3ea" }}>
                  5
                </span>
                <span className="col f1">
                  <span className="b f13 el">
                    Post it with #LumenAurora
                  </span>
                  <span className="mut f12 rw g4">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
                    </svg>
                    Public post
                  </span>
                </span>
              </div>
            </div>
            <div className="rw g8 jc f14 sb lime" style={{ padding: "12px 0 4px" }}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add a step
            </div>
          </div>
        </div>
        <div className="col g20">
          <div className="col g6">
            <h1 className="dsp f36">
              Step 3: the live moment
            </h1>
            <p className="mut f16">
              What the fan has to do, and how the app knows they did it.
            </p>
          </div>
          <div className="fld">
            <span className="lab">
              What the fan reads
            </span>
            <div className="inp on">
              <span className="f1">
                Be there when Lumen goes dark
              </span>
            </div>
          </div>
          <div className="fld">
            <span className="lab">
              Proof for this step
            </span>
            <div className="card rw g14" style={{ padding: "14px 16px", borderColor: "#d4ff3a" }}>
              <span className="it" style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="rw g8">
                  <span className="b f16">
                    Live moment
                  </span>
                  <span className="mono f12 mut">
                    live_moment
                  </span>
                </span>
                <span className="mut f13">
                  A short window. Everyone in the zone at the same time.
                </span>
              </span>
              <Link className="bt sm sec" href="/console/quests/new/proofs">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5" />
                </svg>
                Change
              </Link>
            </div>
          </div>
          <div className="gr c2">
            <div className="fld">
              <span className="lab">
                Where
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span className="f1">
                  Lumen, within 80 m
                </span>
              </div>
            </div>
            <div className="fld">
              <span className="lab">
                When
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span className="f1">
                  Every night at 23:00
                </span>
              </div>
            </div>
          </div>
          <div className="gr c2">
            <div className="fld">
              <span className="lab">
                The window stays open for
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                </svg>
                <span className="f1">
                  60 seconds
                </span>
              </div>
            </div>
            <div className="fld">
              <span className="lab">
                A reminder goes out
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
                </svg>
                <span className="f1">
                  5 minutes before
                </span>
              </div>
            </div>
          </div>
          <div className="fld">
            <span className="lab">
              Hint, shown while they wait
            </span>
            <div className="inp area">
              <span className="f1">
                Stand under the tunnel. The lights go out, then one colour comes back.
              </span>
            </div>
          </div>
          <section className="card" style={{ padding: "16px" }}>
            <div className="rw jb g12" style={{ marginBottom: "14px" }}>
              <div className="col g2">
                <h2 className="b f16">
                  If they miss it
                </h2>
                <span className="mut f13">
                  A missed step should never be a dead end
                </span>
              </div>
            </div>
            <div className="col g10">
              <div className="rw g10 f14">
                <span className="rad on">
                  <i />
                </span>
                <span className="f1">
                  They can try again the next night
                </span>
              </div>
              <div className="rw g10 f14">
                <span className="rad">
                  <i />
                </span>
                <span className="f1">
                  Offer another proof instead: a photo at Lumen
                </span>
              </div>
              <div className="rw g10 f14">
                <span className="rad">
                  <i />
                </span>
                <span className="f1">
                  The chain ends there
                </span>
              </div>
            </div>
          </section>
          <div className="rw g10 f13 mut as">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v6M12 7.500v.5" />
            </svg>
            <span className="f1">
              The zone check is added by itself: a live moment only counts inside the place you picked.
            </span>
          </div>
        </div>
        <div className="col ac g12">
          <div className="phn" style={{ width: "252px", height: "524px", borderRadius: "35px" }}>
            <div style={{ width: "390px", height: "844px", transform: "scale(0.6)", transformOrigin: "0 0", overflow: "hidden", borderRadius: "0px" }}>
              <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "0px" }}>
                <img src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
                <div className="scr dk" />
                <div className="rel">
                  <div className="mhd" style={{  }}>
                    <Link className="ib glass" href="/quests/chain" aria-label="Close">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </Link>
                    <span className="cp glass">
                      Step 3 of 5
                    </span>
                  </div>
                  <div className="px col g8 tc" style={{ paddingTop: "12px" }}>
                    <h1 className="dsp f30">
                      Be here when it happens
                    </h1>
                  </div>
                </div>
                <div className="col ac g6" style={{ position: "absolute", left: "0", right: "0", top: "250px" }}>
                  <span className="f15 sb" style={{ color: "#d9d4ee" }}>
                    Lumen goes dark in
                  </span>
                  <span className="mono lime f96" style={{ lineHeight: "1" }}>
                    00:41
                  </span>
                </div>
                <div className="col g8" style={{ position: "absolute", left: "24px", right: "24px", top: "440px" }}>
                  <div className="cp glass lg st" style={{ display: "flex" }}>
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    <span className="f1">
                      You are in the zone
                    </span>
                    <span className="mono">
                      9 m
                    </span>
                  </div>
                  <div className="cp glass lg st" style={{ display: "flex" }}>
                    <span className="rw">
                      <span style={{  }}>
                        <span className="av" aria-hidden="true" style={{ width: "22px", height: "22px", background: "#4cd3ff", fontSize: "9px", boxShadow: "0 0 0 3px #100c24" }}>
                          I
                        </span>
                      </span>
                      <span style={{ marginLeft: "-6px" }}>
                        <span className="av" aria-hidden="true" style={{ width: "22px", height: "22px", background: "#ffc83a", fontSize: "9px", boxShadow: "0 0 0 3px #100c24" }}>
                          V
                        </span>
                      </span>
                    </span>
                    <span className="f1">
                      Ioana, Vlad and 1,204 others
                    </span>
                  </div>
                  <p className="tc f14" style={{ color: "#d9d4ee", marginTop: "6px" }}>
                    Stay until the lights come back. It takes 60 seconds.
                  </p>
                </div>
                <div className="mfoot clear">
                  <Link className="bt grow off" href="/outcome/success">
                    Starts in 0:41
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <span className="mut f13 tc">
            Step 3, as a fan sees it
          </span>
          <div className="sg sm">
            <span className="on">
              Phone
            </span>
            <span>
              Desktop
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
