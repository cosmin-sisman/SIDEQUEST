import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqQB4D.dc.html (desktop, 1440)
export default function SqQB4D() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1004px", background: "#100c24", color: "#f7f3ea" }}>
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
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            Steps and proofs
          </Link>
          <Link className="rw g8 f14 sb " href="/console/quests/new/rewards">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            Rewards
          </Link>
          <Link className="rw g8 f14 sb " href="/console/quests/new/rules">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#f7f3ea", color: "#100c24" }}>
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
          <Link className="bt md" href="/console/quests/new/review">
            Continue to review
          </Link>
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "288px minmax(0,1fr) 300px", gap: "32px", alignItems: "start", padding: "32px 36px 56px" }}>
        <div className="col g16">
          <div className="card col g2" style={{ padding: "8px" }}>
            <Link className="rw g12" href="/console/quests/new" style={{ padding: "11px 12px", borderRadius: "14px" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Form
                </span>
                <span className="mut f12">
                  Chain, 5 steps in order
                </span>
              </span>
            </Link>
            <Link className="rw g12" href="/console/quests/new/steps" style={{ padding: "11px 12px", borderRadius: "14px" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="6" cy="18" r="2.500" />
                  <circle cx="18" cy="6" r="2.500" />
                  <path d="M8.500 18H14a3.500 3.500 0 0 0 0-7h-4a3.500 3.500 0 0 1 0-7h5.500" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Steps
                </span>
                <span className="mut f12">
                  Photo clue, tap, live moment, video, post
                </span>
              </span>
            </Link>
            <Link className="rw g12" href="/console/quests/new/rewards" style={{ padding: "11px 12px", borderRadius: "14px" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Reward
                </span>
                <span className="mut f12">
                  300 XP, 150 points, a backstage tour
                </span>
              </span>
            </Link>
            <Link className="rw g12" href="/console/quests/new/rules" style={{ padding: "11px 12px", borderRadius: "14px", background: "#262050" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#f7f3ea", color: "#100c24" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Rules
                </span>
                <span className="mut f12">
                  Ticket needed, once per fan
                </span>
              </span>
            </Link>
            <Link className="rw g12" href="/console/quests/new/review" style={{ padding: "11px 12px", borderRadius: "14px" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#262050", color: "#a9a3c9" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 21V4M5 4h12l-2 4 2 4H5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Publish
                </span>
                <span className="mut f12">
                  Not published yet
                </span>
              </span>
            </Link>
          </div>
        </div>
        <div className="col g20">
          <div className="col g6">
            <h1 className="dsp f36">
              Who can play, and what counts?
            </h1>
            <p className="mut f16">
              Rules a fan can understand, and checks they never notice.
            </p>
          </div>
          <div className="gr c2" style={{ gap: "20px", alignItems: "start" }}>
            <section className="card" style={{ padding: "16px" }}>
              <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                <div className="col g2">
                  <h2 className="b f16">
                    Who can play
                  </h2>
                </div>
              </div>
              <div className="rw jb g12 f14" style={{ padding: "10px 0" }}>
                <span className="col f1">
                  <span className="sb">
                    Has a ticket for Aurora
                  </span>
                  <span className="mut f12">
                    Checked once, at the gate
                  </span>
                </span>
                <span className="tg on" role="switch" aria-checked="true">
                  <i />
                </span>
              </div>
              <div className="rw jb g12 f14" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                <span className="col f1">
                  <span className="sb">
                    Lowest level
                  </span>
                  <span className="mut f12">
                    Bronze means everyone
                  </span>
                </span>
                <span className="cp mono">
                  Bronze
                </span>
              </div>
              <div className="rw jb g12 f14" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                <span className="col f1">
                  <span className="sb">
                    Adults only
                  </span>
                  <span className="mut f12">
                    Asks for a birthday
                  </span>
                </span>
                <span className="tg" role="switch" aria-checked="false">
                  <i />
                </span>
              </div>
              <div className="rw jb g12 f14" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                <span className="col f1">
                  <span className="sb">
                    How many times
                  </span>
                  <span className="mut f12" />
                </span>
                <span className="cp mono">
                  Once per fan
                </span>
              </div>
            </section>
            <section className="card" style={{ padding: "16px" }}>
              <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                <div className="col g2">
                  <h2 className="b f16">
                    Fair play
                  </h2>
                </div>
                <span className="cp sm sun">
                  1 changed from the event default
                </span>
              </div>
              <div className="rw jb g12 f14" style={{ padding: "10px 0" }}>
                <span className="col f1">
                  <span className="sb">
                    Zone radius
                  </span>
                  <span className="mut f12">
                    Event default is 60 m
                  </span>
                </span>
                <span className="cp mono">
                  80 m
                </span>
              </div>
              <div className="rw jb g12 f14" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                <span className="col f1">
                  <span className="sb">
                    Minimum time inside
                  </span>
                  <span className="mut f12">
                    Stops drive-by check-ins
                  </span>
                </span>
                <span className="cp mono">
                  2 min
                </span>
              </div>
              <div className="rw jb g12 f14" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                <span className="col f1">
                  <span className="sb">
                    Pass score for photo and video
                  </span>
                  <span className="mut f12">
                    Below it, a person looks
                  </span>
                </span>
                <span className="cp mono">
                  0.80
                </span>
              </div>
              <div className="rw jb g12 f14" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                <span className="col f1">
                  <span className="sb">
                    Same photo check
                  </span>
                  <span className="mut f12">
                    Across every account
                  </span>
                </span>
                <span className="tg on" role="switch" aria-checked="true">
                  <i />
                </span>
              </div>
              <div className="rw jb g12 f14" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
                <span className="col f1">
                  <span className="sb">
                    Accounts per phone
                  </span>
                  <span className="mut f12" />
                </span>
                <span className="cp mono">
                  2
                </span>
              </div>
            </section>
          </div>
          <section className="card" style={{ padding: "16px" }}>
            <div className="rw jb g12" style={{ marginBottom: "14px" }}>
              <div className="col g2">
                <h2 className="b f16">
                  When a proof does not pass
                </h2>
              </div>
            </div>
            <div className="rw jb g12 f14" style={{ padding: "10px 0" }}>
              <span className="col f1">
                <span className="sb">
                  Tries before it stops
                </span>
                <span className="mut f12" />
              </span>
              <span className="cp mono">
                3
              </span>
            </div>
            <div className="rw jb g12 f14" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
              <span className="col f1">
                <span className="sb">
                  After that
                </span>
                <span className="mut f12">
                  The fan is told what happens next
                </span>
              </span>
              <span className="cp mono">
                A person reviews it
              </span>
            </div>
            <div className="rw jb g12 f14" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
              <span className="col f1">
                <span className="sb">
                  If the phone is offline
                </span>
                <span className="mut f12">
                  Proofs wait and send themselves
                </span>
              </span>
              <span className="cp mono">
                Up to 30 min
              </span>
            </div>
            <div style={{ marginTop: "10px" }}>
              <div className="fld">
                <span className="lab">
                  What the fan reads
                </span>
                <div className="inp area">
                  <span className="f1">
                    We could not confirm this one. A crew member will look at it, usually in a few minutes.
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div className="col ac g12">
          <div className="phn" style={{ width: "252px", height: "524px", borderRadius: "35px" }}>
            <div style={{ width: "390px", height: "844px", transform: "scale(0.6)", transformOrigin: "0 0", overflow: "hidden", borderRadius: "0px" }}>
              <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
                <div className="mhd" style={{  }}>
                  <Link className="ib" href="/today" aria-label="Close">
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </Link>
                  <span className="cp">
                    Step 1 of 2
                  </span>
                </div>
                <div className="px col g16" style={{ paddingTop: "18px" }}>
                  <div className="col g8">
                    <h1 className="dsp f32">
                      Not this time
                    </h1>
                    <p className="mut f16">
                      We could not verify the proof. Here is why, and what to do.
                    </p>
                  </div>
                  <div className="card" style={{ padding: "16px", borderColor: "#ff5a5a" }}>
                    <div className="rw g12">
                      <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#ff5a5a", color: "#100c24" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b f17">
                          You are 240 m from the mural
                        </span>
                        <span className="mut f14">
                          The zone is 60 m around the wall. Walk closer and try again.
                        </span>
                      </span>
                    </div>
                    <div className="rel hid" style={{ height: "130px", borderRadius: "16px", marginTop: "14px" }}>
                      <svg aria-hidden="true" viewBox="0 0 342 130" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
                        <rect width="342" height="130" fill="#151031" />
                        <path d="M212 0 C239 23 335 21 342 44 L342 0 Z" fill="#1a2552" />
                        <path d="M-10 39 C103 34 171 65 352 60" stroke="#221c47" strokeWidth="10" fill="none" />
                        <path d="M123 -10 C137 52 103 91 144 140" stroke="#221c47" strokeWidth="8" fill="none" />
                        <path d="M-10 101 C137 91 239 117 352 96" stroke="#1d1840" strokeWidth="6" fill="none" />
                        <path d="M253 39 C239 72 274 104 246 140" stroke="#1d1840" strokeWidth="6" fill="none" />
                      </svg>
                      <span style={{ position: "absolute", left: "30%", top: "50%", width: "70px", height: "70px", margin: "-35px 0 0 -35px", borderRadius: "99px", border: "2px dashed #d4ff3a", background: "rgba(212,255,58,.12)" }} />
                      <span style={{ position: "absolute", left: "30%", top: "50%", width: "34px", height: "34px", margin: "-17px 0 0 -17px" }}>
                        <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="" style={{ width: "34px", height: "34px", borderRadius: "99px", objectFit: "cover", border: "3px solid #d4ff3a", boxSizing: "border-box" }} />
                      </span>
                      <span aria-hidden="true" style={{ position: "absolute", left: "78%", top: "40%", width: "14px", height: "14px", margin: "-7px 0 0 -7px", borderRadius: "99px", background: "#4cd3ff", boxShadow: "0 0 0 5px rgba(76,211,255,.22), 0 0 0 3px #100c24" }} />
                      <span style={{ position: "absolute", left: "36%", right: "24%", top: "46%", borderTop: "2px dashed #ff5a5a" }} />
                    </div>
                  </div>
                  <div className="rw g12">
                    <div className="f1">
                      <div className="rw" style={{ gap: "5px" }}>
                        <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#ff5a5a" }} />
                        <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                        <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                      </div>
                    </div>
                    <span className="mut f13">
                      1 of 3 tries used. Three misses pause this quest for an hour.
                    </span>
                  </div>
                  <span className="lab">
                    Other reasons a proof can fail
                  </span>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                          <circle cx="12" cy="13" r="3.5" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Photo too dark or blurred
                        </span>
                        <span className="mut f13">
                          Retake it with the whole wall in frame
                        </span>
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 12V4h8l10 10-8 8z" />
                          <circle cx="7.500" cy="8.500" r="1.500" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Code already used
                        </span>
                        <span className="mut f13">
                          Each code works once, for one fan
                        </span>
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7v5l3 2" />
                        </svg>
                      </span>
                      <span className="col f1">
                        <span className="b">
                          Outside the time window
                        </span>
                        <span className="mut f13">
                          Daily quests end at midnight
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mfoot">
                  <Link className="ib lg" href="/help" aria-label="Get help">
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 1-1 1.700M12 17v.5" />
                    </svg>
                  </Link>
                  <Link className="bt grow" href="/proof/gps">
                    Try again
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <span className="mut f13 tc">
            A proof that did not pass, as a fan sees it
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
