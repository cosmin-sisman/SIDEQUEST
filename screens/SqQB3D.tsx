import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqQB3D.dc.html (desktop, 1440)
export default function SqQB3D() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1191px", background: "#100c24", color: "#f7f3ea" }}>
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
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#f7f3ea", color: "#100c24" }}>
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
          <Link className="bt md" href="/console/quests/new/rules">
            Continue to rules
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
            <Link className="rw g12" href="/console/quests/new/rewards" style={{ padding: "11px 12px", borderRadius: "14px", background: "#262050" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#f7f3ea", color: "#100c24" }}>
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
            <Link className="rw g12" href="/console/quests/new/rules" style={{ padding: "11px 12px", borderRadius: "14px" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#262050", color: "#a9a3c9" }}>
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
              What do they get?
            </h1>
            <p className="mut f16">
              XP for the level, points to spend, and one prize worth the walk.
            </p>
          </div>
          <div className="card" style={{ padding: "18px" }}>
            <div className="gr c2" style={{ gap: "20px" }}>
              <div className="fld">
                <div className="rw jb">
                  <span className="lab">
                    XP, counts for the level
                  </span>
                  <span className="mono f16 lime">
                    {"300 "}
                    <span className="f12 mut">
                      XP
                    </span>
                  </span>
                </div>
                <div className="rel" style={{ height: "22px" }}>
                  <div className="pb" style={{ height: "8px", background: "#262050", position: "absolute", left: "0", right: "0", top: "7px" }}>
                    <i style={{ width: "60%", background: "#d4ff3a" }} />
                  </div>
                  <span style={{ position: "absolute", left: "calc(60% - 11px)", top: "0", width: "22px", height: "22px", borderRadius: "99px", background: "#f7f3ea", boxShadow: "0 0 0 4px rgba(212,255,58,.25)" }} />
                </div>
                <span className="mut f12">
                  Chains usually pay 200 to 400
                </span>
              </div>
              <div className="fld">
                <div className="rw jb">
                  <span className="lab">
                    Points, to spend in the shop
                  </span>
                  <span className="mono f16 lime">
                    {"150 "}
                    <span className="f12 mut">
                      pts
                    </span>
                  </span>
                </div>
                <div className="rel" style={{ height: "22px" }}>
                  <div className="pb" style={{ height: "8px", background: "#262050", position: "absolute", left: "0", right: "0", top: "7px" }}>
                    <i style={{ width: "38%", background: "#d4ff3a" }} />
                  </div>
                  <span style={{ position: "absolute", left: "calc(38% - 11px)", top: "0", width: "22px", height: "22px", borderRadius: "99px", background: "#f7f3ea", boxShadow: "0 0 0 4px rgba(212,255,58,.25)" }} />
                </div>
                <span className="mut f12">
                  About half the XP
                </span>
              </div>
            </div>
          </div>
          <div className="card col g14" style={{ padding: "18px" }}>
            <div className="rw jb">
              <span className="col">
                <span className="b f16">
                  A final prize
                </span>
                <span className="mut f13">
                  For fans who finish all five steps
                </span>
              </span>
              <span className="tg on" role="switch" aria-checked="true">
                <i />
              </span>
            </div>
            <div className="rw g12">
              <img className="th" src={media("8894da374aa0da72cec886a908c3efe9.jpg")} alt="" style={{ width: "76px", height: "76px", borderRadius: "16px", objectPosition: "center" }} />
              <div className="f1">
                <div className="fld">
                  <div className="inp md">
                    <span className="f1">
                      A backstage tour
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="gr c3">
              <div className="fld">
                <span className="lab">
                  Stock
                </span>
                <div className="inp md">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
                  </svg>
                  <span className="f1">
                    20
                  </span>
                </div>
              </div>
              <div className="fld">
                <span className="lab">
                  Held for the winner
                </span>
                <div className="inp md">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  <span className="f1">
                    30 minutes
                  </span>
                </div>
              </div>
              <div className="fld">
                <span className="lab">
                  Picked up at
                </span>
                <div className="inp md">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span className="f1">
                    Lumen desk
                  </span>
                </div>
              </div>
            </div>
            <div className="fld">
              <span className="lab">
                When the stock runs out
              </span>
              <div className="rw g10 f14" style={{ padding: "11px 12px", borderRadius: "12px", marginTop: "2px", background: "#262050" }}>
                <span className="rad on">
                  <i />
                </span>
                <span className="f1 sb">
                  Give points instead
                </span>
                <span className="mut f13">
                  150 points
                </span>
              </div>
              <div className="rw g10 f14" style={{ padding: "11px 12px", borderRadius: "12px", marginTop: "2px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
                <span className="rad">
                  <i />
                </span>
                <span className="f1 sb">
                  Give another prize
                </span>
                <span className="mut f13">
                  Pick one
                </span>
              </div>
              <div className="rw g10 f14" style={{ padding: "11px 12px", borderRadius: "12px", marginTop: "2px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
                <span className="rad">
                  <i />
                </span>
                <span className="f1 sb">
                  Close the quest
                </span>
                <span className="mut f13">
                  New fans cannot start it
                </span>
              </div>
            </div>
          </div>
          <section className="card" style={{ padding: "16px" }}>
            <div className="rw jb g12" style={{ marginBottom: "14px" }}>
              <div className="col g2">
                <h2 className="b f16">
                  Also counts for
                </h2>
              </div>
            </div>
            <div className="rw jb f14" style={{ padding: "9px 0" }}>
              <span className="col">
                <span className="sb">
                  Season XP for Aurora Summer
                </span>
                <span className="mut f12">
                  Step 3 pays double, it is a live moment
                </span>
              </span>
              <span className="tg on" role="switch" aria-checked="true">
                <i />
              </span>
            </div>
            <div className="rw jb f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
              <span className="col">
                <span className="sb">
                  The Aurora stages collection
                </span>
                <span className="mut f12">
                  Tapping the Lumen post fills a slot
                </span>
              </span>
              <span className="tg" role="switch" aria-checked="false">
                <i />
              </span>
            </div>
            <div className="rw jb f14" style={{ padding: "9px 0", borderTop: "1px solid #2a2450" }}>
              <span className="col">
                <span className="sb">
                  The daily streak
                </span>
                <span className="mut f12">
                  Any finished step keeps it alive
                </span>
              </span>
              <span className="tg on" role="switch" aria-checked="true">
                <i />
              </span>
            </div>
          </section>
          <div className="card" style={{ padding: "14px 16px" }}>
            <div className="rw g12 as">
              <span className="it" style={{ width: "36px", height: "36px", borderRadius: "11px", background: "#4cd3ff", color: "#100c24" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  What to expect
                </span>
                <span className="mut f13">
                  About 1,200 fans finish a chain like this. 20 get the tour, the rest get 150 points. Total: 360,000 XP and 180,000 points.
                </span>
              </span>
            </div>
          </div>
        </div>
        <div className="col ac g12">
          <div className="phn" style={{ width: "252px", height: "524px", borderRadius: "35px" }}>
            <div style={{ width: "390px", height: "844px", transform: "scale(0.6)", transformOrigin: "0 0", overflow: "hidden", borderRadius: "0px" }}>
              <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#d4ff3a", color: "#100c24", paddingBottom: "132px" }}>
                <div aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "390px", height: "330px", pointerEvents: "none" }}>
                  <span style={{ position: "absolute", left: "129px", top: "309px", width: "6px", height: "6px", borderRadius: "99px", background: "#100c24" }} />
                  <span style={{ position: "absolute", left: "286px", top: "72px", width: "9px", height: "7px", borderRadius: "2px", background: "#ff5b3a", transform: "rotate(30deg)" }} />
                  <span style={{ position: "absolute", left: "305px", top: "39px", width: "11px", height: "4px", borderRadius: "2px", background: "#8c6bff", transform: "rotate(10deg)" }} />
                  <span style={{ position: "absolute", left: "140px", top: "288px", width: "6px", height: "6px", borderRadius: "99px", background: "#100c24" }} />
                  <span style={{ position: "absolute", left: "127px", top: "104px", width: "12px", height: "7px", borderRadius: "2px", background: "#100c24", transform: "rotate(19deg)" }} />
                  <span style={{ position: "absolute", left: "289px", top: "249px", width: "10px", height: "5px", borderRadius: "2px", background: "#100c24", transform: "rotate(-21deg)" }} />
                  <span style={{ position: "absolute", left: "333px", top: "83px", width: "6px", height: "6px", borderRadius: "99px", background: "#ff5b3a" }} />
                  <span style={{ position: "absolute", left: "275px", top: "205px", width: "12px", height: "4px", borderRadius: "2px", background: "#8c6bff", transform: "rotate(35deg)" }} />
                  <span style={{ position: "absolute", left: "40px", top: "87px", width: "11px", height: "4px", borderRadius: "2px", background: "#100c24", transform: "rotate(-12deg)" }} />
                  <span style={{ position: "absolute", left: "23px", top: "143px", width: "6px", height: "6px", borderRadius: "99px", background: "#100c24" }} />
                  <span style={{ position: "absolute", left: "250px", top: "310px", width: "12px", height: "7px", borderRadius: "2px", background: "#100c24", transform: "rotate(41deg)" }} />
                  <span style={{ position: "absolute", left: "226px", top: "208px", width: "12px", height: "7px", borderRadius: "2px", background: "#ff5b3a", transform: "rotate(-33deg)" }} />
                  <span style={{ position: "absolute", left: "195px", top: "55px", width: "6px", height: "6px", borderRadius: "99px", background: "#8c6bff" }} />
                  <span style={{ position: "absolute", left: "26px", top: "75px", width: "10px", height: "5px", borderRadius: "2px", background: "#100c24", transform: "rotate(-17deg)" }} />
                  <span style={{ position: "absolute", left: "352px", top: "229px", width: "12px", height: "6px", borderRadius: "2px", background: "#100c24", transform: "rotate(3deg)" }} />
                  <span style={{ position: "absolute", left: "267px", top: "203px", width: "6px", height: "6px", borderRadius: "99px", background: "#100c24" }} />
                  <span style={{ position: "absolute", left: "301px", top: "185px", width: "11px", height: "7px", borderRadius: "2px", background: "#ff5b3a", transform: "rotate(24deg)" }} />
                  <span style={{ position: "absolute", left: "126px", top: "178px", width: "12px", height: "4px", borderRadius: "2px", background: "#8c6bff", transform: "rotate(-15deg)" }} />
                </div>
                <div className="px col g20" style={{ paddingTop: "64px" }}>
                  <div className="col ac g14">
                    <span className="rel" style={{ width: "190px", height: "190px", borderRadius: "999px", border: "2px dashed #100c24", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span className="col ac jc" style={{ width: "150px", height: "150px", borderRadius: "999px", background: "#100c24" }}>
                        <span className="mono lime f44">
                          +50
                        </span>
                        <span className="f13 sb" style={{ color: "#f7f3ea" }}>
                          XP
                        </span>
                      </span>
                    </span>
                    <span className="cp dark mono lg">
                      +30 points
                    </span>
                  </div>
                  <h1 className="dsp f36 tc">
                    Mural found. New street walked.
                  </h1>
                  <div className="col g12" style={{ padding: "14px 16px", borderRadius: "22px", background: "rgba(16,12,36,.1)" }}>
                    <div className="rw jb">
                      <span className="b rw g6">
                        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                        </svg>
                        7 days in a row
                      </span>
                      <span className="f13 sb">
                        a full week
                      </span>
                    </div>
                    <div className="rw jb">
                      <span className="col ac g4">
                        <span className="wd" style={{ background: "#100c24" }}>
                          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <span className="f12 sb" style={{ color: "#100c24" }}>
                          M
                        </span>
                      </span>
                      <span className="col ac g4">
                        <span className="wd" style={{ background: "#100c24" }}>
                          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <span className="f12 sb" style={{ color: "#100c24" }}>
                          T
                        </span>
                      </span>
                      <span className="col ac g4">
                        <span className="wd" style={{ background: "#100c24" }}>
                          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <span className="f12 sb" style={{ color: "#100c24" }}>
                          W
                        </span>
                      </span>
                      <span className="col ac g4">
                        <span className="wd" style={{ background: "#100c24" }}>
                          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <span className="f12 sb" style={{ color: "#100c24" }}>
                          T
                        </span>
                      </span>
                      <span className="col ac g4">
                        <span className="wd" style={{ background: "#100c24" }}>
                          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <span className="f12 sb" style={{ color: "#100c24" }}>
                          F
                        </span>
                      </span>
                      <span className="col ac g4">
                        <span className="wd" style={{ background: "#100c24" }}>
                          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <span className="f12 sb" style={{ color: "#100c24" }}>
                          S
                        </span>
                      </span>
                      <span className="col ac g4">
                        <span className="wd" style={{ background: "#100c24" }}>
                          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <span className="f12 sb" style={{ color: "#100c24" }}>
                          S
                        </span>
                      </span>
                    </div>
                  </div>
                  <Link className="rw g12" href="/badges" style={{ padding: "10px", borderRadius: "20px", background: "rgba(16,12,36,.1)" }}>
                    <img className="th" src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
                    <span className="col f1">
                      <span className="f12 sb">
                        You unlocked
                      </span>
                      <span className="dsp f20">
                        Bronze badge, City murals
                      </span>
                    </span>
                    <span className="it" style={{ width: "40px", height: "40px", borderRadius: "99px", background: "#d99a6c", color: "#100c24" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="15" r="5" />
                        <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
                      </svg>
                    </span>
                  </Link>
                </div>
                <div className="mfoot clear">
                  <Link className="ib onl lg" href="/recap" aria-label="Share">
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
                    </svg>
                  </Link>
                  <Link className="bt dark grow" href="/today">
                    Done
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <span className="mut f13 tc">
            How a reward lands, as a fan sees it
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
